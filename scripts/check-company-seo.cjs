const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const parser = require("next/dist/compiled/babel/parser");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, process.env.NEXT_DIST_DIR || ".next");
const base = process.argv.find(arg => arg.startsWith("--base="))?.slice(7);
const results = [];
const check = (name, action) => { action(); results.push(name); };
const decode = value => value.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, " ");
const textOf = html => decode(html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "").replace(/<!--.*?-->/gs, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const schemasOf = html => [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
function entities(value, out = []) {
  if (Array.isArray(value)) value.forEach(item => entities(item, out));
  else if (value && typeof value === "object") {
    if (value["@type"]) out.push(value);
    Object.values(value).forEach(item => { if (typeof item === "object") entities(item, out); });
  }
  return out;
}
const htmlFiles = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else if (file.endsWith(".html")) htmlFiles.push(file);
  }
}

(async () => {
  const config = await import("data:text/javascript;base64," + Buffer.from(fs.readFileSync(path.join(root, "src/data/companyInfo.js"), "utf8")).toString("base64"));
  const { companyInfo: c, networkSummary } = config;
  const orgId = c.website + "#organization";
  const personId = c.website.replace(/\/$/, "") + c.founder.profileUrl + "#person";
  walk(path.join(dist, "server/app"));
  check("Existing form handlers, payload logic and analytics remain unchanged", () => {
    for (const [file, names] of [
      ["src/screens/newfranchisepage/index.js", ["validateForm", "handlePostapiCall", "submithandle", "handleChange"]],
      ["src/screens/contactus/index.js", ["validateForm", "handleSubmitPress", "handleChange"]],
    ]) {
      const before = execFileSync("git", ["-c", `safe.directory=${root.replaceAll("\\", "/")}`, "show", `HEAD:${file}`], { cwd: root, encoding: "utf8" }).replace(/\r/g, "");
      const after = fs.readFileSync(path.join(root, file), "utf8").replace(/\r/g, "");
      function handlers(source) {
        const values = {};
        const tree = parser.parse(source, { sourceType: "module", plugins: ["jsx"] });
        function visit(node) {
          if (!node || typeof node !== "object") return;
          if (node.type === "VariableDeclarator" && names.includes(node.id?.name)) values[node.id.name] = source.slice(node.init.start, node.init.end);
          for (const value of Object.values(node)) if (Array.isArray(value)) value.forEach(visit); else if (value && typeof value === "object") visit(value);
        }
        visit(tree);
        assert.equal(Object.keys(values).length, names.length);
        return values;
      }
      assert.deepEqual(handlers(after), handlers(before), file);
    }
    for (const file of ["src/app/DeferredScripts.js", "src/app/ClientShell.js", "src/screens/academy/AcademyForm.js", "src/utils/services.js"]) {
      const before = execFileSync("git", ["-c", `safe.directory=${root.replaceAll("\\", "/")}`, "show", `HEAD:${file}`], { cwd: root, encoding: "utf8" }).replace(/\r/g, "");
      assert.equal(fs.readFileSync(path.join(root, file), "utf8").replace(/\r/g, ""), before, file);
    }
  });
  const outdated = /(?:212|230|200\+|150\+)\s*(?:salons?|outlets?|locations?|franchises)|(?:79|95|99|77)\+?\s*cities|(?:4|5|05)\s+Union Territories|Plot No[ -]*31/gi;
  check("All generated static pages are free of outdated current network and address claims", () => {
    for (const file of htmlFiles) assert.equal(textOf(fs.readFileSync(file, "utf8")).match(outdated), null, file);
  });

  for (const route of [c.profileUrl, c.founder.profileUrl]) {
    const html = fs.readFileSync(path.join(dist, "server/app", route + ".html"), "utf8");
    const text = textOf(html);
    const nodes = schemasOf(html).flatMap(schema => entities(schema));
    check(`${route}: canonical, indexability, one H1 and crawlable official facts`, () => {
      assert.ok(html.includes(`rel="canonical" href="${c.website.replace(/\/$/, "")}${route}"`));
      assert.ok(!/<meta[^>]*name="robots"[^>]*content="[^"]*noindex/i.test(html));
      assert.equal((html.match(/<h1\b/g) || []).length, 1);
      for (const fact of ["111+", "approximately 70 cities", "2012", c.founder.name, "Founder & CEO"]) assert.ok(text.includes(fact), `Missing ${fact}`);
    });
    check(`${route}: one primary Organization with connected founder and verified identity fields`, () => {
      const orgs = nodes.filter(node => node["@type"] === "Organization");
      assert.equal(orgs.length, 1);
      assert.equal(orgs[0]["@id"], orgId);
      assert.equal(orgs[0].founder["@id"], personId);
      assert.equal(orgs[0].foundingDate, String(c.foundedYear));
      assert.equal(orgs[0].address.streetAddress, c.headquarters.postalAddress.streetAddress);
      assert.deepEqual(orgs[0].sameAs, Object.values(c.socialProfiles));
      assert.ok(!orgs[0].legalName && !orgs[0].identifier && !orgs[0].revenue);
    });
    check(`${route}: visible FAQ questions and internal cross-link`, () => {
      for (const faq of route === c.profileUrl ? config.companyFaqs : config.founderFaqs) assert.ok(text.includes(faq.title), faq.title);
      assert.ok(html.includes(`href="${route === c.profileUrl ? c.founder.profileUrl : c.profileUrl}"`));
    });
    if (route === c.profileUrl) {
      check("Company financial reporting periods, management attribution, separate run-rate and distinct brands", () => {
        for (const fact of ["₹48 crore", "FY 2025–26", "₹100 crore", "annualised revenue run-rate", "management-reported", "100% franchise-based", "Bootstrapped", "Argatin", "Spring H₂O"]) assert.ok(text.toLowerCase().includes(fact.toLowerCase()), fact);
        assert.ok(text.includes(config.turnoverAnswer));
        const brands = nodes.filter(node => node["@type"] === "Brand");
        assert.equal(brands.length, 2);
        assert.equal(new Set(brands.map(brand => brand["@id"])).size, 2);
        assert.ok(brands.every(brand => !brand.owner && !brand.sameAs));
      });
    } else {
      check("Founder ProfilePage and Person match the visible biography without invented personal details", () => {
        const profile = nodes.find(node => node["@type"] === "ProfilePage");
        const people = nodes.filter(node => node["@type"] === "Person");
        assert.ok(profile);
        assert.equal(people.length, 1);
        assert.equal(profile.mainEntity["@id"], personId);
        assert.equal(people[0].worksFor["@id"], orgId);
        assert.equal(people[0].alumniOf.name, c.founder.education);
        assert.deepEqual(people[0].sameAs, [c.founder.linkedin]);
        assert.ok(!people[0].birthDate && !people[0].award && !people[0].netWorth);
        if (!c.founder.portrait) assert.ok(!people[0].image);
        assert.ok(text.includes("Planned participation in the Cosmoprof Worldwide Bologna 2027 Buyer Program"));
      });
    }
  }
  check("Homepage facts and final counter values are present in initial HTML", () => {
    const html = fs.readFileSync(path.join(dist, "server/app/index.html"), "utf8");
    const text = textOf(html);
    assert.ok(text.includes(networkSummary));
    assert.ok(!/>0<!-- -->\+<\/span>/.test(html));
    assert.ok(/>111<!-- -->\+<\/span>/.test(html));
    assert.ok(text.includes("2012"));
    assert.ok(html.includes(`href="${c.founder.profileUrl}"`));
  });

  if (base) {
    for (const route of ["/", c.profileUrl, c.founder.profileUrl, "/about-us", "/contact-us", "/franchise-enquiry", "/franchise/cost", "/best-salon-franchise-in-india", "/affordable-salon-franchise", "/academy", "/salon-location-near-me", "/robots.txt", "/llms.txt", "/llms-full.txt"]) {
      const response = await fetch(new URL(route, base), { redirect: "manual", signal: AbortSignal.timeout(30000) });
      const body = await response.text();
      check(`HTTP 200: ${route}`, () => assert.equal(response.status, 200));
      if (route.endsWith(".txt")) check(`Updated crawler content: ${route}`, () => {
        assert.ok(!body.match(outdated));
        if (route.startsWith("/llms")) { assert.ok(body.includes(c.profileUrl)); assert.ok(body.includes(c.founder.profileUrl)); }
        if (route === "/robots.txt") assert.ok(!body.includes("Disallow: /company-profile") && !body.includes("Disallow: /leadership"));
      });
    }
    const response = await fetch(new URL("/sitemap.xml", base));
    const xml = await response.text();
    const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => decode(match[1]));
    check("Sitemap includes both profile URLs and stable content-update dates", () => {
      assert.equal(response.status, 200);
      assert.ok(urls.includes(c.website.replace(/\/$/, "") + c.profileUrl));
      assert.ok(urls.includes(c.website.replace(/\/$/, "") + c.founder.profileUrl));
      assert.equal(new Set(urls).size, urls.length);
      assert.ok(xml.includes(config.COMPANY_UPDATED_AT));
    });
    const cityUrl = urls.find(url => url.includes("/salons/"));
    const salonUrl = urls.find(url => url.includes("/salon-location-near-me/"));
    for (const url of [cityUrl, salonUrl].filter(Boolean)) {
      const route = new URL(url).pathname;
      const response = await fetch(new URL(route, base), { signal: AbortSignal.timeout(30000) });
      const html = await response.text();
      check(`API-backed location HTTP 200 and valid brand relationship: ${route}`, () => {
        assert.equal(response.status, 200);
        const nodes = schemasOf(html).flatMap(schema => entities(schema));
        const salons = nodes.filter(node => [node["@type"]].flat().some(type => ["HairSalon", "BeautySalon"].includes(type)));
        assert.ok(salons.length > 0);
        assert.ok(salons.every(node => node.brand?.["@id"] === orgId && !node.parentOrganization));
        assert.ok(!textOf(html).match(outdated));
      });
    }
    fs.writeFileSync(path.join(root, "docs/company-reindex-urls.txt"), urls.join("\n") + "\n");
    results.push(`Saved complete reindex URL list: ${urls.length} URLs`);
  }
  const report = { checkedAt: new Date().toISOString(), dist: path.basename(dist), staticHtmlPagesChecked: htmlFiles.length, checksPassed: results, limitations: ["No live forms submitted, emails sent or database records modified.", "No browser automation, ESLint configuration or TypeScript project is installed.", "Google Rich Results Test and Search Console URL Inspection require a separate check after deployment; this script validates rendered HTML and structured-data shapes locally."] };
  fs.writeFileSync(path.join(root, "docs/company-seo-validation.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report, null, 2));
})().catch(error => { console.error(error); process.exitCode = 1; });
