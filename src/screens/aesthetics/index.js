import Image from "next/image";
import Link from "next/link";
import { aestheticServices, aestheticFaqs } from "./data";
import AestheticMotion from "./AestheticMotion";
import AestheticFaq from "./AestheticFaq";
import AestheticImage from "./AestheticImage";
import styles from "./aesthetics.module.css";
import heroImg from "../../assets/images/banner1.webp";

export default function Aesthetics() {
  return (
    <AestheticMotion contentKey="landing">
      <section className="bg-[#FFF5EB] py-12 md:py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div className={`text-center md:text-left ${styles.intro}`}>
            <p className="text-xl tracking-[0.3em] text-amber-700 uppercase">Monsoon Aesthetics</p>
            <h1 className="text-3xl md:text-5xl font-semibold text-neutral-800 mt-3">Advanced Aesthetic &amp; Skin Treatments</h1>
            <p className="text-neutral-600 text-base md:text-lg mt-5">Explore the treatment categories below for descriptions, treatment information and the available options.</p>
            <a href="#aesthetic-treatments" className={`${styles.textLink} inline-block mt-6 text-amber-700 font-semibold`}>Explore treatments</a>
          </div>
          <div className={`${styles.imageFrame} rounded-[28px] shadow-md`} data-aesthetic-reveal data-reveal-priority data-reveal-direction="right"><Image src={heroImg} alt="Monsoon Aesthetics" width={600} height={450} priority sizes="(min-width: 1280px) 620px, (min-width: 768px) 50vw, 100vw" className="w-full h-[260px] md:h-[420px] object-cover" /></div>
        </div>
      </section>

      <section id="aesthetic-treatments" className="bg-gradient-to-b from-[#f6efe7] to-[#efe2d6] py-20 px-6" aria-labelledby="aesthetic-treatments-title">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14" data-aesthetic-reveal>
            <p className="text-xl tracking-[0.3em] text-amber-700 uppercase">Our Services</p>
            <h2 id="aesthetic-treatments-title" className="text-3xl md:text-5xl font-semibold text-neutral-800 mt-3">Treatments Tailored For You</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 lg:gap-8">
            {aestheticServices.map((service, index) => (
              <Link key={service.slug} href={`/aesthetics/${service.slug}`} prefetch={false} aria-label={`Explore ${service.machine}: ${service.category}`} className={`${styles.card} text-left bg-white/60 rounded-[28px] overflow-hidden shadow-md hover:shadow-xl`} data-aesthetic-reveal data-reveal-delay={(index % 4) * 90}>
                <div className="aspect-[284/224] overflow-hidden">
                  <AestheticImage width={284} height={224} sizes="(min-width: 1280px) 296px, (min-width: 768px) 25vw, (min-width: 640px) 33vw, 50vw" style={{ objectPosition: service.imagePosition || "center" }} src={service.img} alt={service.category} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="p-3 sm:p-6 text-center flex flex-col flex-1">
                  <h3 className="text-base sm:text-xl font-semibold text-neutral-800 mb-3 break-words">{service.category}</h3>
                  <p className="text-neutral-600 text-sm mb-4">{service.machine}</p>
                  <span className="text-amber-700 text-sm font-semibold mt-auto">Know More <span className={styles.cardArrow} aria-hidden="true">→</span></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <AestheticFaq faqs={aestheticFaqs} />
    </AestheticMotion>
  );
}
