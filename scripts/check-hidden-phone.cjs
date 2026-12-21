const fs = require("node:fs");
const assert = require("node:assert/strict");
const base = process.argv.find(arg => arg.startsWith("--base="))?.slice(7) || "http://localhost:3000";
const moduleUrl = source => "data:text/javascript;base64," + Buffer.from(source).toString("base64");

(async () => {
  const contactModule = moduleUrl(fs.readFileSync("src/lib/publicContact.js", "utf8"));
  const { publicSalonContact } = await import(contactModule);
  const citiesModule = moduleUrl(fs.readFileSync("src/lib/cities.js", "utf8"));
  const citySource = fs.readFileSync("src/lib/cityData.js", "utf8")
    .replace('"./cities"', JSON.stringify(citiesModule))
    .replace('"./publicContact"', JSON.stringify(contactModule));
  const { salonPhone, salonSeo } = await import(moduleUrl(citySource));
  for (const number of ["9315743367", "+91 9315743367", "+91-93157-43367", 919315743367]) {
    const original = { _id: "test", phone: number, phoneNumber: 7004214246, whatsappNumber: number, address: "Patna", stateName: "Bihar" };
    const filtered = publicSalonContact(original);
    assert.equal(salonPhone(original), null);
    assert.equal(salonPhone(filtered), null);
    assert.equal(filtered.hidePhoneContact, true);
    assert.equal(original.phone, number);
    assert.ok(!JSON.stringify(filtered).includes("9315743367"));
    assert.ok(!salonSeo(filtered).description.includes("Call +91"));
  }
  const valid = { phone: "9315788084", phoneNumber: 7004214246 };
  assert.deepEqual(publicSalonContact(valid), valid);
  assert.equal(salonPhone(valid), "9315788084");
  const load = async route => {
    const response = await fetch(new URL(route, base), { signal: AbortSignal.timeout(45000) });
    assert.equal(response.status, 200, route);
    const html = await response.text();
    assert.ok(!html.includes("9315743367"), `${route}: blocked number in HTML/metadata/serialized props`);
    return html;
  };
  const listing = await load("/salon-location-near-me");
  const chunks = [...listing.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
    .map(match => match[1].match(/^self\.__next_f\.push\(([\s\S]*)\)\s*;?$/))
    .filter(Boolean).map(match => JSON.parse(match[1])).filter(chunk => chunk[0] === 1).map(chunk => chunk[1]).join("");
  const ids = [...new Set([...chunks.matchAll(/"_id":"([a-f0-9]{24})"/g)].map(match => match[1]))];
  assert.ok(ids.length > 0, "Expected salon records in initial HTML");
  const namedRoute = "/salon-location-near-me/642cfce9250a5b97db685b12";
  const namedHtml = await load(namedRoute);
  assert.ok(!namedHtml.includes(">Phone:</span>"));
  assert.ok(!namedHtml.includes("wa.me/"));
  assert.ok(!namedHtml.includes(">Call Now</h3>"));
  let index = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (index < ids.length) {
      const id = ids[index++];
      await load(`/salon-location-near-me/${id}`);
    }
  }));
  await load("/salons/patna");
  await load("/privacypolicy");
  console.log(JSON.stringify({ base, salonPagesChecked: ids.length, checks: ["Formatted/API versions suppressed", "Other numbers preserved", "API records unchanged", "No fallback replacement for the hidden contact", "No blocked number in any salon HTML, metadata or serialized props", "Supplied URL has no phone row or call/WhatsApp card", "Location listing, Patna city page and privacy policy checked"] }, null, 2));
})().catch(error => { console.error(error); process.exitCode = 1; });
