import React from 'react';

export default function Footer() {
  return (
    <footer className="bugatti-footer">
      <div className="footer-logo">ALPHA</div>
      
      <div className="footer-links">
        <a href="#home" onClick={(e) => { e.preventDefault(); if (window.lenis) window.lenis.scrollTo('#home'); else document.getElementById('home').scrollIntoView({ behavior: 'smooth' }); }}>HOME</a>
        <a href="#about" onClick={(e) => { e.preventDefault(); if (window.lenis) window.lenis.scrollTo('#about'); else document.getElementById('about').scrollIntoView({ behavior: 'smooth' }); }}>ABOUT US</a>
        <a href="#specifications" onClick={(e) => { e.preventDefault(); if (window.lenis) window.lenis.scrollTo('#specifications'); else document.getElementById('specifications').scrollIntoView({ behavior: 'smooth' }); }}>MODELS</a>
        <a href="#contact" onClick={(e) => { e.preventDefault(); if (window.lenis) window.lenis.scrollTo('#contact'); else document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); }}>CONTACT</a>
      </div>

      <div className="footer-links" style={{ marginBottom: '40px', gap: '30px' }}>
        <a href="#legal-terms" onClick={() => sessionStorage.setItem('returnScrollPos', window.scrollY)} style={{ fontSize: '10px', color: '#777' }}>TERMS & CONDITIONS</a>
        <a href="#legal-privacy" onClick={() => sessionStorage.setItem('returnScrollPos', window.scrollY)} style={{ fontSize: '10px', color: '#777' }}>PRIVACY POLICY</a>
        <a href="#legal-legal" onClick={() => sessionStorage.setItem('returnScrollPos', window.scrollY)} style={{ fontSize: '10px', color: '#777' }}>LEGAL NOTICE</a>
        <a href="#legal-disclaimer" onClick={() => sessionStorage.setItem('returnScrollPos', window.scrollY)} style={{ fontSize: '10px', color: '#777' }}>DISCLAIMER</a>
      </div>

      <div className="footer-legal">
        <p style={{ color: '#444', fontSize: '10px', letterSpacing: '2px', marginBottom: '8px' }}>
          &copy; {new Date().getFullYear()} ALPHA AUTOMOBILES S.A.S. ALL RIGHTS RESERVED.
        </p>
        <p style={{ color: '#666', fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase' }}>
          Designed By <a href="https://truetwist.in/" target="_blank" rel="noopener noreferrer" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'} onMouseLeave={(e) => e.target.style.color = '#666'}>Truetwist</a>
          &nbsp;&bull;&nbsp;
          Marketing By <a href="https://369network.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#666', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'} onMouseLeave={(e) => e.target.style.color = '#666'}>369 Network</a>
        </p>
      </div>
    </footer>
  );
}
