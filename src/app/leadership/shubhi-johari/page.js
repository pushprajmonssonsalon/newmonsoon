import Image from "next/image";
import Link from "next/link";
import ProfileLayout, { ProfileSection, ProfileList, profileLinkClass } from "../../../components/company/ProfileLayout";
import { companyInfo as c, COMPANY_UPDATED_AT, companyDescriptions, networkSummary, founderFaqs, founderResponsibilities, founderVision, associatedBrands } from "../../../data/companyInfo";
import { buildMetadata, jsonLd, pageSchema, breadcrumbSchema, founderSchema, SITE_URL } from "../../../lib/seo";

const title = `${c.founder.name} – ${c.founder.designation} of ${c.brandName}`;
export const metadata = buildMetadata({ title, description: "Explore the professional journey, leadership, achievements and entrepreneurial vision of Shubhi Johari, Founder & CEO of Monsoon Salon.", path: c.founder.profileUrl });

export default function FounderProfile() {
  const profile = {
    ...pageSchema({ type: "ProfilePage", name: title, description: metadata.description, path: c.founder.profileUrl }),
    "@id": `${SITE_URL}${c.founder.profileUrl}#webpage`,
    dateModified: COMPANY_UPDATED_AT,
    mainEntity: founderSchema(),
    about: { "@id": `${SITE_URL}${c.founder.profileUrl}#person` },
  };
  return <>
    <script {...jsonLd(profile)} />
    <script {...jsonLd(breadcrumbSchema([["Home", "/"], ["Shubhi Johari", c.founder.profileUrl]]))} />
    <ProfileLayout title={c.founder.name} subtitle="Founder & CEO – Monsoon Salon / The Professional" intro={companyDescriptions.founder} path={c.founder.profileUrl} faqs={founderFaqs} navigation={[["Entrepreneurial journey", "journey"], ["Education", "education"], ["Leadership", "business-leadership"], ["Achievements", "achievements"], ["Vision", "vision"], ["Industry participation", "industry"]]}>
      {c.founder.portrait && <Image src={c.founder.portrait} alt="Shubhi Johari, Founder & CEO of Monsoon Salon" width={480} height={600} className="rounded-2xl h-auto max-w-full" />}
      <ProfileSection id="journey" title="Entrepreneurial Journey">
        <p>As a first-generation entrepreneur, Shubhi Johari established Monsoon Salon in {c.foundedYear} to address the gap in access to organised, professional-quality beauty and wellness services in India&apos;s Tier 2, Tier 3 and Tier 4 markets.</p>
        <p>She has developed an integrated salon-to-retail business model combining franchise-led salon services, professional product distribution, proprietary technology, training and education, and consumer-facing beauty brands.</p>
        <p>Her focus is an integrated beauty and wellness ecosystem rather than only a conventional salon chain. According to company management, the business has been developed through a bootstrapped and profitable operating model.</p>
      </ProfileSection>
      <ProfileSection id="education" title="Educational Background">
        <p>Shubhi Johari is a graduate of {c.founder.education}.</p>
      </ProfileSection>
      <ProfileSection id="business-leadership" title="Business Leadership and Responsibilities"><ProfileList items={founderResponsibilities} /></ProfileSection>
      <ProfileSection id="achievements" title="Professional Achievements">
        <ul className="list-disc pl-6 space-y-3">
          <li>Founded Monsoon Salon in {c.foundedYear} and developed a network of {networkSummary}.</li>
          <li>Developed a scalable, {c.network.businessModel} operating model.</li>
          <li>Established proprietary ERP and billing software with integrated franchise management applications.</li>
          <li>Developed an integrated salon-to-retail beauty business and associated professional beauty brands, including Argatin and Spring H₂O.</li>
          <li>Built a bootstrapped and profitable business without external institutional capital, according to company management.</li>
          <li>Led a business reporting {c.financials.revenue.display} in FY {c.financials.revenue.financialYear} revenue and {c.financials.yearOnYearGrowth.display} year-on-year revenue growth for two consecutive years, according to management-reported information. <Link href={`${c.profileUrl}#financial-performance`} className={profileLinkClass}>See financial reporting context</Link>.</li>
        </ul>
      </ProfileSection>
      <ProfileSection id="associated-businesses" title="Associated Businesses and Brands">
        <p>Shubhi Johari is Founder & CEO of Monsoon Salon and The Professional. Her work spans salon services, franchise infrastructure, professional education and associated beauty brands.</p>
        {associatedBrands.map(brand => <article key={brand.id} className="bg-[#FFF5EB] rounded-2xl p-6"><h3 className="text-xl font-semibold text-neutral-800">{brand.name}</h3><p className="mt-3">{brand.description}</p><p className="mt-3"><Link href={`${c.profileUrl}#${brand.id}`} className={profileLinkClass}>Explore {brand.name} in the company profile</Link></p></article>)}
      </ProfileSection>
      <ProfileSection id="vision" title="Business Vision and Future Plans">
        <p>The following are business objectives and future plans, rather than claims of completed initiatives.</p><ProfileList items={founderVision} />
      </ProfileSection>
      <ProfileSection id="industry" title="Industry Participation">
        <ul className="list-disc pl-6 space-y-3"><li>Invited to participate in the Cosmo W Women in Beauty Series panel on Power, Profit and Purpose. The invitation is not presented as a completed appearance.</li><li>Associated with Cosmoprof and the international professional beauty industry since {c.foundedYear}.</li><li>Planned participation in the Cosmoprof Worldwide Bologna 2027 Buyer Program.</li></ul>
      </ProfileSection>
      <ProfileSection id="official-profile" title="Official Profile and Company Information">
        <p><a href={c.founder.linkedin} target="_blank" rel="noopener noreferrer" className={profileLinkClass}>Shubhi Johari on LinkedIn</a></p>
        <p><Link href={c.profileUrl} className={profileLinkClass}>Monsoon Salon Company Profile: revenue, business model and leadership</Link></p>
        <p>Professional and business information on this page is based on the supplied official company information. Financial achievements are management-reported; the company profile explains the reporting periods and distinction between revenue and run-rate.</p>
      </ProfileSection>
    </ProfileLayout>
  </>;
}
