// Reproducible mapping of the complete supplied DOCX paragraph extraction.
// Wording is retained; only whitespace and heading number prefixes are normalised.
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const source = JSON.parse(fs.readFileSync(path.join(root, "docs/aesthetics-source.json"), "utf8"));
const text = index => source[index].replace(/\s+/g, " ").trim();
const lines = (start, end) => Array.from({ length: end - start + 1 }, (_, offset) => text(start + offset));
const section = (heading, start, end) => ({ title: text(heading), items: lines(start, end) });
const split = (index, boundary) => {
  const value = text(index);
  const offset = value.indexOf(boundary);
  if (offset < 0) throw new Error(`Missing paragraph split at ${index}`);
  return [value.slice(0, offset + 1), value.slice(offset + 1).trim()];
};
const variant = (heading, description) => ({ name: text(heading), description: text(description) });
const hydraVariant = index => {
  const [name, ...description] = text(index).split(":");
  return { name: name.trim(), description: description.join(":").trim() };
};
const [laserIntro, laserProcess] = split(3, ".Monsoon");
const [hydraProcess, hydraIntro] = split(16, ". Helps");
const [lumiIntro, lumiProcess] = split(48, ". This");
const [picoIntro, picoProcess] = split(63, ". The procedure");
const [ledIntro, ledProcess] = split(91, ". The LED");

const treatments = [
  { heading: 1, name: 2, sourceRange: [1, 13], imageKey: "diode", intro: laserIntro, howItWorks: [laserProcess], description: text(3), facts: lines(4, 5), sections: [section(6, 7, 13)] },
  { heading: 14, name: 15, sourceRange: [14, 31], imageKey: "hydra", intro: hydraIntro, howItWorks: [hydraProcess], description: text(16), factsHeading: text(26), facts: lines(27, 31), sections: [section(17, 18, 21)], variantsIntro: text(22), variants: [23, 24, 25].map(hydraVariant) },
  { heading: 32, name: 33, sourceRange: [32, 45], imageKey: "mnrf", intro: text(34), howItWorks: [text(35)], description: [text(34), text(35)].join(" "), factsHeading: text(41), facts: lines(42, 45), sections: [section(36, 37, 40)] },
  { heading: 46, name: 47, sourceRange: [46, 60], imageKey: "hifu", intro: lumiIntro, howItWorks: [lumiProcess], description: text(48), facts: lines(57, 60), sections: [section(49, 50, 52), { title: text(53), items: [text(54), text(56)] }] },
  { heading: 61, name: 62, sourceRange: [61, 75], imageKey: "qSwitch", intro: picoIntro, howItWorks: [picoProcess], description: text(63), facts: lines(70, 75), sections: [section(64, 65, 69)] },
  { heading: 76, name: 77, sourceRange: [76, 88], imageKey: "body", intro: text(82), howItWorks: [text(78)], description: text(78), factsHeading: text(81), facts: lines(83, 88), sections: [section(79, 80, 80)] },
  { heading: 89, name: 90, sourceRange: [89, 96], imageKey: "rf", imagePosition: "50% 65%", intro: ledIntro, howItWorks: [ledProcess], description: text(91), facts: [], sections: [section(92, 93, 96)] },
  { heading: 97, name: 98, sourceRange: [97, 123], imageKey: "qSwitch", intro: text(99), howItWorks: [text(100)], description: [text(99), text(100)].join(" "), factsHeading: text(108), facts: lines(109, 112), sections: [section(101, 102, 107)], variantsIntro: text(113), variants: [114, 116, 118, 120, 122].map(index => variant(index, index + 1)) },
  { heading: 124, name: 125, sourceRange: [124, 142], imageKey: "rf", imagePosition: "50% 65%", intro: text(126), howItWorks: [text(127)], description: [text(126), text(127)].join(" "), factsHeading: text(138), facts: lines(139, 142), sections: [section(130, 131, 137)], variants: [variant(128, 129)] },
  { heading: 143, name: 144, sourceRange: [143, 161], imageKey: "analyzer", intro: text(145), howItWorks: [text(146)], description: [text(145), text(146)].join(" "), factsHeading: text(157), facts: lines(158, 161), sections: [section(149, 150, 156)], variants: [variant(147, 148)] },
].map(({ heading, name, ...treatment }) => {
  const category = text(heading).replace(/^\d+\.\s*/, "");
  return {
    category,
    machine: text(name),
    slug: category.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
    ...treatment,
    variants: treatment.variants || [],
  };
});

fs.writeFileSync(path.join(root, "src/screens/aesthetics/treatmentContent.json"), JSON.stringify(treatments, null, 2) + "\n");
console.log(`Mapped ${treatments.length} categories, ${treatments.reduce((count, treatment) => count + treatment.variants.length, 0)} additional variants, and all ${source.length} source paragraphs.`);
