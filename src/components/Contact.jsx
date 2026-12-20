import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Contact() {
  const [ref, isVisible] = useScrollAnimation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const company = formData.get('company');
    const website = formData.get('website');
    const budget = formData.get('budget');
    const goal = formData.get('goal');
    const timeline = formData.get('timeline');
    const message = formData.get('message');

    const subject = `New UGC Inquiry from ${name} (${company}) - Vyralune`;
    const body = `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nWebsite/IG: ${website}\nBudget: ${budget}\nGoal: ${goal}\nTimeline: ${timeline}\n\nMessage:\n${message}`;
    const mailtoLink = `mailto:admin.vyralune@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
  };

  return (
    <section ref={ref} className={`contact animate-fade-up ${isVisible ? 'visible' : ''}`} id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <header className="section-header-wrapper" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 id="contact-heading" className="contact-headline">Book a Free UGC Strategy Call</h2>
          <p className="contact-subheadline">Or start your UGC campaign — we'll reply within 24 hours.</p>
        </header>
        <div className="contact-layout">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Full Name"
                  required
                  autoComplete="name"
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Business Email"
                  required
                  autoComplete="email"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <input
                  type="text"
                  name="company"
                  id="company"
                  placeholder="Brand / Company Name"
                  required
                  autoComplete="organization"
                />
              </div>
              <div className="form-group">
                <input
                  type="url"
                  name="website"
                  id="website"
                  placeholder="Website / Instagram / Product Link"
                  autoComplete="url"
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <select name="budget" id="budget" required>
                  <option value="" disabled selected>Monthly UGC Budget</option>
                  <option value="under-1k">Under $1,000</option>
                  <option value="1k-5k">$1,000 – $5,000</option>
                  <option value="5k-15k">$5,000 – $15,000</option>
                  <option value="15k-plus">$15,000+</option>
                </select>
              </div>
              <div className="form-group">
                <select name="goal" id="goal" required>
                  <option value="" disabled selected>Primary Goal</option>
                  <option value="paid-ads">Paid Ads (TikTok/Meta/Shorts)</option>
                  <option value="organic-growth">Organic Growth</option>
                  <option value="testimonials">Client Testimonials</option>
                  <option value="product-launch">Product Launch</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <select name="timeline" id="timeline" required>
                <option value="" disabled selected>Timeline / Deadline</option>
                <option value="asap">ASAP</option>
                <option value="2-weeks">Within 2 Weeks</option>
                <option value="1-month">Within 1 Month</option>
                <option value="flexible">Flexible</option>
              </select>
            </div>
            <div className="form-group">
              <textarea
                name="message"
                id="message"
                placeholder="Project Details & Objectives"
                rows="4"
                required
              ></textarea>
            </div>
            <button type="submit" className="btn-primary contact-submit">
              Send Inquiry — Get Reply in 24h
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <p className="form-privacy">By submitting, you agree to our Privacy Policy. No spam — NDA available on request.</p>
          </form>
          <div className="contact-alternatives">
            <h3 className="alternatives-heading">Prefer a faster way?</h3>
            <div className="alternatives-links">
              <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className="alternative-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                <span>Book on Calendly</span>
              </a>
              <a href="https://wa.me/15551234567" target="_blank" rel="noopener noreferrer" className="alternative-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                <span>WhatsApp Us</span>
              </a>
              <a href="mailto:admin.vyralune@gmail.com" className="alternative-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                <span>Email Directly</span>
              </a>
            </div>
            <p className="alternatives-note">Reply within 24 hours • NDA available • No spam</p>
          </div>
        </div>
      </div>
    </section>
  );
}