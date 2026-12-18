import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    quote: "Vyralune delivered 50+ UGC assets in our first month. The quality and speed completely changed our paid social performance — we saw a 3.2x ROAS improvement within 60 days.",
    name: "Sarah Chen",
    role: "Head of Growth",
    brand: "DTC Skincare Brand (US/UK)",
    avatar: null,
  },
  {
    quote: "Finally a UGC agency that understands platform-native creative. Their team casts creators who actually use our product, and it shows in the engagement rates. 4.1x ROAS on TikTok.",
    name: "Marcus Johnson",
    role: "Founder & CEO",
    brand: "Health & Wellness App",
    avatar: null,
  },
  {
    quote: "The global creator network is real — we launched simultaneous campaigns in US, UK, Germany, and UAE with localized scripts and native creators. Turnaround was 7 days end-to-end.",
    name: "Priya Sharma",
    role: "VP Marketing",
    brand: "SaaS Platform (Series B)",
    avatar: null,
  },
];

const clientLogos = [
  { name: 'FinTech Leader', industry: 'Financial Services' },
  { name: 'Beauty Unicorn', industry: 'Cosmetics' },
  { name: 'HealthTech Scale-up', industry: 'Healthcare' },
  { name: 'SaaS Platform', industry: 'B2B Software' },
  { name: 'DTC Fashion', industry: 'Apparel' },
  { name: 'Food & Bev Brand', industry: 'Consumer Goods' },
];

export default function Testimonials() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} className={`testimonials animate-fade-up ${isVisible ? 'visible' : ''}`} id="testimonials" aria-labelledby="testimonials-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="testimonials-heading" className="section-header">Client Results</h2>
        </header>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <article key={index} className="testimonial-card">
              <blockquote className="testimonial-quote">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <footer className="testimonial-author">
                <div className="author-info">
                  <span className="author-name">{testimonial.name}</span>
                  <span className="author-role">{testimonial.role}</span>
                </div>
                <span className="author-brand">{testimonial.brand}</span>
              </footer>
            </article>
          ))}
        </div>
        <div className="client-logos" aria-label="Client logos">
          <h3 className="logos-heading">Trusted by brands across industries</h3>
          <div className="logos-grid">
            {clientLogos.map((client, index) => (
              <div key={index} className="logo-item">
                <span className="logo-name">{client.name}</span>
                <span className="logo-industry">{client.industry}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}