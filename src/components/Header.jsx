import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Header({ navOpen, setNavOpen }) {
  const [scrolled, setScrolled] = useState(false);

  const toggleNav = () => {
    setNavOpen(!navOpen);
  };

  const handleLogoClick = () => {
    window.scrollTo(0, 0);
    setTimeout(() => window.location.reload(), 10);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useGSAP(() => {
    const lines = document.querySelectorAll('.menu-icon .line');
    if (navOpen) {
      gsap.to(lines[0], { y: 8, rotation: 45, duration: 0.3 });
      gsap.to(lines[1], { opacity: 0, duration: 0.3 });
      gsap.to(lines[2], { y: -8, rotation: -45, duration: 0.3 });
    } else {
      gsap.to(lines[0], { y: 0, rotation: 0, duration: 0.3 });
      gsap.to(lines[1], { opacity: 1, duration: 0.3 });
      gsap.to(lines[2], { y: 0, rotation: 0, duration: 0.3 });
    }
  }, [navOpen]);

  return (
    <header className={`bugatti-header ${scrolled ? 'scrolled' : ''} ${navOpen ? 'menu-active' : ''}`}>
      <div className="menu-icon" onClick={toggleNav}>
        <div className="line"></div>
        <div className="line"></div>
        <div className="line"></div>
      </div>
      <div className="logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
        <h1>ALPHA</h1>
      </div>
      <div className="nav-right">
        <a href="#parts" className="nav-btn-header">CONFIGURATOR</a>
      </div>
    </header>
  );
}
