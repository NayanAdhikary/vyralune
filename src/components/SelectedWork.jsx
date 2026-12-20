import { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import fintechImage from '../assets/work-fintech.jpg';
import skincareImage from '../assets/work-skincare.jpg';
import healthcareImage from '../assets/work-healthcare.jpg';
import saasImage from '../assets/work-saas.jpg';
import lifestyleImage from '../assets/work-lifestyle.jpg';
import dtcImage from '../assets/work-dtc.jpg';

const workItems = [
  {
    id: 1,
    title: 'FinTech Platform Launch',
    category: 'Video Advertising',
    metric: '+38% App Install Conversion',
    context: 'FinTech, US/UK • 8 ad variations • 30 days • Meta/TikTok',
    image: fintechImage,
    video: `${import.meta.env.BASE_URL}videos/work-fintech.mp4`,
    type: 'ads',
  },
  {
    id: 2,
    title: 'Luxury Skincare Campaign',
    category: 'Product Demonstrations',
    metric: '4.1x Paid Social ROAS',
    context: 'Beauty, US/EU • 12 creator assets • 45 days • TikTok/Reels',
    image: skincareImage,
    video: `${import.meta.env.BASE_URL}videos/work-skincare.mp4`,
    type: 'products',
  },
  {
    id: 3,
    title: 'Healthcare App Testimonials',
    category: 'Client Testimonials',
    metric: '-29% Cost Per Qualified Lead',
    context: 'Healthcare, US • 6 patient stories • 21 days • Meta/YouTube',
    image: healthcareImage,
    video: `${import.meta.env.BASE_URL}videos/work-healthcare.mp4`,
    type: 'testimonials',
  },
  {
    id: 4,
    title: 'Enterprise SaaS Onboarding',
    category: 'Video Advertising',
    metric: '2.6x Demo Request Lift',
    context: 'B2B SaaS, Global • 10 script variations • 60 days • LinkedIn/Meta',
    image: saasImage,
    video: `${import.meta.env.BASE_URL}videos/work-saas.mp4`,
    type: 'ads',
  },
  {
    id: 5,
    title: 'Premium Lifestyle Series',
    category: 'Social Content Strategy',
    metric: '1.8M Organic Views',
    context: 'Lifestyle, US/APAC • 30 UGC clips • 90 days • TikTok/Reels/Shorts',
    image: lifestyleImage,
    video: `${import.meta.env.BASE_URL}videos/work-lifestyle.mp4`,
    type: 'ads',
  },
  {
    id: 6,
    title: 'DTC Holiday Campaign',
    category: 'Video Advertising',
    metric: '$420K Attributed Revenue',
    context: 'DTC Apparel, US • 15 holiday creatives • 45 days • Meta/TikTok',
    image: dtcImage,
    video: `${import.meta.env.BASE_URL}videos/work-dtc.mp4`,
    type: 'ads',
  },
  {
    id: 7,
    title: 'UGC Demo — Tasting Table',
    category: 'Food & Bev UGC',
    metric: '2.3M Organic Views',
    context: 'Food & Beverage • Creator handheld • Real kitchen setting',
    image: healthcareImage,
    video: `${import.meta.env.BASE_URL}${encodeURI('videos/Tasting Table.mp4')}`,
    type: 'products',
  },
  {
    id: 8,
    title: 'UGC Demo — Elle Early',
    category: 'Beauty UGC',
    metric: '4.1x Paid Social ROAS',
    context: 'Skincare • Phone-shot aesthetic • Burned-in captions',
    image: saasImage,
    video: `${import.meta.env.BASE_URL}${encodeURI('videos/Elle Early.mp4')}`,
    type: 'products',
  },
  {
    id: 9,
    title: 'UGC Demo — Bullet Blues',
    category: 'Apparel UGC',
    metric: '180K Link Clicks',
    context: 'Fashion • Authentic fit demo • Outdoor/studio mix',
    image: fintechImage,
    video: `${import.meta.env.BASE_URL}${encodeURI('videos/Bullet Blues.mp4')}`,
    type: 'products',
  },
];

const tabs = [
  { id: 'all', label: 'All Work' },
  { id: 'ads', label: 'UGC Ads' },
  { id: 'products', label: 'Product Demos' },
  { id: 'testimonials', label: 'Testimonials' },
];

function WorkCard({ item, onOpenModal }) {
  const videoRef = useRef(null);

  const handlePlay = () => {
    const video = videoRef.current;
    if (video) {
      video.play().catch(() => {});
    }
  };

  const handlePause = () => {
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  const handleClick = (e) => {
    e.preventDefault();
    onOpenModal(item);
  };

  return (
    <article
      className="work-card"
      onMouseEnter={handlePlay}
      onMouseLeave={handlePause}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onOpenModal(item); } }}
      aria-label={`View ${item.title} case study`}
    >
      <div className="work-image-wrapper">
        <video
          ref={videoRef}
          src={item.video}
          poster={item.image}
          className="work-image"
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${item.title} campaign reel`}
        />
        <span className="work-video-badge" aria-hidden="true">REEL</span>
        <span className="work-type-badge" aria-hidden="true">{item.category}</span>
      </div>
      <div className="work-info">
        <h3 className="work-title">{item.title}</h3>
        <span className="work-metric">{item.metric}</span>
        <p className="work-context">{item.context}</p>
      </div>
    </article>
  );
}

function VideoModal({ item, onClose, isOpen }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const video = videoRef.current;
    if (video) {
      video.muted = false;
      video.volume = 1;
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
    }
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, item]);

  if (!isOpen || !item) return null;

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div
      className="video-modal-overlay"
      onClick={handleBackdropClick}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="video-modal">
        <button className="modal-close" onClick={onClose} aria-label="Close video">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <div className="modal-video-wrapper">
          <video
            ref={videoRef}
            src={item.video}
            poster={item.image}
            className="modal-video"
            controls
            autoPlay
            playsInline
          />
        </div>
        <div className="modal-info">
          <h3 id="modal-title" className="modal-title">{item.title}</h3>
          <span className="modal-category">{item.category}</span>
          <span className="modal-metric">{item.metric}</span>
          <p className="modal-context">{item.context}</p>
          <a href="#contact" className="btn-primary modal-cta" onClick={onClose}>
            Discuss Similar Project
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function SelectedWork() {
  const [ref, isVisible] = useScrollAnimation();
  const [activeTab, setActiveTab] = useState('all');
  const [modalItem, setModalItem] = useState(null);

  const filteredItems = activeTab === 'all'
    ? workItems
    : workItems.filter(item => item.type === activeTab);

  const openModal = (item) => setModalItem(item);
  const closeModal = () => setModalItem(null);

  return (
    <section ref={ref} className={`selected-work animate-fade-up ${isVisible ? 'visible' : ''}`} id="work" aria-labelledby="work-heading">
      <div className="container">
        <header className="section-header-wrapper">
          <h2 id="work-heading" className="section-header">Selected Work</h2>
          <div className="work-tabs" role="tablist" aria-label="Filter work by type">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={`tabpanel-${tab.id}`}
                className={`work-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </header>
        <div className="work-grid" role="tabpanel" id={`tabpanel-${activeTab}`} aria-label={`${activeTab} work`}>
          {filteredItems.map((item) => (
            <WorkCard key={item.id} item={item} onOpenModal={openModal} />
          ))}
        </div>
        {filteredItems.length === 0 && (
          <p className="no-work-message">No projects in this category yet.</p>
        )}
        <VideoModal item={modalItem} isOpen={!!modalItem} onClose={closeModal} />
      </div>
    </section>
  );
}