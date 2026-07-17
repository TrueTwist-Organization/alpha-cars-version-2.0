import React, { useState, useEffect } from 'react';

export default function CarShowcase() {
  const [customColor, setCustomColor] = useState('#B2CDF5');
  const [showSpoiler, setShowSpoiler] = useState(true);
  const [currentScreen, setCurrentScreen] = useState(1);
  const [selectedWheel, setSelectedWheel] = useState('carbon');
  const [selectedCaliperColor, setSelectedCaliperColor] = useState('#ff073a');
  const [selectedInterior, setSelectedInterior] = useState('black');
  const [cruiseEnabled, setCruiseEnabled] = useState(false);
  const [cruiseSpeed, setCruiseSpeed] = useState(120);
  const [selectedSteering, setSelectedSteering] = useState('sport');
  const [speedUnit, setSpeedUnit] = useState('kmh');

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 992);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 992);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const hexToHSL = (hexStr) => {
    const cleanHex = hexStr.replace('#', '');
    const r = parseInt(cleanHex.substring(0, 2), 16) / 255;
    const g = parseInt(cleanHex.substring(2, 4), 16) / 255;
    const b = parseInt(cleanHex.substring(4, 6), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h /= 6;
    }
    return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
  };

  const targetHsl = hexToHSL(customColor);
  const hueRotation = targetHsl.h - 210;

  let colorFilter = '';
  if (isMobile) {
    const saturateVal = (targetHsl.s / 100) * 4.0;
    let brightnessVal = targetHsl.l <= 50 ? 0.55 + (targetHsl.l / 50) * 0.15 : 0.70 + ((targetHsl.l - 50) / 50) * 0.60;
    const contrastVal = brightnessVal < 1.0 ? 0.5 / (brightnessVal - 0.5) : 1.0;
    colorFilter = `hue-rotate(${hueRotation}deg) saturate(${saturateVal}) brightness(${brightnessVal}) contrast(${contrastVal})`;
  } else {
    const saturateVal = Math.max(0.4, Math.min(2.5, (targetHsl.s / 85) * 1.2));
    colorFilter = `hue-rotate(${hueRotation}deg) saturate(${saturateVal})`;
  }

  const TOTAL_SCREENS = 4;
  const handlePrev = () => setCurrentScreen(p => p === 1 ? TOTAL_SCREENS : p - 1);
  const handleNext = () => setCurrentScreen(p => p === TOTAL_SCREENS ? 1 : p + 1);

  const screenLabels = ['1. PAINT', '2. WHEELS', '3. INTERIOR', '4. DRIVE'];

  const panelStyle = {
    width: isMobile ? '100%' : '320px', 
    flexShrink: 0, 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '24px',
    background: 'rgba(255, 255, 255, 0.75)', 
    backdropFilter: 'blur(30px)', 
    padding: '30px',
    borderRadius: '24px', 
    border: '1px solid rgba(255,255,255,1)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.05), inset 0 1px 0 rgba(255,255,255,0.8)',
    height: 'fit-content', 
    maxHeight: isMobile ? 'none' : '90vh', 
    overflowY: isMobile ? 'visible' : 'auto',
    boxSizing: 'border-box'
  };

  const specRow = (label, value, color = '#111') => (
    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#666', fontFamily: 'var(--number-font, monospace)' }}>
      <span>{label}</span>
      <span style={{ fontWeight: 700, color }}>{value}</span>
    </div>
  );

  const topSpeedKmh = showSpoiler ? 420 : 400;
  const topSpeedMph = Math.round(topSpeedKmh * 0.621371);
  const displaySpeed = speedUnit === 'kmh' ? topSpeedKmh : topSpeedMph;
  const displayUnit = speedUnit === 'kmh' ? 'KM/H' : 'MPH';

  return (
    <section className="car-showcase-section" id="real-car" style={{
      background: '#fcfcfc', 
      minHeight: '100vh',
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'flex-start',
      position: 'relative', 
      overflowX: 'hidden', 
      padding: isMobile ? '60px 20px 40px' : '60px 40px 40px', 
      fontFamily: 'var(--body-font, sans-serif)',
      boxSizing: 'border-box',
      borderBottom: '4px solid red' // User asked for red lines under all sections
    }}>

      {/* Ambient glows for light theme */}
      <div style={{ position: 'absolute', top: '20%', left: '10%', width: '600px', height: '600px', background: `${customColor}08`, filter: 'blur(100px)', borderRadius: '50%', pointerEvents: 'none', zIndex: 1, transition: 'background 0.5s ease' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '500px', height: '500px', background: 'rgba(255, 7, 58, 0.03)', filter: 'blur(100px)', borderRadius: '50%', pointerEvents: 'none', zIndex: 1 }} />

      {/* Top Header container */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', marginBottom: isMobile ? '30px' : '40px', width: '100%', boxSizing: 'border-box', zIndex: 10, position: 'relative' }}>
         <div className="section-label" style={{ 
           padding: '6px 20px', border: '1px solid rgba(0,0,0,0.05)', borderRadius: '30px', 
           background: '#fff', boxShadow: '0 4px 12px rgba(0,0,0,0.05)', fontSize: '11px', 
           letterSpacing: '4px', fontWeight: 700, color: '#333', textTransform: 'uppercase', fontFamily: 'var(--heading-font, sans-serif)' 
         }}>
           Autoverse Performance Lab
         </div>
      </div>


      {/* Main layout */}
      <div className="showcase-container" style={{ 
        display: 'flex', 
        flexDirection: isMobile ? 'column' : 'row', 
        alignItems: 'center', 
        justifyContent: 'center', 
        width: '100%', 
        maxWidth: '1400px', 
        gap: isMobile ? '30px' : '60px', 
        zIndex: 5, 
        position: 'relative',
        boxSizing: 'border-box'
      }}>

        {/* ─── LEFT PANEL (Car display) ─── */}
        <div style={{ flex: '1 1 auto', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', minHeight: isMobile ? '400px' : '600px', position: 'relative' }}>

          {/* SCREEN 1: Both cars stacked */}
          {currentScreen === 1 && (
            <div className="cars-display-stack" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '30px', width: '100%' }}>
              <div className="car-row-item" style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
                <div style={{ position: 'absolute', top: '0', left: isMobile ? '10px' : '20px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 10 }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: customColor, boxShadow: `0 0 12px ${customColor}` }}></span>
                  <span style={{ color: '#111', fontSize: '10px', fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--heading-font, sans-serif)' }}>ALPHA (CUSTOM)</span>
                </div>
                <div style={{ position: 'relative', width: '100%', maxWidth: '600px' }}>
                  <img src={showSpoiler ? '/bugatti_chiron.png' : '/bugatti_chiron_no_spoiler.png'} alt="Custom Bugatti Chiron"
                    style={{ display: 'block', width: '100%', height: 'auto', objectFit: 'contain', filter: colorFilter, mixBlendMode: 'multiply', transition: 'filter 0.4s ease' }} />
                  <div style={{ position: 'absolute', bottom: '4%', left: '15%', right: '15%', height: '12px', background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, transparent 80%)', filter: 'blur(4px)', zIndex: -1, pointerEvents: 'none' }} />
                </div>
              </div>
              <div className="car-row-item" style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
                <div style={{ position: 'absolute', top: '0', left: isMobile ? '10px' : '20px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 10 }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#999' }}></span>
                  <span style={{ color: '#666', fontSize: '10px', fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--heading-font, sans-serif)' }}>ALPHA (STOCK)</span>
                </div>
                <div style={{ position: 'relative', width: '100%', maxWidth: '600px' }}>
                  <img src="/bugatti_chiron_no_spoiler.png" alt="Stock Bugatti Chiron"
                    style={{ display: 'block', width: '100%', height: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }} />
                  <div style={{ position: 'absolute', bottom: '4%', left: '15%', right: '15%', height: '12px', background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.15) 0%, transparent 80%)', filter: 'blur(4px)', zIndex: -1, pointerEvents: 'none' }} />
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 2: Wheels zoomed */}
          {currentScreen === 2 && (
            <div className="car-row-item" style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', top: '-20px', left: isMobile ? '10px' : '20px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 10 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: selectedCaliperColor, boxShadow: `0 0 12px ${selectedCaliperColor}` }}></span>
                <span style={{ color: '#111', fontSize: '10px', fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--heading-font, sans-serif)' }}>WHEEL & BRAKE SPECIFICATION</span>
              </div>
              {(() => {
                const imgSize = isMobile ? 1000 : 1600;
                const wheelXinImg = Math.round(0.79 * imgSize);
                const wheelYinImg = Math.round(0.64 * imgSize);
                const contH = isMobile ? 300 : 400;
                const imgTop = Math.round(contH / 2 - wheelYinImg);
                const wheelDiam = Math.round(0.15 * imgSize);
                const satVal = Math.max(0.5, Math.min(2.2, (targetHsl.s / 85) * 1.2));
                const filterStr = `hue-rotate(${hueRotation}deg) saturate(${satVal})`;
                return (
                  <div style={{ position: 'relative', width: '100%', maxWidth: '600px', height: `${contH}px`, overflow: 'hidden', borderRadius: '24px', background: '#f0f0f0', border: '1px solid rgba(0,0,0,0.05)' }}>
                    <img src="/bugatti_chiron.png" alt="Rear Wheel Zoomed" style={{ position: 'absolute', width: `${imgSize}px`, height: `${imgSize}px`, left: `calc(50% - ${wheelXinImg}px)`, top: `${imgTop}px`, filter: filterStr, mixBlendMode: 'multiply', pointerEvents: 'none' }} />
                    <div style={{ position: 'absolute', left: '50%', top: '50%', width: `${wheelDiam}px`, height: `${wheelDiam}px`, transform: 'translate(-50%, -50%)', borderRadius: '50%', background: selectedWheel === 'red' ? 'rgba(255,7,58,0.55)' : selectedWheel === 'alloy' ? 'rgba(200,210,220,0.75)' : 'rgba(18,18,18,0.70)', mixBlendMode: 'color-burn', border: `3px solid ${selectedWheel === 'red' ? 'rgba(255,7,58,0.4)' : selectedWheel === 'alloy' ? 'rgba(180,190,200,0.5)' : 'rgba(30,30,30,0.5)'}`, pointerEvents: 'none', zIndex: 10, transition: 'all 0.35s ease' }} />
                    <div style={{ position: 'absolute', left: `calc(50% - ${isMobile ? 18 : 28}px)`, top: `calc(50% - ${isMobile ? 5 : 8}px)`, width: isMobile ? '9px' : '13px', height: isMobile ? '18px' : '26px', transform: 'translate(-50%,-50%) rotate(-22deg)', borderRadius: '3px', background: selectedCaliperColor, boxShadow: `0 0 20px ${selectedCaliperColor}`, border: '1px solid rgba(255,255,255,0.85)', opacity: 0.9, pointerEvents: 'none', zIndex: 11, transition: 'background 0.3s ease' }} />
                    <span style={{ position: 'absolute', bottom: '20px', left: '20px', fontSize: '10px', fontFamily: 'var(--number-font, monospace)', color: '#333', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', padding: '6px 12px', borderRadius: '6px', zIndex: 30, letterSpacing: '2px', textTransform: 'uppercase', border: '1px solid rgba(0,0,0,0.05)', fontWeight: 700 }}>REAR WHEEL · MACRO</span>
                  </div>
                );
              })()}
            </div>
          )}

          {/* SCREEN 3: Interior */}
          {currentScreen === 3 && (
            <div className="car-row-item" style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', top: '-20px', left: isMobile ? '10px' : '20px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 10 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff', boxShadow: '0 0 12px rgba(0,0,0,0.2)' }}></span>
                <span style={{ color: '#111', fontSize: '10px', fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--heading-font, sans-serif)' }}>BESPOKE COCKPIT & INTERIOR</span>
              </div>
              <div style={{ position: 'relative', width: '100%', maxWidth: '600px', height: isMobile ? '300px' : '400px', overflow: 'hidden', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                <img src="/img/interior.png" alt="Interior" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: selectedInterior === 'red' ? 'rgba(255,7,58,0.22)' : selectedInterior === 'carbon' ? 'rgba(100,110,120,0.35)' : 'rgba(0,0,0,0.2)', mixBlendMode: selectedInterior === 'black' ? 'color-burn' : 'color', pointerEvents: 'none', transition: 'background 0.3s ease' }} />
                <span style={{ position: 'absolute', bottom: '20px', left: '20px', fontSize: '10px', fontFamily: 'var(--number-font, monospace)', color: '#333', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', padding: '6px 12px', borderRadius: '6px', zIndex: 30, letterSpacing: '2px', border: '1px solid rgba(0,0,0,0.05)', fontWeight: 700 }}>{selectedInterior.toUpperCase()} THEME</span>
              </div>
            </div>
          )}

          {/* SCREEN 4: Steering & Speed */}
          {currentScreen === 4 && (
            <div className="car-row-item" style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
              <div style={{ position: 'absolute', top: '-20px', left: isMobile ? '10px' : '20px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 10 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff073a', boxShadow: '0 0 12px rgba(255,7,58,0.5)' }}></span>
                <span style={{ color: '#111', fontSize: '10px', fontWeight: 800, letterSpacing: '3px', textTransform: 'uppercase', fontFamily: 'var(--heading-font, sans-serif)' }}>STEERING & CRUISE CONTROL</span>
              </div>

              <div style={{ position: 'relative', width: '100%', maxWidth: '600px', height: isMobile ? '300px' : '400px', overflow: 'hidden', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                <img
                  src="/img/cruise.png"
                  alt="Steering & Cruise"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'filter 0.4s ease',
                    filter: selectedSteering === 'comfort' ? 'brightness(1.05) saturate(1.1)' : selectedSteering === 'track' ? 'brightness(0.85) saturate(1.4) contrast(1.1)' : 'brightness(0.95) saturate(1.15)'
                  }}
                />
                <div style={{
                  position: 'absolute', inset: 0, pointerEvents: 'none', transition: 'background 0.4s ease',
                  background: selectedSteering === 'comfort' ? 'rgba(74,222,128,0.12)' : selectedSteering === 'track' ? 'rgba(255,7,58,0.18)' : 'rgba(0,102,255,0.12)',
                  mixBlendMode: 'color'
                }} />
                
                <div style={{ position: 'absolute', top: '20px', right: '20px', background: cruiseEnabled ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.6)', backdropFilter: 'blur(12px)', borderRadius: '12px', padding: '12px 18px', border: '1px solid rgba(0,0,0,0.05)', transition: 'all 0.3s', zIndex: 30 }}>
                  <div style={{ fontSize: '9px', letterSpacing: '3px', color: cruiseEnabled ? '#0066ff' : '#666', fontFamily: 'var(--heading-font, sans-serif)', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 700 }}>CRUISE</div>
                  <div style={{ fontSize: '28px', fontWeight: 700, fontFamily: 'var(--number-font, monospace)', color: cruiseEnabled ? '#111' : '#888', lineHeight: 1 }}>
                    {cruiseEnabled ? cruiseSpeed : '---'}
                    <span style={{ fontSize: '11px', fontWeight: 400, marginLeft: '4px', color: cruiseEnabled ? '#666' : '#999' }}>km/h</span>
                  </div>
                </div>
                
                <div style={{ position: 'absolute', bottom: '20px', left: '20px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(12px)', borderRadius: '10px', padding: '8px 14px', border: '1px solid rgba(0,0,0,0.05)', zIndex: 30 }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: selectedSteering === 'comfort' ? '#4ade80' : selectedSteering === 'track' ? '#ff073a' : '#0066ff', boxShadow: `0 0 10px ${selectedSteering === 'comfort' ? '#4ade80' : selectedSteering === 'track' ? '#ff073a' : '#0066ff'}` }} />
                  <span style={{ fontSize: '10px', fontWeight: 700, fontFamily: 'var(--heading-font, sans-serif)', color: '#111', letterSpacing: '2px', textTransform: 'uppercase' }}>{selectedSteering} MODE</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* ─── RIGHT PANEL (Controls) ─── */}
        
        {/* SCREEN 1 PANEL */}
        {currentScreen === 1 && (
          <div className="configurator-controls" style={panelStyle}>
            <div style={{ width: '100%', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontFamily: 'var(--heading-font, sans-serif)', fontWeight: 700, color: '#111', margin: 0, letterSpacing: '4px', textTransform: 'uppercase' }}>Paint System</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
              <h4 style={{ fontSize: '10px', letterSpacing: '3px', color: '#666', fontWeight: 700, textTransform: 'uppercase', margin: 0 }}>BODY WORK PAINT</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div style={{ position: 'relative', width: '70px', height: '70px', borderRadius: '50%', background: 'conic-gradient(red, yellow, lime, cyan, blue, magenta, red)', padding: '3px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <input type="color" value={customColor} onChange={(e) => setCustomColor(e.target.value)} style={{ width: '100%', height: '100%', borderRadius: '50%', border: 'none', cursor: 'pointer', opacity: 0, position: 'absolute', top: 0, left: 0, zIndex: 10 }} />
                  <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: customColor, border: '4px solid #fff', transition: 'background 0.3s ease' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#111', fontFamily: 'var(--number-font, monospace)', background: 'rgba(0,0,0,0.03)', padding: '8px 16px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.05)', display: 'inline-block' }}>{customColor.toUpperCase()}</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '20px' }}>
              <h4 style={{ fontSize: '10px', letterSpacing: '3px', color: '#666', fontWeight: 700, textTransform: 'uppercase', margin: 0 }}>AERODYNAMIC PROFILE</h4>
              <button onClick={() => setShowSpoiler(!showSpoiler)} style={{ width: '100%', padding: '14px 20px', borderRadius: '12px', border: '1px solid rgba(0,0,0,0.05)', background: showSpoiler ? 'rgba(255, 7, 58, 0.1)' : 'rgba(0,0,0,0.03)', color: showSpoiler ? '#ff073a' : '#111', fontWeight: 700, fontSize: '11px', cursor: 'pointer', letterSpacing: '3px', textTransform: 'uppercase', transition: 'all 0.3s ease' }}
                onMouseEnter={e => e.currentTarget.style.background = showSpoiler ? 'rgba(255, 7, 58, 0.15)' : 'rgba(0,0,0,0.08)'}
                onMouseLeave={e => e.currentTarget.style.background = showSpoiler ? 'rgba(255, 7, 58, 0.1)' : 'rgba(0,0,0,0.03)'}
              >
                {showSpoiler ? 'REMOVE WING' : 'DEPLOY WING'}
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '20px' }}>
              <h4 style={{ fontSize: '10px', letterSpacing: '3px', color: '#666', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 4px 0' }}>SPECIFICATION</h4>
              {specRow('ENGINE:', '8.0L W16 QUAD-TURBO')}
              {specRow('OUTPUT:', showSpoiler ? '1500 HP' : '1400 HP')}
              {specRow('MAX SPEED:', showSpoiler ? '420 KM/H' : '400 KM/H', '#111')}
            </div>
          </div>
        )}

        {/* SCREEN 2 PANEL */}
        {currentScreen === 2 && (
          <div className="configurator-controls" style={panelStyle}>
            <div style={{ width: '100%', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontFamily: 'var(--heading-font, sans-serif)', fontWeight: 700, color: '#111', margin: 0, letterSpacing: '4px', textTransform: 'uppercase' }}>Wheel Setup</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
              <h4 style={{ fontSize: '10px', letterSpacing: '3px', color: '#666', fontWeight: 700, textTransform: 'uppercase', margin: 0 }}>ALLOY FINISH</h4>
              {['carbon', 'red', 'alloy'].map(wType => (
                <button key={wType} onClick={() => setSelectedWheel(wType)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: selectedWheel === wType ? '1px solid #111' : '1px solid rgba(0,0,0,0.05)', background: selectedWheel === wType ? '#111' : 'transparent', color: selectedWheel === wType ? '#fff' : '#666', fontWeight: 700, fontSize: '10px', cursor: 'pointer', letterSpacing: '2px', textTransform: 'uppercase', transition: 'all 0.3s ease', textAlign: 'left' }}>
                  {wType === 'carbon' ? 'CARBON FIBER RIMS' : wType === 'red' ? 'SPORT RED RIMS' : 'CLASSIC ALLOY RIMS'}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '20px' }}>
              <h4 style={{ fontSize: '10px', letterSpacing: '3px', color: '#666', fontWeight: 700, textTransform: 'uppercase', margin: 0 }}>BRAKE CALIPERS</h4>
              <div style={{ display: 'flex', gap: '15px' }}>
                {['#ff073a', '#ffd700', '#0066ff'].map(col => (
                  <button key={col} onClick={() => setSelectedCaliperColor(col)} style={{ width: '36px', height: '36px', borderRadius: '50%', border: selectedCaliperColor === col ? '2px solid #111' : '1px solid rgba(0,0,0,0.1)', background: col, cursor: 'pointer', boxShadow: selectedCaliperColor === col ? `0 4px 12px ${col}80` : 'none', transition: 'all 0.2s ease' }} />
                ))}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '20px' }}>
              <h4 style={{ fontSize: '10px', letterSpacing: '3px', color: '#666', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 4px 0' }}>SPECIFICATION</h4>
              {specRow('WHEEL TYPE:', `${selectedWheel.toUpperCase()} RIMS`)}
              {specRow('CALIPERS:', selectedCaliperColor === '#ff073a' ? 'ACTIVE RED' : selectedCaliperColor === '#ffd700' ? 'RACING GOLD' : 'LE MANS BLUE', selectedCaliperColor)}
              {specRow('FRONT CALIPERS:', '8-PISTON MONOBLOC')}
            </div>
          </div>
        )}

        {/* SCREEN 3 PANEL */}
        {currentScreen === 3 && (
          <div className="configurator-controls" style={panelStyle}>
            <div style={{ width: '100%', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontFamily: 'var(--heading-font, sans-serif)', fontWeight: 700, color: '#111', margin: 0, letterSpacing: '4px', textTransform: 'uppercase' }}>Interior Suite</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
              <h4 style={{ fontSize: '10px', letterSpacing: '3px', color: '#666', fontWeight: 700, textTransform: 'uppercase', margin: 0 }}>COCKPIT THEME</h4>
              {['black', 'red', 'carbon'].map(iTrim => (
                <button key={iTrim} onClick={() => setSelectedInterior(iTrim)} style={{ width: '100%', padding: '12px 16px', borderRadius: '10px', border: selectedInterior === iTrim ? '1px solid #111' : '1px solid rgba(0,0,0,0.05)', background: selectedInterior === iTrim ? '#111' : 'transparent', color: selectedInterior === iTrim ? '#fff' : '#666', fontWeight: 700, fontSize: '10px', cursor: 'pointer', letterSpacing: '2px', textTransform: 'uppercase', transition: 'all 0.3s ease', textAlign: 'left' }}>
                  {iTrim === 'black' ? 'STEALTH BLACK LEATHER' : iTrim === 'red' ? 'ACTIVE RED ALCANTARA' : 'CARBON GLOSS SUITE'}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '20px' }}>
              <h4 style={{ fontSize: '10px', letterSpacing: '3px', color: '#666', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 4px 0' }}>SPECIFICATION</h4>
              {specRow('SEATS LAYOUT:', 'BESPOKE COMFORT SPORT')}
              {specRow('ACCENT:', `${selectedInterior.toUpperCase()} TRIM`, selectedInterior === 'red' ? '#ff073a' : '#111')}
              {specRow('STEERING GRIP:', 'ALCANTARA & CARBON')}
              {specRow('AMBIENT LIGHTING:', '64-COLOUR RGB')}
            </div>
          </div>
        )}

        {/* SCREEN 4 PANEL */}
        {currentScreen === 4 && (
          <div className="configurator-controls" style={panelStyle}>
            <div style={{ width: '100%', borderBottom: '1px solid rgba(0,0,0,0.05)', paddingBottom: '16px' }}>
              <h3 style={{ fontSize: '16px', fontFamily: 'var(--heading-font, sans-serif)', fontWeight: 700, color: '#111', margin: 0, letterSpacing: '4px', textTransform: 'uppercase' }}>Drive System</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
              <h4 style={{ fontSize: '10px', letterSpacing: '3px', color: '#666', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 4px 0' }}>PERFORMANCE DATA</h4>
              {specRow('TOP SPEED:', `${topSpeedKmh} KM/H`, '#111')}
              {specRow('TOP SPEED (MPH):', `${topSpeedMph} MPH`, '#111')}
              {specRow('0-100 KM/H:', '2.4 SEC', '#ff073a')}
              {specRow('TORQUE:', '1600 NM', '#111')}
              {specRow('GEARBOX:', '7-SPD DUAL CLUTCH')}
              {specRow('DRIVE:', 'AWD TORQUE VECTORING')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%', borderTop: '1px solid rgba(0,0,0,0.05)', paddingTop: '20px' }}>
              <h4 style={{ fontSize: '10px', letterSpacing: '3px', color: '#666', fontWeight: 700, textTransform: 'uppercase', margin: '0 0 4px 0' }}>STEERING MODE</h4>
              {specRow('ACTIVE MODE:', selectedSteering.toUpperCase(), selectedSteering === 'comfort' ? '#4ade80' : selectedSteering === 'sport' ? '#0066ff' : '#ff073a')}
              {specRow('CRUISE CONTROL:', cruiseEnabled ? `${cruiseSpeed} KM/H` : 'OFF', cruiseEnabled ? '#111' : '#888')}
              {specRow('STEERING ASSIST:', 'ELECTRIC SERVOTRONIC')}
              {specRow('LANE ASSIST:', 'ACTIVE')}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
