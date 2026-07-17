import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

export default function NavOverlay({ navOpen, setNavOpen }) {
  useGSAP(() => {
    if (navOpen) {
      gsap.fromTo('.overlay-link',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power2.out', delay: 0.3 }
      );
    }
  }, [navOpen]);

  const handleLinkHover = (e) => {
    const bgUrl = e.currentTarget.getAttribute('data-bg');
    const navBg = document.getElementById('nav-bg-preview');
    if (navBg) {
      navBg.style.backgroundImage = `url(${bgUrl})`;
      navBg.style.opacity = 0.5;
    }
  };

  const handleLinkLeave = () => {
    const navBg = document.getElementById('nav-bg-preview');
    if (navBg) {
      navBg.style.opacity = 0;
    }
  };

  const handleLinkClick = (e, targetId) => {
    e.preventDefault();
    setNavOpen(false);
    
    // Smooth scroll using native scrollIntoView after menu closes
    setTimeout(() => {
      if (window.lenis) {
        window.lenis.scrollTo(`#${targetId}`);
      } else {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }, 400);
  };

  return (
    <div className={`nav-overlay ${navOpen ? 'active' : ''}`} id="nav-overlay">
      <div className="nav-bg-preview" id="nav-bg-preview"></div>
      <div className="nav-grid-overlay">
        <div className="nav-grid-line"></div>
        <div className="nav-grid-line"></div>
        <div className="nav-grid-line"></div>
      </div>

      {/* Premium Close Button */}
      <div className="close-menu-btn" onClick={() => setNavOpen(false)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </div>

      <div className="nav-overlay-content">
        <div className="nav-left-column">
          <nav className="overlay-nav">
            <a href="#home" className="overlay-link" data-bg="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1000" onMouseEnter={handleLinkHover} onMouseLeave={handleLinkLeave} onClick={(e) => handleLinkClick(e, 'home')}>
              <span className="link-num">01</span>
              <span className="link-text">HOME</span>
            </a>
            <a href="#about" className="overlay-link" data-bg="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1000" onMouseEnter={handleLinkHover} onMouseLeave={handleLinkLeave} onClick={(e) => handleLinkClick(e, 'about')}>
              <span className="link-num">02</span>
              <span className="link-text">STATEMENT</span>
            </a>
            <a href="#journey" className="overlay-link" data-bg="https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1000" onMouseEnter={handleLinkHover} onMouseLeave={handleLinkLeave} onClick={(e) => handleLinkClick(e, 'journey')}>
              <span className="link-num">03</span>
              <span className="link-text">JOURNEY</span>
            </a>
            <a href="#real-car" className="overlay-link" data-bg="https://images.unsplash.com/photo-1614138127042-411db10367f0?q=80&w=1000" onMouseEnter={handleLinkHover} onMouseLeave={handleLinkLeave} onClick={(e) => handleLinkClick(e, 'real-car')}>
              <span className="link-num">04</span>
              <span className="link-text">PERFORMANCE LAB</span>
            </a>
            <a href="#parts" className="overlay-link" data-bg="https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?q=80&w=1000" onMouseEnter={handleLinkHover} onMouseLeave={handleLinkLeave} onClick={(e) => handleLinkClick(e, 'parts')}>
              <span className="link-num">05</span>
              <span className="link-text">PARTS</span>
            </a>
            <a href="#specifications" className="overlay-link" data-bg="https://images.unsplash.com/photo-1534005856114-1da782e37e96?q=80&w=1000" onMouseEnter={handleLinkHover} onMouseLeave={handleLinkLeave} onClick={(e) => handleLinkClick(e, 'specifications')}>
              <span className="link-num">06</span>
              <span className="link-text">SPECIFICATIONS</span>
            </a>
            <a href="#journal" className="overlay-link" data-bg="https://images.unsplash.com/photo-1582236592238-d6b38c208477?q=80&w=1000" onMouseEnter={handleLinkHover} onMouseLeave={handleLinkLeave} onClick={(e) => handleLinkClick(e, 'journal')}>
              <span className="link-num">07</span>
              <span className="link-text">JOURNAL</span>
            </a>
            <a href="#contact" className="overlay-link" data-bg="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1000" onMouseEnter={handleLinkHover} onMouseLeave={handleLinkLeave} onClick={(e) => handleLinkClick(e, 'contact')}>
              <span className="link-num">08</span>
              <span className="link-text">CONTACT</span>
            </a>
            <div className="overlay-mobile-configurator">
              <a href="#real-car" className="nav-btn-header" onClick={(e) => handleLinkClick(e, 'real-car')}>CONFIGURATOR</a>
            </div>
          </nav>
        </div>

        <div className="nav-right-column">
          <div className="nav-brand-info">
            <span className="brand-tag">ALPHA EXPERIENCE</span>
            <h3 className="brand-title">THE ART OF PERFORMANCE</h3>
            <p className="brand-desc">A showcase of engineering mastery and design excellence. Shaping the future of luxury sports cars through digital cinematic storytelling.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
