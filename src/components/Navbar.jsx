import { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#work', label: 'Work' },
    { href: '#services', label: 'Services' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner container">
        <a href="#" className="logo" aria-label="Vyralune Home">
          VYRALUNE
        </a>

        <input
          type="checkbox"
          id="menu-toggle"
          className="menu-toggle"
          checked={mobileMenuOpen}
          onChange={(e) => setMobileMenuOpen(e.target.checked)}
          aria-label="Toggle navigation menu"
        />
        <label htmlFor="menu-toggle" className="hamburger" aria-hidden="true">
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </label>

        <nav className="nav-links" role="navigation" aria-label="Main navigation">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link" onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="https://calendly.com" target="_blank" rel="noopener noreferrer" className="btn-primary nav-cta" onClick={() => setMobileMenuOpen(false)}>
                Book a Strategy Call
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}