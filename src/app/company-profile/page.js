import Link from "next/link";
import ProfileLayout, { ProfileSection, ProfileList, profileLinkClass } from "../../components/company/ProfileLayout";
import { companyInfo as c, COMPANY_UPDATED_AT, companyDescriptions, networkSummary, companyFaqs, salonFormats, associatedBrands, franchiseSupport, technologyDescription, technologyCapabilities, revenueStreams, services, turnoverAnswer, profitabilityAnswer } from "../../data/companyInfo";
import { buildMetadata, jsonLd, pageSchema, breadcrumbSchema, associatedBrandSchemas, SITE_URL } from "../../lib/seo";

const title = `${c.brandName} Company Profile | Revenue, Franchise & Leadership`;
export const metadata = buildMetadata({ title, description: `${companyDescriptions.short} Explore its revenue, business model and leadership.`, path: c.profileUrl });

export default function CompanyProfile() {
  const facts = [
    ["Brand", c.brandName], ["Established", String(c.foundedYear)],
    ["Founder & CEO", <Link className={profileLinkClass} href={c.founder.profileUrl}>{c.founder.name}</Link>],
    ["Salon network", `${c.network.salonCountDisplay} salons`], ["Geographical presence", c.network.cityCountDisplay],
    ["Business model", c.network.businessModel], ["Headquarters", `${c.headquarters.city}, ${c.headquarters.country}`],
    [`FY ${c.financials.revenue.financialYear} revenue`, c.financials.revenue.display], ["Annualised revenue run-rate", c.financials.annualisedRunRate.display],
    ["Business address", c.headquarters.address], ["Official website", <a className={profileLinkClass} href={c.website}>{c.website}</a>],
  ];
  const schema = {
    ...pageSchema({ type: "AboutPage", name: title, description: metadata.description, path: c.profileUrl }),
    "@id": `${SITE_URL}${c.profileUrl}#webpage`,
    dateModified: COMPANY_UPDATED_AT,
    mainEntity: { "@id": `${SITE_URL}/#organization` },
    mentions: [{ "@id": `${SITE_URL}${c.founder.profileUrl}#person` }, ...associatedBrandSchemas()],
  };
  return <>
    <script {...jsonLd(schema)} />
    <script {...jsonLd(breadcrumbSchema([["Home", "/"], ["Company Profile", c.profileUrl]]))} />
    <ProfileLayout title="Monsoon Salon – Company Profile" intro={companyDescriptions.short} subtitle="Company information, revenue, business model and leadership" path={c.profileUrl} faqs={companyFaqs} navigation={[["Company facts", "company-facts"], ["Financial performance", "financial-performance"], ["Franchise model", "franchise-model"], ["Technology", "technology"], ["Associated brands", "associated-brands"], ["Leadership", "leadership"]]}>
      <ProfileSection id="about" title="About Monsoon Salon">
        <p>{companyDescriptions.business}</p>
        <p>The business is building an integrated salon-to-retail beauty ecosystem that combines affordable luxury services, professional haircare and skincare, proprietary technology, franchise infrastructure and consumer beauty brands.</p>
        <p>Its services include {services.join(", ").toLowerCase()}. Professional salon expertise, standardised services, training and product distribution underpin its approach.</p>
        <p>The broader business ecosystem includes {c.ecosystem.join(", ")}. These names are presented as associated businesses, brands and formats, without implying a verified legal ownership or shareholding structure.</p>
      </ProfileSection>
      <ProfileSection id="company-facts" title="Official Company Facts">
        <dl className="grid sm:grid-cols-2 gap-4">{facts.map(([label, value]) => <div key={label} className="rounded-2xl bg-[#FFF5EB] p-5"><dt className="text-sm text-neutral-600">{label}</dt><dd className="font-semibold text-neutral-800 mt-2 break-words">{value}</dd></div>)}</dl>
        <p className="text-sm">Financial figures are official management-reported information about the Monsoon Salon business. They are not attributed here to a particular registered legal entity.</p>
      </ProfileSection>
      <ProfileSection id="financial-performance" title="Financial Performance and Business Growth">
        <h3 className="text-xl font-semibold text-neutral-800">What is Monsoon Salon&apos;s annual turnover?</h3>
        <p>{turnoverAnswer}</p>
        <p>Company management also reports year-on-year revenue growth of {c.financials.yearOnYearGrowth.display} for {c.financials.yearOnYearGrowth.consecutiveYears} consecutive years.</p>
        <p>{profitabilityAnswer}</p>
        <p>These figures are management-reported, not represented as independently audited. Business revenue is not equated with total franchise network system-wide sales. No profit amount, valuation or forecast is stated.</p>
        {c.financials.supportingDocuments.length > 0 && <ul>{c.financials.supportingDocuments.map(document => <li key={document.url}><a href={document.url} className={profileLinkClass}>{document.title}</a></li>)}</ul>}
        <h3 className="text-xl font-semibold text-neutral-800">Business revenue streams</h3>
        <ProfileList items={revenueStreams} />
      </ProfileSection>
      <ProfileSection id="franchise-model" title="A 100% Franchise-Based Business Model">
        <p>Across its network of {networkSummary}, Monsoon Salon operates through franchise partners. The central organisation manages the brand and provides infrastructure, professional products and continuing business support.</p>
        <ProfileList items={franchiseSupport} />
        <p><Link className={profileLinkClass} href="/franchise-enquiry">Explore franchise opportunities</Link> or review <Link className={profileLinkClass} href="/franchise/cost">franchise investment and costs</Link>.</p>
      </ProfileSection>
      <ProfileSection id="salon-formats" title="Salon Formats">
        <div className="grid md:grid-cols-3 gap-5">{salonFormats.map(format => <article key={format.name} className="bg-[#FFF5EB] p-6 rounded-2xl"><h3 className="text-xl font-semibold text-neutral-800">{format.name}</h3><p className="mt-3">{format.description}</p></article>)}</div>
        <p>The {c.network.salonCountDisplay} salon count describes the combined network; no separate format-level counts are stated.</p>
      </ProfileSection>
      <ProfileSection id="technology" title="Technology and Business Infrastructure">
        <p>{technologyDescription}</p><ProfileList items={technologyCapabilities} />
        <p>The ecosystem connects physical beauty services, professional product distribution, retail, e-commerce, professional education and advanced beauty and wellness services.</p>
      </ProfileSection>
      <ProfileSection id="associated-brands" title="Associated Beauty and Wellness Brands">
        {associatedBrands.map(brand => <article key={brand.id} id={brand.id} className="rounded-2xl bg-[#FFF5EB] p-6 scroll-mt-24"><h3 className="text-xl font-semibold text-neutral-800">{brand.name}</h3>{brand.positioning && <p className="font-medium text-[#8f7229] mt-3">{brand.positioning}</p>}<p className="mt-3">{brand.description}</p></article>)}
      </ProfileSection>
      <ProfileSection id="leadership" title="Leadership">
        <p>{companyDescriptions.founder}</p>
        <p>Her leadership combines franchise development, professional beauty products, proprietary technology, training and consumer-facing brands.</p>
        <p><Link className={profileLinkClass} href={c.founder.profileUrl}>Read Shubhi Johari&apos;s biography and leadership profile</Link>.</p>
      </ProfileSection>
    </ProfileLayout>
  </>;
}
