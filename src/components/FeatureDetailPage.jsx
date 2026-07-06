import React, { useEffect } from 'react';

const featureDetails = {
  '1': {
    num: '01',
    title: 'CUSTOM BILLET W16',
    subtitle: 'EXTREME ENGINE MODIFICATION',
    img: '/img/hero_engine.png',
    desc: 'We ditched the heavy factory cast block for a custom 5-axis CNC machined billet aluminum masterpiece. Stuffed with fully forged titanium connecting rods and custom oversized pistons, this engine is built to handle 2,500+ horsepower. It is a completely bulletproof foundation designed for high-boost drag racing and track dominance.',
    stats: [
      { label: 'Engine Block', val: 'Billet Aluminum' },
      { label: 'Internals', val: 'Forged Titanium' },
      { label: 'Max Output', val: '2,500+ HP' },
      { label: 'Max RPM', val: '10,500 RPM' }
    ]
  },
  '2': {
    num: '02',
    title: 'MOTEC ECU TELEMETRY',
    subtitle: 'TOTAL ENGINE MANAGEMENT',
    img: '/img/hero_cruise.png',
    desc: 'The restrictive factory electronics have been completely stripped. In its place is a standalone Motec M150 engine management system. It provides total control over fueling, ignition timing, and boost curves. Combined with real-time racing telemetry displayed directly on the custom carbon dash, you know exactly what the car is doing down to the millisecond.',
    stats: [
      { label: 'ECU System', val: 'Motec M150' },
      { label: 'Fuel Mapping', val: 'E85 Flex-Fuel' },
      { label: 'Telemetry', val: 'Real-Time Logging' },
      { label: 'Traction Control', val: 'Slip-Based Custom' }
    ]
  },
  '3': {
    num: '03',
    title: 'RACE-SPEC BIG BRAKE KIT',
    subtitle: 'FADE-FREE DECELERATION',
    img: '/img/hero_brakes.png',
    desc: 'When you are pushing past 400 km/h, factory brakes just do not cut it. We upgraded to a massive 420mm slotted carbon-ceramic big brake kit. Clamped by custom 8-piston billet aluminum calipers and paired with high-temperature racing fluid, this setup provides immense stopping power with absolutely zero brake fade under extreme track conditions.',
    stats: [
      { label: 'Rotor Size', val: '420 mm Slotted' },
      { label: 'Calipers', val: '8-Piston Billet' },
      { label: 'Material', val: 'Carbon-Ceramic' },
      { label: 'Brake Fluid', val: 'Castrol SRF Racing' }
    ]
  },
  '4': {
    num: '04',
    title: 'TWIN 94MM TURBOS',
    subtitle: 'MASSIVE FORCED INDUCTION',
    img: '/img/suspension.png',
    desc: 'The factory quad-turbo setup was removed to make way for two massive 94mm precision turbochargers. Plumbed with custom titanium piping and dual blow-off valves, these massive snails deliver a violent, aggressive spool. The boost comes on like a sledgehammer, turning the Alpha into a true quarter-mile dominator.',
    stats: [
      { label: 'Turbo Size', val: 'Twin 94mm' },
      { label: 'Piping', val: 'Custom Titanium' },
      { label: 'Boost Pressure', val: 'Up to 45 PSI' },
      { label: 'Wastegates', val: 'Dual 60mm External' }
    ]
  },
  '5': {
    num: '05',
    title: 'GT3 CARBON WING AERO',
    subtitle: 'EXTREME DOWNFORCE PACKAGE',
    img: '/img/comfort.png',
    desc: 'We completely overhauled the aerodynamics by chassis-mounting a massive dual-element dry carbon GT3 wing. Paired with a custom track-focused front splitter, dive planes, and a massive rear diffuser, the car is literally sucked to the ground. It generates over 1,200kg of downforce, allowing for terrifying cornering speeds.',
    stats: [
      { label: 'Wing Type', val: 'Dual Element GT3' },
      { label: 'Mounting', val: 'Chassis Direct' },
      { label: 'Downforce', val: '1,200 KG @ 250KM/H' },
      { label: 'Material', val: 'Dry Carbon Fiber' }
    ]
  }
};

export default function FeatureDetailPage({ featureId, setRoute }) {
  useEffect(() => {
    const el = document.querySelector('.feature-detail-page');
    if (el) el.scrollTop = 0;
  }, [featureId]);

  const detail = featureDetails[featureId] || featureDetails['1'];

  const handleBack = () => {
    window.location.hash = '#configurator';
  };

  return (
    <div className="feature-detail-page" data-lenis-prevent>
      <div className="detail-bg-pattern"></div>
      
      <div className="detail-header-bar">
        <button className="btn-detail-back" onClick={handleBack}>
          <span className="back-arrow">←</span> BACK TO CHASSIS
        </button>
        <span className="header-brand">ALPHA SPECIFICATIONS</span>
      </div>

      <div className="detail-content-wrapper">
        <div className="detail-visual-column">
          <div className="detail-image-card">
            <div className="visual-glow"></div>
            <img src={detail.img} alt={detail.title} className="detail-main-img" />
          </div>
        </div>

        <div className="detail-info-column">
          <div className="detail-tag-row">
            <span className="detail-number">{detail.num}</span>
            <span className="detail-category">{detail.subtitle}</span>
          </div>

          <h1 className="detail-main-title">{detail.title}</h1>
          <div className="detail-separator"></div>

          <p className="detail-description">{detail.desc}</p>

          <div className="detail-stats-grid">
            {detail.stats.map((stat, index) => (
              <div key={index} className="detail-stat-card">
                <span className="detail-stat-val">{stat.val}</span>
                <span className="detail-stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
