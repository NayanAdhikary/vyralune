import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const faqs = [
  {
    question: 'How fast is delivery?',
    answer: 'Standard turnaround is 5–7 business days from approved scripts to final delivery. Rush projects (48h script → 3-day delivery) available for retainer clients. Monthly retainers include rolling delivery schedules.',
  },
  {
    question: 'Who owns the content and ad usage rights?',
    answer: 'You own all content in perpetuity. Full paid ad usage rights across all platforms (TikTok, Meta, YouTube, Snapchat, TV, OOH) included at no extra cost. Raw footage and project files provided upon request.',
  },
  {
    question: 'How many revisions are included?',
    answer: 'Two revision rounds per asset included in all packages. Additional revisions available at $75/round. Retainer clients get unlimited revisions within scope.',
  },
  {
    question: 'Can you cast creators in specific countries or languages?',
    answer: 'Yes. Our creator network spans 25+ countries including US, UK, EU, GCC, APAC, and LATAM. We cast native speakers for localized scripts and handle cultural adaptation. Supported languages: English, Spanish, French, German, Arabic, Japanese, Korean, Portuguese, Italian, Dutch, and more.',
  },
  {
    question: 'Do you write scripts and hooks?',
    answer: 'Yes. Every project includes strategy, scriptwriting, and hook development by our in-house creative team. We research your competitors, analyze your top-performing ads, and build data-backed creative frameworks. 3 hook variations per script standard.',
  },
  {
    question: 'Do you provide raw footage?',
    answer: 'Yes. All raw footage (unedited creator files) delivered via secure cloud link upon project completion. Useful for future edits, whitelisting, or building your own content library.',
  },
  {
    question: 'What platforms do you optimize for?',
    answer: 'TikTok (9:16, Spark Ads ready), Instagram Reels (9:16, Reels Ads ready), YouTube Shorts (9:16), Meta Feed/Stories (4:5, 1:1, 9:16), Amazon/Shopify product video specs, and custom dimensions for OTT/TV.',
  },
  {
    question: 'What\'s the difference between a one-off campaign and a monthly retainer?',
    answer: 'One-off: Fixed scope, fixed price, 15–30 assets delivered in a single batch. Retainer: Ongoing partnership, 30–60+ assets/month, priority scheduling, dedicated creative strategist, rolling revisions, volume discounts (20–30% savings), and quarterly creative audits.',
  },
];

export default function FAQ() {
  const [ref, isVisible] = useScrollAnimation();
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={ref} className={`faq animate-fade-up ${isVisible ? 'visible' : ''}`} id="faq" aria-labelledby="faq-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="faq-heading" className="section-header">Frequently Asked Questions</h2>
        </header>
        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <article key={index} className="faq-item">
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
              >
                <span>{faq.question}</span>
                <svg
                  className={`faq-icon ${openIndex === index ? 'open' : ''}`}
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>
              <div
                className="faq-answer"
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                hidden={openIndex !== index}
              >
                <p>{faq.answer}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}