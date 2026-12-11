import Link from "next/link";
import Image from "next/image";
import AestheticImage from "./AestheticImage";
import { aestheticServices } from "./data";
import AestheticMotion from "./AestheticMotion";
import AestheticFaq from "./AestheticFaq";
import styles from "./aesthetics.module.css";

export default function AestheticDetail({ service }) {
  return (
    <AestheticMotion contentKey={service.slug}>
      <div className="bg-white">
        <nav className="bg-white border-b" aria-label="Aesthetic treatments">
          <div className="max-w-6xl mx-auto px-4 py-3 flex flex-nowrap md:flex-wrap justify-start md:justify-center gap-x-1 gap-y-2 overflow-x-auto">
            {aestheticServices.map(treatment => (
              <Link key={treatment.slug} href={`/aesthetics/${treatment.slug}`} aria-current={treatment.slug === service.slug ? "page" : undefined} className={`${styles.tab} shrink-0 whitespace-nowrap text-center px-3 py-2 rounded-full text-sm md:text-base ${treatment.slug === service.slug ? "bg-amber-700 text-white font-semibold" : "text-neutral-800 hover:text-amber-700 hover:bg-amber-50"}`}>
                {treatment.machine}
              </Link>
            ))}
          </div>
        </nav>

        <section className="py-10 md:py-16 px-6">
          <div className="max-w-6xl mx-auto">
            <nav aria-label="Breadcrumb" className="text-sm text-neutral-600 mb-6"><Link href="/" className="hover:text-amber-700">Home</Link> / <Link href="/aesthetics" className="hover:text-amber-700">Aesthetics</Link> / <span aria-current="page">{service.category}</span></nav>
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <div className={styles.imageFrame} data-aesthetic-reveal data-reveal-priority data-reveal-direction="left"><Image src={service.img} alt={service.machine} width={540} height={520} priority sizes="(min-width: 1152px) 552px, (min-width: 768px) 50vw, 100vw" style={{ objectPosition: service.imagePosition || "center" }} className="w-full h-[280px] md:h-[520px] object-cover" /></div>
              <div className={styles.intro}>
                <h1 className="text-3xl md:text-4xl font-semibold text-neutral-800">{service.machine}</h1>
                <p className="text-amber-700 font-semibold mt-4">{service.category}</p>
                <p className="text-neutral-600 text-base mt-4 leading-relaxed">{service.intro}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-3 mt-6 text-sm font-semibold text-amber-700">
                  <a href="#how-it-works" className="underline underline-offset-4">How does this work?</a>
                  {service.facts.length > 0 && <a href="#treatment-information" className="underline underline-offset-4">Treatment information</a>}
                  {service.variants.length > 0 && <a href="#treatment-options" className="underline underline-offset-4">Treatment options</a>}
                  <a href="#aesthetics-faq" className="underline underline-offset-4">FAQs</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-10 md:py-16 px-6" aria-labelledby="how-it-works-title">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-start">
            <div data-aesthetic-reveal data-reveal-direction="left">
              <h2 id="how-it-works-title" className="text-3xl md:text-4xl font-semibold text-neutral-800">How does this work?</h2>
              <div className="mt-6 space-y-4 text-neutral-600 leading-relaxed">{service.howItWorks.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
              {service.facts.length > 0 && <section id="treatment-information" className="mt-8" aria-labelledby="treatment-information-title">
                <h3 id="treatment-information-title" className="text-xl font-semibold text-neutral-800 mb-4">{service.factsHeading || "Treatment information"}</h3>
                <ul className="grid sm:grid-cols-2 gap-4">{service.facts.map(fact => <li key={fact} className={`${styles.infoCard} bg-gray-50 rounded-lg p-4 text-neutral-700 leading-relaxed`}>{fact}</li>)}</ul>
              </section>}
            </div>
            <div className={styles.imageFrame} data-aesthetic-reveal data-reveal-direction="right" data-reveal-delay="120"><AestheticImage src={service.img} alt={service.machine} loading="lazy" width={540} height={520} sizes="(min-width: 1152px) 552px, (min-width: 768px) 50vw, 100vw" style={{ objectPosition: service.imagePosition || "center" }} className="w-full h-[280px] md:h-[520px] object-cover" /></div>
          </div>
        </section>

        {service.variants.length > 0 && <section id="treatment-options" className="py-10 md:py-16 px-6 bg-gradient-to-b from-[#f6efe7] to-[#efe2d6]" aria-labelledby="treatment-options-title">
          <div className="max-w-6xl mx-auto">
            <h2 id="treatment-options-title" className="text-3xl md:text-4xl font-semibold text-neutral-800" data-aesthetic-reveal>Treatment options</h2>
            {service.variantsIntro && <p className="text-neutral-600 mt-4 leading-relaxed">{service.variantsIntro}</p>}
            <div className="grid sm:grid-cols-2 gap-5 mt-8">{service.variants.map((variant, index) => <article key={variant.name} className={`${styles.infoCard} bg-white/70 rounded-2xl shadow-md p-6`} data-aesthetic-reveal data-reveal-delay={(index % 2) * 120}><h3 className="text-xl font-semibold text-neutral-800">{variant.name}</h3><p className="text-neutral-600 mt-3 leading-relaxed">{variant.description}</p></article>)}</div>
          </div>
        </section>}

        {service.sections.length > 0 && <section className="py-10 md:py-16 px-6" aria-label="Treatment benefits and concerns" data-aesthetic-reveal>
          <div className="max-w-6xl mx-auto space-y-4">
            {service.sections.map((section, index) => <details key={section.title} open={index === 0} className={`${styles.question} border rounded-md`} data-aesthetic-accordion>
              <summary className="px-5 py-5 cursor-pointer"><h2 className="flex items-center justify-between gap-4 text-lg md:text-xl font-semibold text-neutral-800"><span>{section.title}</span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true"><path d="m5 7 5 5 5-5" strokeWidth="1.5" /></svg></h2></summary>
              <div className="px-5 pb-5"><ul className="list-disc pl-5 space-y-3 text-neutral-600 leading-relaxed">{section.items.map(item => <li key={item}>{item}</li>)}</ul></div>
            </details>)}
          </div>
        </section>}

        <AestheticFaq faqs={service.faqs} />
        <div className="px-6 py-12 text-center" data-aesthetic-reveal><Link href="/contact-us" className={`${styles.cta} inline-block bg-[#8f7229] text-white px-8 py-3 rounded-md font-semibold hover:bg-[#7d6323]`}>Enquire about this treatment</Link><p className="mt-5"><Link href="/aesthetics" className={`${styles.textLink} text-amber-700`}>View all aesthetic treatments</Link></p></div>
      </div>
    </AestheticMotion>
  );
}
