// Approved first-party facts supplied by company management. Update public facts here.
// This is a content update date, not an audit date or the date of the run-rate report.
export const COMPANY_UPDATED_AT = "2026-12-02";
export const COMPANY_UPDATED_DISPLAY = "2 December 2026";

export const companyInfo = {
  brandName: "Monsoon Salon",
  website: "https://www.monsoonsalon.com/",
  profileUrl: "/company-profile",
  foundedYear: 2012,
  founder: {
    name: "Shubhi Johari",
    designation: "Founder & CEO",
    profileUrl: "/leadership/shubhi-johari",
    linkedin: "https://www.linkedin.com/in/shubhi-johari-52166710/",
    education: "Jesus & Mary College, University of Delhi",
    // No approved professional portrait was identifiable in the project.
    portrait: null,
  },
  network: {
    salonCount: 111,
    salonCountDisplay: "111+",
    cityCountApproximate: 70,
    cityCountDisplay: "approximately 70 cities",
    businessModel: "100% franchise-based",
  },
  headquarters: {
    city: "New Delhi",
    country: "India",
    address: "The Infinity, Plot No. 88, Okhla Phase III, New Delhi – 110020, India",
    postalAddress: {
      streetAddress: "The Infinity, Plot No. 88, Okhla Phase III",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110020",
      addressCountry: "IN",
    },
  },
  contact: { phone: "+91-9315788084", email: "info@monsoonsalon.com" },
  // Existing first-party profiles retained; do not add directories or associated brands as sameAs.
  socialProfiles: {
    instagram: "https://www.instagram.com/monsoonsalon/",
    facebook: "https://www.facebook.com/monsoonsalon/",
    youtube: "https://www.youtube.com/user/monsoonsalon",
    twitter: "https://twitter.com/monsoonsalon",
    pinterest: "https://in.pinterest.com/monsoonsalon/",
  },
  financials: {
    revenue: { amountINR: 480000000, display: "approximately ₹48 crore", financialYear: "2025–26", source: "Management-reported" },
    annualisedRunRate: { amountINR: 1000000000, display: "approximately ₹100 crore", source: "Management-reported" },
    yearOnYearGrowth: { display: "over 50%", consecutiveYears: 2, source: "Management-reported" },
    fundingModel: "Bootstrapped",
    institutionalCapitalRaised: false,
    profitabilityStatus: "Profitable",
    // Add only approved public supporting documents; no placeholders are rendered.
    supportingDocuments: [],
  },
  ecosystem: ["The Professional", "Monsoon Salon", "Monsoon PRO", "Pro Plus", "Argatin", "Spring H₂O"],
  // Preserve existing legal disclosures without asserting unverified operating-company ownership.
  legalDisclosureName: "The Professional Hair Salon & Spa (India) Pvt. Ltd.",
  associatedLegalCompany: "The Professional Hair Salon & Spa (India) Private Limited",
  associatedBusinessName: "The Professional World",
};

export const networkSummary = `${companyInfo.network.salonCountDisplay} salons across ${companyInfo.network.cityCountDisplay} in India`;
export const companyDescriptions = {
  short: `${companyInfo.brandName} is an Indian professional beauty and wellness franchise chain founded in ${companyInfo.foundedYear} by ${companyInfo.founder.name}, with ${networkSummary}.`,
  business: `Monsoon Salon operates a ${companyInfo.network.businessModel} model, combining professional salon services, training, proprietary technology and salon-grade product distribution. Its focus is bringing organised beauty and wellness services closer to consumers in India's Tier 2, Tier 3 and Tier 4 markets.`,
  founder: `${companyInfo.founder.name} is a first-generation entrepreneur and Founder & CEO of Monsoon Salon and The Professional. She founded Monsoon Salon in ${companyInfo.foundedYear} to build a professionally managed, scalable beauty and wellness business in India.`,
};

export const salonFormats = [
  { name: "Monsoon Salon", description: "Premium full-service salon." },
  { name: "Monsoon PRO", description: "Professional salon format." },
  { name: "Pro Plus", description: "More accessible salon format." },
];

export const associatedBrands = [
  { name: "Argatin", id: "argatin", description: "Argatin is a professional haircare brand built around argan-oil-based formulations. Initially focused on professional salon distribution, it is expanding towards retail consumers, with an emphasis on salon-grade haircare, product performance and professional expertise." },
  { name: "Spring H₂O", id: "spring-h2o", positioning: "Botanicals activated by mineral spring water.", description: "Spring H₂O is a premium mineral-botanical haircare and skincare brand focused on botanical ingredients and mineral spring water. It is being developed for omnichannel distribution through e-commerce, marketplaces and quick-commerce platforms." },
];

export const franchiseSupport = ["Brand management", "Franchise development", "Training and education", "Proprietary technology", "Professional product distribution", "Operational systems", "Standardised processes", "Ongoing business support"];
export const technologyCapabilities = ["Centralised MIS and reporting", "Billing and revenue monitoring", "Customer data management", "Repeat customer tracking", "Franchise performance monitoring", "Business KPIs", "Operational standardisation", "Franchise-level business performance visibility"];
export const technologyDescription = "Monsoon Salon has developed proprietary ERP and billing software, applications and integrations that are mandatory for franchise partners under the franchise agreement. This infrastructure supports a technology-enabled franchise operating model.";
export const revenueStreams = ["Franchise fees and royalties", "Professional product sales to franchise partners", "Salon-grade product distribution", "Retail and e-commerce", "Professional back-bar products", "Training and education", "Other network-related business activities"];
export const services = ["Haircare", "Skincare", "Beauty services", "Nail care", "Eyelash extensions", "Wellness treatments"];

export const turnoverAnswer = `According to official management-reported financial information, Monsoon Salon reported ${companyInfo.financials.revenue.display} in revenue for FY ${companyInfo.financials.revenue.financialYear}. Its subsequently reported annualised revenue run-rate was ${companyInfo.financials.annualisedRunRate.display}. Annualised run-rate is distinct from actual financial-year revenue and is not a guarantee of future revenue.`;
export const profitabilityAnswer = "According to company management, the Monsoon Salon business is bootstrapped and profitable, with no external institutional capital raised to date.";

export const companyFaqs = [
  { title: "What is Monsoon Salon?", details: companyDescriptions.short },
  { title: "When was Monsoon Salon founded, and who is its founder and CEO?", details: `Monsoon Salon was founded in ${companyInfo.foundedYear} by ${companyInfo.founder.name}, its ${companyInfo.founder.designation}.` },
  { title: "How many salons and cities are in the Monsoon Salon network?", details: `Monsoon Salon has ${networkSummary}. This is the combined network, not a separate count for each salon format.` },
  { title: "Where is Monsoon Salon headquartered?", details: `Monsoon Salon is headquartered in New Delhi, India. Its business address is ${companyInfo.headquarters.address}.` },
  { title: "What is Monsoon Salon's annual turnover?", details: turnoverAnswer },
  { title: `What was Monsoon Salon's revenue in FY ${companyInfo.financials.revenue.financialYear}?`, details: `According to official management-reported information, the Monsoon Salon business recorded ${companyInfo.financials.revenue.display} in revenue for FY ${companyInfo.financials.revenue.financialYear}. The figure is not presented as audited revenue or as total franchise network system-wide sales.` },
  { title: "What is Monsoon Salon's annualised revenue run-rate?", details: `The subsequently reported annualised revenue run-rate was ${companyInfo.financials.annualisedRunRate.display}, according to company management. This is a pace-of-revenue measure, not actual FY26 turnover or a financial forecast.` },
  { title: "Is Monsoon Salon profitable, and has it raised institutional funding?", details: profitabilityAnswer },
  { title: "What is Monsoon Salon's business model?", details: `Monsoon Salon is ${companyInfo.network.businessModel}. The central organisation supports partners through brand management, franchise development, training, technology, professional products, operational systems and ongoing business support.` },
  { title: "What services does Monsoon Salon offer?", details: `Services include ${services.join(", ").toLowerCase()}. Availability varies by salon.` },
  { title: "What are the Monsoon Salon franchise formats?", details: salonFormats.map(format => `${format.name}: ${format.description}`).join(" ") },
  { title: "What technology does Monsoon Salon use for franchise management?", details: `${technologyDescription} Capabilities include ${technologyCapabilities.join(", ").toLowerCase()}.` },
  { title: "Which beauty brands are associated with Monsoon Salon?", details: "Argatin and Spring H₂O are associated brands within the broader beauty and wellness ecosystem. Argatin focuses on professional argan-oil-based haircare; Spring H₂O focuses on premium mineral-botanical haircare and skincare." },
];

export const founderResponsibilities = ["Business strategy and expansion", "Franchise development and partner relationships", "Brand positioning and marketing", "Financial planning and business performance", "Investor relationships and fundraising", "Professional haircare and beauty product development", "Retail and e-commerce distribution", "Proprietary ERP, technology and digital infrastructure", "Training, education and talent development", "Strategic partnerships", "International business development"];
export const founderVision = ["Expand Monsoon Salon in Tier 2, Tier 3 and Tier 4 cities", "Expand Monsoon PRO and Pro Plus", "Integrate advanced aesthetics and wellness services into salon locations", "Scale Argatin and Spring H₂O through retail, e-commerce and quick-commerce", "Strengthen proprietary ERP, franchise analytics and customer relationship management", "Build professional beauty education and skill development initiatives", "Develop a nationally recognised Indian beauty and wellness platform"];
export const founderFaqs = [
  { title: "Who is Shubhi Johari?", details: companyDescriptions.founder },
  { title: "What is Shubhi Johari's role at Monsoon Salon?", details: "As Founder & CEO, Shubhi Johari leads business strategy, franchise development, brand positioning, financial planning, technology, professional products, training and strategic partnerships." },
  { title: "When did Shubhi Johari establish Monsoon Salon?", details: `Shubhi Johari established Monsoon Salon in ${companyInfo.foundedYear}.` },
  { title: "What is Shubhi Johari's educational background?", details: `Shubhi Johari is a graduate of ${companyInfo.founder.education}.` },
  { title: "What are Shubhi Johari's professional achievements?", details: `She developed a network of ${networkSummary}, a scalable franchise operating model, proprietary ERP and billing software, and an integrated salon-to-retail beauty business. According to management, the business is bootstrapped and profitable.` },
  { title: "What businesses and brands is Shubhi Johari associated with?", details: "Shubhi Johari is Founder & CEO of Monsoon Salon and The Professional, and is associated with the development of Argatin and Spring H₂O within the broader beauty and wellness ecosystem." },
  { title: "What is Shubhi Johari's vision for Monsoon Salon?", details: "Her business objectives include expansion in Tier 2, Tier 3 and Tier 4 markets, growth of the salon formats and associated brands, stronger technology infrastructure, and professional beauty education." },
];
