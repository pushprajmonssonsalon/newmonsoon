import styles from "./aesthetics.module.css";

export default function AestheticFaq({ faqs }) {
  return (
    <section id="aesthetics-faq" className="bg-gradient-to-b from-[#efe2d6] to-[#f6efe7] py-16 px-6" aria-labelledby="aesthetics-faq-title">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10" data-aesthetic-reveal>
          <p className="text-amber-700 text-sm tracking-[0.2em] uppercase mb-3">Your questions, answered</p>
          <h2 id="aesthetics-faq-title" className="text-3xl md:text-5xl font-semibold text-neutral-800">Frequently Asked Questions</h2>
        </div>
        <div className="max-w-4xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <details key={faq.title} className={`${styles.question} ${styles.faqQuestion} bg-white/70 rounded-2xl shadow-md`} data-aesthetic-accordion data-aesthetic-reveal data-reveal-delay={(index % 3) * 75}>
              <summary className="px-5 sm:px-6 py-5 cursor-pointer">
                <h3 className="flex items-center justify-between gap-5 text-lg font-semibold text-neutral-800">
                  <span>{faq.title}</span><span className={styles.faqIcon} aria-hidden="true"><span /><span /></span>
                </h3>
              </summary>
              <div data-accordion-content><div className="px-5 sm:px-6 pb-6 text-neutral-600 leading-relaxed"><p>{faq.details}</p></div></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
