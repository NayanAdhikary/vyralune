import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Hero() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} className={`hero animate-fade-up ${isVisible ? 'visible' : ''}`} id="home" aria-labelledby="hero-heading">
      <div className="container">
        <h1 id="hero-heading" className="hero-headline">
          Strategic UGC for Modern Brands.
        </h1>
        <p className="hero-subheadline">
          Short-form UGC ads, product demos &amp; testimonials for DTC, SaaS &amp; healthcare brands — scripted, shot, and delivered worldwide in 5–7 days.
        </p>
        <div className="hero-trust-bar" aria-label="Trust indicators">
          <span>50+ UGC Assets Delivered</span>
          <span className="trust-separator" aria-hidden="true">•</span>
          <span>7-Day Turnaround</span>
          <span className="trust-separator" aria-hidden="true">•</span>
          <span>Global Creator Network</span>
          <span className="trust-separator" aria-hidden="true">•</span>
          <span>US / UK / EU / GCC / APAC</span>
        </div>
        <div className="hero-cta-group">
          <a href="#contact" className="btn-primary hero-cta">
            Book a Strategy Call
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#work" className="btn-outline hero-cta">
            View Portfolio
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}