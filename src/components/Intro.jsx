import React from 'react';
import './Intro.css';

export default function Intro() {
  return (
    <section className="intro-section" id="garage">
      <div className="intro-grid-bg"></div>
      
      {/* Decorative Tech Corners */}
      <div className="tech-corner top-left"></div>
      <div className="tech-corner top-right"></div>
      <div className="tech-corner bottom-left"></div>
      <div className="tech-corner bottom-right"></div>

      {/* Floating Tech Data */}
      <div className="tech-data left-data">
        <span>SYS.01 // ONLINE</span>
        <span>PWR.OUTPUT // MAX</span>
      </div>
      
      <div className="tech-data right-data">
        <span>LOC // ALPHA SECTOR</span>
        <span>AERO // ACTIVE</span>
      </div>

      <div className="intro-header" style={{ marginTop: '10vh' }}>
        <p className="intro-subtitle">Modified Beyond Expectations</p>
        <h1 className="intro-title">The <span>Alpha Garage</span></h1>
      </div>

      <div className="intro-footer" style={{ marginBottom: '10vh' }}>
        <span className="intro-scroll-label">Scroll to Deploy</span>
        <div className="intro-arrow"></div>
      </div>
    </section>
  );
}
