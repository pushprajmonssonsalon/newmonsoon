import diode from "../../assets/images/diode_laser.jpg";
import qSwitch from "../../assets/images/Q-SWITCH LASER.jpg";
import mnrf from "../../assets/images/MNRF.jpg";
import hifu from "../../assets/images/HIFU.jpg";
import hydra from "../../assets/images/HYDRA_FACIAL.jpg";
import body from "../../assets/images/BODY_CONTOURING.jpg";
import analyzer from "../../assets/images/FA_FACIAL ANALYZER.jpg";
import rf from "../../assets/images/radiofrequency_heating.jpg";
import treatmentContent from "./treatmentContent.json";
import redirects from "./redirects.json";
import { buildTreatmentFaqs, buildLandingFaqs } from "./faqContent";

// Existing image files only. Reuse them for the additional categories until
// approved treatment photography is supplied; no images are added or modified.
const images = { diode, qSwitch, mnrf, hifu, hydra, body, analyzer, rf };
export const AESTHETICS_UPDATED_AT = "2026-12-11";

export const aestheticServices = treatmentContent.map(treatment => ({
  ...treatment,
  img: images[treatment.imageKey],
  faqs: buildTreatmentFaqs(treatment),
}));

export const aestheticFaqs = buildLandingFaqs(treatmentContent);

export const aestheticsDescription = `Explore Monsoon Aesthetics treatments: ${aestheticServices.map(service => service.machine).join(", ")}.`;

// Redirect old public category URLs without publishing duplicate pages.
// No skin-analysis category exists in the source; its old URL returns to the index.
export const aestheticRedirects = redirects;
