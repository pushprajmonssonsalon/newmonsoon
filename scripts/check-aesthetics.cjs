const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const root = path.resolve(__dirname, "..");
const dist = path.join(root, process.env.NEXT_DIST_DIR || ".next");
const base = process.argv.find(arg => arg.startsWith("--base="))?.slice(7);
const source = require("../docs/aesthetics-source.json");
const treatments = require("../src/screens/aesthetics/treatmentContent.json");
const dataFile = fs.readFileSync(path.join(root, "src/screens/aesthetics/data.js"), "utf8");
const aliases = require("../src/screens/aesthetics/redirects.json");
const decode = value => value.replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&nbsp;/g, " ");
const textOf = html => decode((html.match(/<body\b[^>]*>([\s\S]*)<\/body>/i)?.[1] || html).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "").replace(/<!--.*?-->/gs, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const key = value => value.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
const nodesOf = html => [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
const results = [];
const check = (name, run) => { run(); results.push(name); };

(async () => {
  const { buildTreatmentFaqs, buildLandingFaqs } = await import("data:text/javascript;base64," + Buffer.from(fs.readFileSync(path.join(root, "src/screens/aesthetics/faqContent.js"), "utf8")).toString("base64"));
  const checkFaqs = (html, expected) => {
    const faq = nodesOf(html).find(node => node["@type"] === "FAQPage");
    const text = textOf(html);
    assert.equal(faq.mainEntity.length, expected.length);
    faq.mainEntity.forEach((question, index) => {
      assert.ok(expected[index].title && expected[index].details.trim());
      assert.equal(question.name, expected[index].title);
      assert.equal(question.acceptedAnswer.text, expected[index].details);
      assert.ok(text.includes(question.name));
      assert.ok(text.includes(question.acceptedAnswer.text));
      assert.ok(!/dummy|placeholder|coming soon|undefined/i.test(question.acceptedAnswer.text));
    });
  };
  check("Exactly ten unique source categories and ten additional variants", () => {
    assert.equal(treatments.length, 10);
    assert.equal(new Set(treatments.map(treatment => treatment.slug)).size, 10);
    assert.equal(treatments.reduce((count, treatment) => count + treatment.variants.length, 0), 10);
  });
  const landing = fs.readFileSync(path.join(dist, "server/app/aesthetics.html"), "utf8");
  const landingText = textOf(landing);
  check("Landing FAQs are complete, crawlable and identical to FAQ schema", () => checkFaqs(landing, buildLandingFaqs(treatments)));
  check("Landing treatment images have responsive optimized sources", () => {
    const cards = landing.match(/<img[^>]+(?:data-nimg="1"|data-aesthetic-image)[^>]*>/g) || [];
    assert.equal(cards.length, 11);
    cards.forEach(img => { assert.ok(img.includes('srcSet=') || img.includes('srcset=')); assert.ok(img.includes('/_next/image?')); });
  });
  check("Landing cards link to every category using the exact supplied headings", () => {
    assert.ok(key(landingText).includes(key(source[0])));
    for (const treatment of treatments) {
      assert.ok(landing.includes(`href="/aesthetics/${treatment.slug}"`));
      assert.ok(landingText.includes(treatment.category));
    }
    const list = nodesOf(landing).find(node => node["@type"] === "ItemList");
    assert.equal(list.itemListElement.length, 10);
  });
  let paragraphsChecked = 1;
  for (const treatment of treatments) {
    const route = `/aesthetics/${treatment.slug}`;
    const html = fs.readFileSync(path.join(dist, "server/app", route + ".html"), "utf8");
    const text = textOf(html);
    const visible = key(text);
    check(`${treatment.machine}: complete source content in server-rendered HTML`, () => {
      assert.equal((html.match(/<h1\b/g) || []).length, 1);
      assert.ok(text.includes(treatment.machine));
      assert.ok(text.includes(treatment.category));
      assert.ok(text.includes("How does this work?"));
      assert.ok(!/Details coming soon|To be updated|free consultation|payment plans|Client Testimonials/i.test(text));
      const hero = (html.match(/<img[^>]+data-nimg="1"[^>]*>/g) || [])[0];
      assert.ok(hero?.includes('fetchPriority="high"') || hero?.includes('fetchpriority="high"'), 'Treatment hero should be prioritized');
      assert.ok(hero.includes('/_next/image?') && /sizes=/.test(hero), 'Treatment hero should use responsive optimization');
      for (let index = treatment.sourceRange[0]; index <= treatment.sourceRange[1]; index++) {
        const paragraph = source[index].trim().replace(/^\d+\.\s*/, "");
        // Description sentences may be distributed between intro and process.
        for (const sentence of paragraph.split(/[.!?]+/).map(value => value.trim()).filter(Boolean)) {
          assert.ok(visible.includes(key(sentence)), `Missing DOCX paragraph ${index}: ${sentence}`);
        }
        paragraphsChecked++;
      }
      for (const variant of treatment.variants) { assert.ok(text.includes(variant.name)); assert.ok(visible.includes(key(variant.description))); }
    });
    check(`${treatment.machine}: source-backed metadata, FAQ and Service schema`, () => {
      assert.ok(html.includes(`rel="canonical" href="https://www.monsoonsalon.com${route}"`));
      const nodes = nodesOf(html);
      const service = nodes.find(node => node["@type"] === "Service");
      assert.equal(service.name, treatment.machine);
      assert.equal(service.description, treatment.description);
      assert.equal(service.provider["@id"], "https://www.monsoonsalon.com/#organization");
      checkFaqs(html, buildTreatmentFaqs(treatment));
    });
    if (base) {
      const response = await fetch(new URL(route, base), { redirect: "manual", signal: AbortSignal.timeout(20000) });
      check(`HTTP 200: ${route}`, () => assert.equal(response.status, 200));
    }
  }
  check("Every one of the 162 source paragraphs accounted for", () => assert.equal(paragraphsChecked, source.length));
  check("All eight treatment images and the hero image are byte-for-byte unchanged", () => {
    const files = [...dataFile.matchAll(/import \w+ from "(.*?\.(?:jpg|webp))"/g)].map(match => path.posix.normalize("src/screens/aesthetics/" + match[1]));
    files.push("src/assets/images/banner1.webp");
    assert.equal(files.length, 9);
    for (const file of files) {
      const args = ["-c", `safe.directory=${root.replaceAll("\\", "/")}`];
      const original = execFileSync("git", [...args, "rev-parse", `HEAD:${file}`], { cwd: root, encoding: "utf8" }).trim();
      const current = execFileSync("git", [...args, "hash-object", file], { cwd: root, encoding: "utf8" }).trim();
      assert.equal(current, original, file);
    }
  });
  if (base) {
    for (const [oldSlug, newSlug] of Object.entries(aliases)) {
      const response = await fetch(new URL(`/aesthetics/${oldSlug}`, base), { redirect: "manual" });
      check(`Permanent redirect preserves ${oldSlug}`, () => {
        assert.equal(response.status, 308);
        assert.equal(new URL(response.headers.get("location"), base).pathname, newSlug ? `/aesthetics/${newSlug}` : "/aesthetics");
      });
    }
    const missing = await fetch(new URL("/aesthetics/not-a-treatment", base), { redirect: "manual" });
    check("Unknown treatments remain HTTP 404", () => assert.equal(missing.status, 404));
    const sitemap = await (await fetch(new URL("/sitemap.xml", base))).text();
    const llms = await (await fetch(new URL("/llms-full.txt", base))).text();
    check("Sitemap and LLM discovery cover only current treatment URLs and source content", () => {
      treatments.forEach(treatment => {
        assert.ok(sitemap.includes(`https://www.monsoonsalon.com/aesthetics/${treatment.slug}</loc>`));
        assert.ok(llms.includes(treatment.machine));
        treatment.variants.forEach(variant => assert.ok(llms.includes(variant.name)));
      });
      Object.keys(aliases).forEach(slug => assert.ok(!sitemap.includes(`/aesthetics/${slug}</loc>`)));
      assert.ok(sitemap.includes("2026-12-11"));
    });
  }
  const report = { checkedAt: new Date().toISOString(), source: "Downloads/monsoon website.docx", sourceParagraphs: source.length, categories: treatments.length, additionalVariants: 10, checksPassed: results, limits: ["No new treatment images or photographs were generated, downloaded or edited.", "No forms submitted, emails sent or database writes performed."] };
  fs.writeFileSync(path.join(root, "docs/aesthetics-validation.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify(report, null, 2));
})().catch(error => { console.error(error); process.exitCode = 1; });
