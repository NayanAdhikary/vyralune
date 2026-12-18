import { useScrollAnimation } from '../hooks/useScrollAnimation';

const regions = [
  { name: 'North America', countries: 'US, Canada, Mexico', timezone: 'PST – EST', creators: '500+' },
  { name: 'Europe', countries: 'UK, Germany, France, Netherlands, Nordics', timezone: 'GMT – CET', creators: '400+' },
  { name: 'Middle East & Africa', countries: 'UAE, KSA, South Africa, Egypt', timezone: 'GST – SAST', creators: '150+' },
  { name: 'Asia Pacific', countries: 'Australia, Singapore, Japan, Korea, India', timezone: 'AEST – JST', creators: '300+' },
  { name: 'Latin America', countries: 'Brazil, Mexico, Argentina, Colombia', timezone: 'BRT – ART', creators: '200+' },
];

const languages = [
  'English (US/UK/AU)',
  'Spanish (ES/MX/LATAM)',
  'French (FR/CA)',
  'German',
  'Arabic',
  'Japanese',
  'Korean',
  'Portuguese (BR/PT)',
  'Italian',
  'Dutch',
  'Mandarin',
  'Hindi',
];

const capabilities = [
  {
    title: 'Localized Creative',
    description: 'Native creators, culturally adapted scripts, local trends & hooks per market.',
  },
  {
    title: 'Multi-Region Production',
    description: 'Simultaneous shoots across 5+ regions managed from a single brief.',
  },
  {
    title: 'Platform Compliance',
    description: 'Spark Ads, Branded Content tags, ad library transparency — handled globally.',
  },
  {
    title: '24/7 Project Management',
    description: 'Dedicated producers in US, UK, and APAC time zones for seamless communication.',
  },
];

export default function GlobalCapability() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section ref={ref} className={`global-capability animate-fade-up ${isVisible ? 'visible' : ''}`} id="global" aria-labelledby="global-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="global-heading" className="section-header">Global Capability</h2>
          <p className="section-subheadline">Worldwide creator network, localized production, and 24/7 project management.</p>
        </header>
        <div className="global-grid">
          <div className="global-regions">
            <h3 className="global-subheading">Creator Network by Region</h3>
            <div className="regions-list">
              {regions.map((region, index) => (
                <article key={index} className="region-card">
                  <div className="region-header">
                    <span className="region-name">{region.name}</span>
                    <span className="region-creators">{region.creators} creators</span>
                  </div>
                  <p className="region-countries">{region.countries}</p>
                  <p className="region-timezone">Time zones: {region.timezone}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="global-details">
            <div className="languages-block">
              <h3 className="global-subheading">Languages & Captions Supported</h3>
              <ul className="languages-grid">
                {languages.map((lang, index) => (
                  <li key={index}>{lang}</li>
                ))}
              </ul>
            </div>
            <div className="capabilities-block">
              <h3 className="global-subheading">Global Production Capabilities</h3>
              <div className="capabilities-list">
                {capabilities.map((cap, index) => (
                  <article key={index} className="capability-item">
                    <h4 className="capability-title">{cap.title}</h4>
                    <p className="capability-description">{cap.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}