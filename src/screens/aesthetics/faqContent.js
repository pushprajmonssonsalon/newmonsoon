// Answers are derived only from the supplied treatment descriptions and facts.
// This wording is for FAQs; the original treatment paragraphs remain unchanged.
const clean = value => value.replace(/\s+/g, " ").trim().replace(/^[,\s]+|[,\s.]+$/g, "")
  .replace(/\s+([,.])/g, "$1").replace(/,\s*/g, ", ");
const readable = value => clean(value)
  .replace(/(\d)\s*[-–]\s*(\d)/g, "$1–$2")
  .replace(/\bmins\b/gi, "minutes")
  .replace(/\(\s*/g, ", ").replace(/\)/g, "")
  .replace(/\s+,/g, ",");
const factValue = (treatment, pattern) => {
  const fact = treatment.facts.find(value => pattern.test(value));
  return fact ? readable(fact.replace(pattern, "")) : "";
};

export function buildTreatmentFaqs(treatment) {
  const name = treatment.machine;
  const faqs = [{ title: `What is ${name}?`, details: `${clean(treatment.description)}.` }];
  const concerns = treatment.sections.find(section => /concerns/i.test(section.title));
  if (concerns) faqs.push({
    title: `Which concerns does ${name} address?`,
    details: `The listed concerns include ${concerns.items.map(clean).join(", ")}.`,
  });

  const sessions = factValue(treatment, /^sessions\s*(?:required|reqd\.?)\s*[:–-]\s*/i);
  const interval = factValue(treatment, /^interval\s*[:–-]\s*/i);
  if (sessions) {
    let course = sessions.replace(/^minimum\s*/i, "a minimum of ");
    if (!/\bsessions?\b/i.test(course)) course = course.replace(/\d+(?:–\d+)?/, "$& sessions");
    faqs.push({
      title: `How many ${name} sessions are required?`,
      details: `${/^number of sessions/i.test(course) ? course : `The treatment information lists ${course}`}.${interval ? ` The listed interval between sessions is ${interval}.` : ""}`,
    });
  }

  const duration = factValue(treatment, /^treatment\s*(?:duration|time)\s*[:–-]\s*/i);
  if (duration) faqs.push({ title: `How long does ${name} take?`, details: `The listed treatment duration is ${duration}.` });

  const downtime = treatment.facts.find(fact => /downtime/i.test(fact))
    || treatment.sections.flatMap(section => section.items).find(item => /downtime/i.test(item));
  if (downtime) {
    const value = readable(downtime.replace(/^downtime\s*:\s*/i, ""));
    faqs.push({
      title: `Is there downtime after ${name}?`,
      details: /downtime varies/i.test(value)
        ? `${value}.`
        : /^(?:zero|minimal)/i.test(value)
          ? `${name} is listed as having ${value.toLowerCase()}.`
          : `After ${name}, the listed effects are ${value.charAt(0).toLowerCase() + value.slice(1)}.`,
    });
  } else if (/without requiring any downtime/i.test(treatment.description)) {
    faqs.push({ title: `Is there downtime after ${name}?`, details: `${name} is described as a treatment without downtime.` });
  }

  if (treatment.variants.length) faqs.push({
    title: `Which ${name} treatment options are available?`,
    details: treatment.variants.map(variant => `${variant.name}: ${clean(variant.description)}`).join("; ") + ".",
  });
  const benefits = treatment.sections.find(section => /why choose/i.test(section.title));
  if (benefits) faqs.push({
    title: `What benefits are listed for ${name}?`,
    details: benefits.items.map(clean).join("; ") + ".",
  });
  if (/^Results timeline:/i.test(treatment.intro)) faqs.push({
    title: `When can results from ${name} become visible?`,
    details: treatment.intro.replace(/^Results timeline:\s*/i, ""),
  });
  return faqs;
}

export function buildLandingFaqs(treatments) {
  const find = slug => treatments.find(treatment => treatment.slug === slug);
  const laser = find("laser-hair-reduction");
  const hydra = find("deep-hydration-and-radiance");
  const scalp = find("scalp-nourishment-and-detoxification");
  return [
    { title: "What treatments does Monsoon Aesthetics offer?", details: treatments.map(treatment => `${treatment.category}: ${treatment.machine}`).join("; ") + "." },
    { title: "How does LASER X PRO hair reduction work?", details: `${clean(laser.description)}.` },
    buildTreatmentFaqs(laser).find(faq => faq.title.startsWith("How many")),
    { title: "What is HYDRALUXE used for?", details: "HYDRALUXE uses vortex technology to cleanse, exfoliate, extract impurities and infuse hydrating medi serums. It helps with skin rejuvenation, hydration and detoxification." },
    { title: "What are the HYDRALUXE treatment options?", details: hydra.variants.map(variant => `${variant.name}: ${clean(variant.description)}`).join("; ") + "." },
    { title: "Which treatments address skin texture and tightening?", details: "MICROLIFT PRO combines microneedling and radiofrequency energy to support collagen and elastin production. LUMILIFT uses focused ultrasonic energy to stimulate collagen production for skin tightening and rejuvenation." },
    { title: "Is there downtime after aesthetic treatments?", details: "Downtime varies by treatment. LASER X PRO, HYDRALUXE and LUMILIFT list zero downtime. MICROLIFT PRO lists minimal downtime. MESO fusion lists mild redness and tenderness for 3–4 days. For DERMAPEEL PRO, downtime depends on the depth of the peel and may include mild redness, dryness and peeling." },
    { title: "Which scalp treatments are listed?", details: `${scalp.machine} focuses on scalp cleansing, including excess oil, impurities, dead skin cells and product buildup. ${scalp.variants[0].name} addresses dandruff, excess oil, scalp buildup, irritation and visible flaking. Mesofusion HAIR is also listed for scalp and hair health.` },
    { title: "How can I enquire about an aesthetic treatment?", details: "Use the Contact page to ask the Monsoon team about a treatment or its options. You can also use the Locations page to find a salon's contact details." },
  ].filter(Boolean);
}
