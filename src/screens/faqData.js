// FAQ copy for the AEO/FAQPage sections. Edit answers here - the on-page
// accordion and the FAQPage JSON-LD are both generated from these lists.
import { SHOW_AESTHETICS } from "../lib/features";
import { companyInfo, companyDescriptions, networkSummary, salonFormats } from "../data/companyInfo";

export const homeFaqs = [
  {
    title: "What is Monsoon Salon?",
    details:
      companyDescriptions.short,
  },
  {
    title: "Which services does Monsoon Salon offer?",
    details:
      "Monsoon Salon offers hair services, beauty and skin care, makeup (including party and bridal makeup), nail services and advanced aesthetic treatments such as laser hair reduction, HydraFacial, HIFU and radiofrequency skin tightening.",
  },
  {
    title: "Where are Monsoon Salon outlets located?",
    details:
      `Monsoon Salon has ${networkSummary}. Use the Locations page to find the salon nearest to you, with its address, map and contact details.`,
  },
  {
    title: "Is Monsoon Salon a good salon franchise opportunity in India?",
    details:
      `Monsoon Salon operates a ${companyInfo.network.businessModel} model with brand support, training, technology and operations help. Investment ranges from about ₹15 lakh to ₹3 crore, depending on format, size and location.`,
  },
  {
    title: "How can I book an appointment or contact Monsoon Salon?",
    details:
      "You can call +91 9315788084, email info@monsoonsalon.com, use the Contact Us page, or find your nearest salon on the Locations page.",
  },
  // Refers to the Aesthetics pages, so it is shown only while they are published.
  ...(SHOW_AESTHETICS
    ? [
        {
          title: "Does Monsoon Salon offer aesthetic and skin treatments?",
          details:
            "Yes. The Aesthetics section covers laser hair reduction, laser skin treatments, skin rejuvenation and tightening, non-surgical skin lifting, HydraFacial, body contouring, skin analysis and RF skin firming.",
        },
      ]
    : []),
];

export const franchiseFaqs = [
  {
    title: "How do I start a Monsoon Salon franchise?",
    details:
      "Fill in the franchise enquiry form with your details, preferred salon type, city and budget. The Monsoon franchise team reviews your enquiry and contacts you with the next steps.",
  },
  {
    title: "What are the Monsoon Salon franchise models?",
    details:
      salonFormats.map(format => `${format.name}: ${format.description}`).join(" "),
  },
  {
    title: "What is the investment required for a Monsoon Salon franchise?",
    details:
      "Investment ranges from about ₹15 lakh to ₹3 crore, depending on the salon model, size and city. The franchise team shares exact figures for your location after you enquire.",
  },
  {
    title: "What support does Monsoon Salon give franchise partners?",
    details:
      "Franchise partners get continued business support across operations, HR and marketing, access to premium beauty products, training for artists and technicians, and the benefit of an established national brand.",
  },
  {
    title: "How many Monsoon Salon locations are there?",
    details:
      `Monsoon Salon has ${networkSummary}, operating through a ${companyInfo.network.businessModel} model.`,
  },
  {
    title: "Who can apply for a Monsoon Salon franchise?",
    details:
      "Both experienced entrepreneurs and first-time business owners can apply. The model is designed to be flexible and scalable for single-salon owners as well as multi-location investors.",
  },
];

export const locationsFaqs = [
  {
    title: "How do I find a Monsoon Salon near me?",
    details:
      "Use the search box and state filter on this page to find a Monsoon Salon by name, area or state, then open the salon page for its address, map and contact details.",
  },
  {
    title: "In which states does Monsoon Salon operate?",
    details:
      `Monsoon Salon operates across ${companyInfo.network.cityCountDisplay} in India. Use the directory's state filter for currently listed locations; a current state or Union Territory total is not asserted.`,
  },
  {
    title: "Can I open a Monsoon Salon franchise in my city?",
    details:
      "Yes. Submit the franchise enquiry form with your state and city and the team will confirm availability and the right salon model for your location.",
  },
  {
    title: "How do I get directions to a Monsoon Salon?",
    details:
      "Each salon page includes a Google Map and the full address so you can get directions directly.",
  },
];

export const aboutFaqs = [
  {
    title: "Who founded Monsoon Salon and who is its CEO?",
    details:
      `${companyInfo.founder.name} founded Monsoon Salon in ${companyInfo.foundedYear} and is its ${companyInfo.founder.designation}. Monsoon Salon operates a ${companyInfo.network.businessModel} model.`,
  },
  {
    title: "What is Monsoon Salon's growth plan?",
    details:
      "Monsoon Salon's business objectives include expansion in Tier 2, Tier 3 and Tier 4 markets, growth of Monsoon PRO and Pro Plus, stronger proprietary technology and professional beauty education.",
  },
  {
    title: "How does Monsoon Salon train its artists?",
    details:
      "The brand focuses on professional training and advanced education to continually build the skills of its artists so they deliver top-tier service every day.",
  },
  {
    title: "How can I contact Monsoon Salon?",
    details:
      `Call ${companyInfo.contact.phone}, email ${companyInfo.contact.email} or visit the business address at ${companyInfo.headquarters.address}.`,
  },
];
