import Link from "next/link";
import FaqSection from "../FaqSection";
import { COMPANY_UPDATED_AT, COMPANY_UPDATED_DISPLAY, companyInfo } from "../../data/companyInfo";

export const profileLinkClass = "text-[#8f7229] underline underline-offset-4 hover:text-[#7d6323]";

export function ProfileSection({ id, title, children }) {
  return <section id={id} className="scroll-mt-24"><h2 className="text-2xl md:text-3xl font-semibold text-neutral-800 mb-5">{title}</h2><div className="space-y-4 text-neutral-600 leading-relaxed">{children}</div></section>;
}

export function ProfileList({ items }) {
  return <ul className="grid sm:grid-cols-2 gap-3">{items.map(item => <li key={item} className="bg-[#FFF5EB] rounded-xl px-5 py-4">{item}</li>)}</ul>;
}

export function ProfileLinks() {
  return <p className="flex flex-wrap gap-x-6 gap-y-3 mt-6"><Link className={profileLinkClass} href={companyInfo.profileUrl}>Company Profile</Link><Link className={profileLinkClass} href={companyInfo.founder.profileUrl}>Meet Our Founder: {companyInfo.founder.name}</Link></p>;
}

export default function ProfileLayout({ title, subtitle, intro, path, navigation, children, faqs }) {
  return <>
    <section className="bg-[#FFF5EB] px-6 py-12 md:py-20">
      <div className="max-w-5xl mx-auto">
        <nav aria-label="Breadcrumb" className="text-sm text-neutral-600 mb-6"><Link href="/" className={profileLinkClass}>Home</Link> / <span aria-current="page">{title}</span></nav>
        <h1 className="text-3xl md:text-5xl font-semibold text-neutral-800">{title}</h1>
        {subtitle && <p className="text-lg font-semibold text-[#8f7229] mt-5">{subtitle}</p>}
        <p className="text-base md:text-lg leading-relaxed text-neutral-600 mt-5">{intro}</p>
        <p className="text-sm text-neutral-500 mt-5">Information updated: <time dateTime={COMPANY_UPDATED_AT}>{COMPANY_UPDATED_DISPLAY}</time></p>
      </div>
    </section>
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-16">
      <nav aria-label="On this page" className="flex flex-wrap gap-x-5 gap-y-3 border-b pb-6 mb-10 text-sm">{navigation.map(([label, id]) => <a key={id} href={`${path}#${id}`} className={profileLinkClass}>{label}</a>)}</nav>
      <div className="space-y-12">{children}</div>
    </div>
    <FaqSection faqs={faqs} title="Questions and Answers" />
  </>;
}
