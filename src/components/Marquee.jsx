export default function Marquee() {
  const marqueeContent = (
    <span className="marquee-text" aria-hidden="true">
      UGC VIDEO ADVERTISING  •  PRODUCT DEMONSTRATIONS  •  CLIENT TESTIMONIALS  •  CONTENT STRATEGY &amp; SCRIPTING  •
    </span>
  );

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {marqueeContent}
        {marqueeContent}
      </div>
    </div>
  );
}