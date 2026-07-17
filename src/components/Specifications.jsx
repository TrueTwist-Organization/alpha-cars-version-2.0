import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/* ── Steering, Cruise Control & Speed Cards ── */
function SteeringSpeedCards() {
  const [steeringMode, setSteeringMode] = useState('sport');
  const [cruiseOn, setCruiseOn] = useState(false);
  const [cruiseSpd, setCruiseSpd] = useState(120);
  const [unit, setUnit] = useState('kmh');

  const topKmh = 420;
  const topMph = Math.round(topKmh * 0.621371);
  const displaySpeed = unit === 'kmh' ? topKmh : topMph;

  const modes = [
    { key: 'comfort', label: 'COMFORT', color: '#4ade80' },
    { key: 'sport',   label: 'SPORT',   color: '#0066ff' },
    { key: 'track',   label: 'TRACK',   color: '#ff073a' },
  ];

  const cardBase = {
    background: 'rgba(20, 20, 20, 0.95)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '14px',
    padding: '16px 18px',
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '22px', width: '100%' }}>

      {/* Row 1: Speed + Cruise */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>

        {/* Speed Card */}
        <div style={{ ...cardBase, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', flex: '1 1 130px' }}>
          <span style={{ fontSize: '9px', letterSpacing: '2px', color: 'rgba(255, 255, 255, 0.6)', fontFamily: 'monospace', textTransform: 'uppercase' }}>TOP SPEED</span>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '4px', lineHeight: 1 }}>
            <span style={{ fontSize: '42px', fontWeight: 900, fontFamily: 'monospace', color: '#fff', letterSpacing: '-1px', transition: 'all 0.3s' }}>{displaySpeed}</span>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#0066ff', fontFamily: 'monospace', marginBottom: '7px' }}>{unit.toUpperCase()}</span>
          </div>
          <div style={{ display: 'flex', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.15)' }}>
            {['kmh','mph'].map(u => (
              <button key={u} onClick={() => setUnit(u)} style={{ padding: '4px 10px', border: 'none', background: unit === u ? '#0066ff' : 'transparent', color: unit === u ? '#fff' : 'rgba(255, 255, 255, 0.4)', fontSize: '8px', fontFamily: 'monospace', fontWeight: 700, cursor: 'pointer', letterSpacing: '1px', textTransform: 'uppercase', transition: 'all 0.2s' }}>{u.toUpperCase()}</button>
            ))}
          </div>
        </div>

        {/* Cruise Control Card */}
        <div style={{ ...cardBase, flex: '1 1 160px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '9px', letterSpacing: '2px', color: 'rgba(255, 255, 255, 0.6)', fontFamily: 'monospace', textTransform: 'uppercase' }}>CRUISE CONTROL</span>
            <div onClick={() => setCruiseOn(v => !v)} style={{ width: '36px', height: '20px', borderRadius: '10px', background: cruiseOn ? '#0066ff' : '#444', cursor: 'pointer', position: 'relative', transition: 'background 0.3s', boxShadow: cruiseOn ? '0 0 10px #0066ff55' : 'none' }}>
              <div style={{ position: 'absolute', top: '3px', left: cruiseOn ? '19px' : '3px', width: '14px', height: '14px', borderRadius: '50%', background: '#fff', transition: 'left 0.25s', boxShadow: '0 1px 4px rgba(0,0,0,0.4)' }} />
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button onClick={() => setCruiseSpd(s => Math.max(60, s - 10))} disabled={!cruiseOn} style={{ width: '26px', height: '26px', borderRadius: '50%', border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)', color: cruiseOn ? '#fff' : 'rgba(255, 255, 255, 0.2)', cursor: cruiseOn ? 'pointer' : 'default', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, transition: 'color 0.2s' }}>−</button>
            <div style={{ flex: 1, textAlign: 'center' }}>
              <span style={{ fontSize: '24px', fontWeight: 900, fontFamily: 'monospace', color: cruiseOn ? '#0066ff' : 'rgba(255, 255, 255, 0.2)', transition: 'color 0.3s' }}>{cruiseSpd}</span>
              <span style={{ fontSize: '9px', color: 'rgba(255, 255, 255, 0.4)', fontFamily: 'monospace', marginLeft: '3px' }}>km/h</span>
            </div>
            <button onClick={() => setCruiseSpd(s => Math.min(300, s + 10))} disabled={!cruiseOn} style={{ width: '26px', height: '26px', borderRadius: '50%', border: '1px solid rgba(255, 255, 255, 0.1)', background: 'rgba(255, 255, 255, 0.05)', color: cruiseOn ? '#fff' : 'rgba(255, 255, 255, 0.2)', cursor: cruiseOn ? 'pointer' : 'default', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, transition: 'color 0.2s' }}>+</button>
          </div>
          <div style={{ height: '3px', borderRadius: '2px', background: '#333', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${((cruiseSpd - 60) / 240) * 100}%`, background: cruiseOn ? '#0066ff' : '#333', borderRadius: '2px', transition: 'width 0.3s, background 0.3s' }} />
          </div>
        </div>
      </div>

      {/* Row 2: Steering Mode */}
      <div style={{ ...cardBase }}>
        <span style={{ fontSize: '9px', letterSpacing: '2px', color: 'rgba(255, 255, 255, 0.6)', fontFamily: 'monospace', textTransform: 'uppercase', display: 'block', marginBottom: '10px' }}>STEERING MODE</span>
        <div style={{ display: 'flex', gap: '8px' }}>
          {modes.map(m => (
            <button key={m.key} onClick={() => setSteeringMode(m.key)} style={{
              flex: 1, padding: '9px 6px', borderRadius: '10px',
              border: `1px solid ${steeringMode === m.key ? m.color + '55' : 'rgba(255, 255, 255, 0.1)'}`,
              background: steeringMode === m.key ? m.color + '1a' : 'transparent',
              cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', transition: 'all 0.25s'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: steeringMode === m.key ? m.color : 'rgba(255, 255, 255, 0.2)', boxShadow: steeringMode === m.key ? `0 0 8px ${m.color}` : 'none', transition: 'all 0.25s' }} />
              <span style={{ fontSize: '8px', fontWeight: 800, fontFamily: 'monospace', color: steeringMode === m.key ? m.color : 'rgba(255, 255, 255, 0.4)', letterSpacing: '1px' }}>{m.label}</span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}


export default function Specifications() {
  const container = useRef();
  const sliderWrapperRef = useRef();
  const slidesRef = useRef();

  useGSAP(() => {
    // 1. Horizontal slide scroll trigger for the 6 sections
    const sliderWrapper = sliderWrapperRef.current;
    const slides = slidesRef.current;

    const scrollDistance = window.innerWidth <= 992 ? "+=3500" : "+=5200";

    const pinTrigger = ScrollTrigger.create({
      trigger: sliderWrapper,
      start: "top top",
      end: scrollDistance,
      pin: true,
      pinSpacing: true,
      scrub: 1.2,
      animation: gsap.to(slides, {
        xPercent: -83.333, // moves by 5 slides out of 6 (83.333%)
        ease: "none"
      })
    });

    // Simple Left-to-Right Slide for Stats Section & Counters
    const slideRightTexts = document.querySelectorAll('.slide-right-text');
    const counters = document.querySelectorAll('.counter');

    const isMobile = window.innerWidth < 768;

    gsap.from(slideRightTexts, {
      x: isMobile ? 0 : -50,
      y: isMobile ? 30 : 0,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".stats-section",
        start: "top 85%",
        onEnter: () => {
          // Animate counters when scrolling into view
          counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const decimals = counter.getAttribute('data-decimals') ? parseInt(counter.getAttribute('data-decimals')) : 0;
            const val = { value: 0 };

            gsap.to(val, {
              value: target,
              duration: 2.5,
              ease: "power3.out",
              onUpdate: function () {
                if (decimals === 0) {
                  counter.innerHTML = Math.round(val.value).toLocaleString('en-US');
                } else {
                  counter.innerHTML = val.value.toFixed(decimals);
                }
              }
            });
          });
        },
        toggleActions: "play none none reverse"
      }
    });

    // 3D Magnetic Hover & Glow Effect for Stats
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => {
      item.addEventListener('mousemove', (e) => {
        const rect = item.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const xPct = x / rect.width - 0.5;
        const yPct = y / rect.height - 0.5;

        gsap.to(item, {
          rotationY: xPct * 15,
          rotationX: -yPct * 15,
          boxShadow: `0 20px 40px rgba(255, 255, 255, 0.1), ${-xPct * 20}px ${-yPct * 20}px 30px rgba(0,229,255,0.2)`,
          duration: 0.5,
          ease: "power2.out"
        });
      });

      item.addEventListener('mouseleave', () => {
        gsap.to(item, {
          rotationY: 0,
          rotationX: 0,
          boxShadow: "none",
          duration: 0.5,
          ease: "power2.out"
        });
      });
    });

    return () => {
      pinTrigger.kill();
    };
  }, { scope: container });

  return (
    <div ref={container} style={{ position: 'relative' }}>
      <div className="specifications-slides-wrapper" ref={sliderWrapperRef}>
        <div className="specifications-slides" ref={slidesRef}>
          
          {/* Slide 1: Specifications */}
          <div className="specifications-slide-item">
            <section className="interior-section split-section reverse" id="specifications" style={{ position: 'relative', height: '100%', minHeight: 'auto', scrollMarginTop: '80px' }}>
              <div className="grid-bg-dark"></div>
              <div className="section-label" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: 0 }}>SPECIFICATIONS</div>
              <div className="split-content right" style={{ paddingLeft: '6vw' }}>
                <h2 className="fade-up-text">EXQUISITE CRAFTSMANSHIP</h2>
                <p className="fade-up-text">The interior of the ALPHA reflects the exterior's signature C-line motif, creating a seamless aesthetic connection between inside and out. Hand-selected French leather upholstery, lightweight structural carbon fiber inserts, and solid aerospace-grade aluminum components are meticulously assembled by master artisans. Every detail is carefully considered, from the bespoke accent stitching to the driver-centric cockpit layout, cocooning you in an unparalleled luxury environment that blends raw analog emotion with advanced high-definition digital interfaces.</p>
              </div>
              <div className="split-image left">
                <img className="reveal-img" src="/img/interior.png" alt="Interior" />
              </div>
            </section>
          </div>

          {/* Slide 2: Aerodynamics */}
          <div className="specifications-slide-item">
            <section className="interior-section split-section reverse" style={{ position: 'relative', height: '100%', minHeight: 'auto' }}>
              <div className="grid-bg-dark"></div>
              <div className="section-label" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: 0 }}>AERODYNAMICS</div>
              <div className="split-content right" style={{ paddingLeft: '6vw' }}>
                <h2 className="fade-up-text">ACTIVE AERO SYSTEM</h2>
                <p className="fade-up-text">The active aerodynamics suite features an adaptive hydraulic rear wing and intelligent underbody air channels. Working in perfect harmony, these components constantly adjust their deployment angles and drag coefficients. The system dynamically responds to real-time telemetry inputs to deliver optimal downforce, minimize drag coefficients, and maximize engine cooling efficiency. This ensures that the supercar remains absolutely glued to the road surface even under extreme cornering forces and ultra-high-speed acceleration.</p>
              </div>
              <div className="split-image left">
                <img className="reveal-img" src="/img/aero.png" alt="Aerodynamics" />
              </div>
            </section>
          </div>

          {/* Slide 3: Powertrain */}
          <div className="specifications-slide-item">
            <section className="interior-section split-section reverse" style={{ position: 'relative', height: '100%', minHeight: 'auto' }}>
              <div className="grid-bg-dark"></div>
              <div className="section-label" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: 0 }}>POWERTRAIN</div>
              <div className="split-content right" style={{ paddingLeft: '6vw' }}>
                <h2 className="fade-up-text">W16 ENGINE MASTERY</h2>
                <p className="fade-up-text">At the heart of the ALPHA lies a masterfully engineered 8.0-liter W16 engine featuring sequential quad-turbocharging. This absolute pinnacle of modern combustion technology generates monumental horsepower and torque figures. Power is routed through an advanced dual-clutch transmission to all four wheels, delivering a completely linear power curve and relentless, uninterrupted acceleration. This engineering masterpiece redefines the absolute performance limits of hypercars, pushing boundaries of speed and sound.</p>
              </div>
              <div className="split-image left">
                <img className="reveal-img" src="/img/engine.png" alt="Powertrain" />
              </div>
            </section>
          </div>

          {/* Slide 4: Suspension */}
          <div className="specifications-slide-item">
            <section className="interior-section split-section reverse" style={{ position: 'relative', height: '100%', minHeight: 'auto' }}>
              <div className="grid-bg-dark"></div>
              <div className="section-label" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: 0 }}>SUSPENSION</div>
              <div className="split-content right" style={{ paddingLeft: '6vw' }}>
                <h2 className="fade-up-text">ADAPTIVE CHASSIS</h2>
                <p className="fade-up-text">Our sophisticated adaptive chassis features electronically controlled adaptive dampers that monitor road surface feedback every millisecond. The system instantly optimizes damper stiffness, roll resistance, and pitch control. By balancing razor-sharp track handling capabilities with refined highway cruising comfort, it provides the driver with supreme confidence, adapting to your selected drive mode to offer optimal vehicle dynamics at the simple push of a button.</p>
              </div>
              <div className="split-image left">
                <img className="reveal-img" src="/img/suspension.png" alt="Suspension" />
              </div>
            </section>
          </div>

          {/* Slide 5: Braking */}
          <div className="specifications-slide-item">
            <section className="interior-section split-section reverse" style={{ position: 'relative', height: '100%', minHeight: 'auto' }}>
              <div className="grid-bg-dark"></div>
              <div className="section-label" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: 0 }}>BRAKING</div>
              <div className="split-content right" style={{ paddingLeft: '6vw' }}>
                <h2 className="fade-up-text">CARBON CERAMIC</h2>
                <p className="fade-up-text">High-performance braking is delivered via massive 8-piston monobloc front calipers biting down on advanced carbon-ceramic compound discs. Engineered to endure extreme thermal loads under heavy track abuse, this system ensures immediate, fade-free deceleration forces from speeds above 400 KM/H. The pedal feel is finely calibrated to provide absolute feedback, giving the driver complete control over braking thresholds in any environment.</p>
              </div>
              <div className="split-image left">
                <img className="reveal-img" src="/img/brakes.png" alt="Brakes" />
              </div>
            </section>
          </div>

          {/* Slide 6: Induction */}
          <div className="specifications-slide-item">
            <section className="interior-section split-section reverse" style={{ position: 'relative', height: '100%', minHeight: 'auto' }}>
              <div className="grid-bg-dark"></div>
              <div className="section-label" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: 0 }}>INDUCTION</div>
              <div className="split-content right" style={{ paddingLeft: '6vw' }}>
                <h2 className="fade-up-text">QUAD-TURBO SYSTEM</h2>
                <p className="fade-up-text">The state-of-the-art quad-turbo induction system utilizes four two-stage turbochargers operating in a highly advanced sequential setup. At lower RPMs, two smaller turbos spool up rapidly to provide immediate torque, while two larger turbos engage seamlessly at higher speeds to deliver peak power. This sophisticated setup guarantees a constant, linear power curve, completely eliminating turbo lag and providing immediate throttle response from any RPM.</p>
              </div>
              <div className="split-image left">
                <img className="reveal-img" src="/img/quad_turbos.png" alt="Turbos" />
              </div>
            </section>
          </div>

        </div>
      </div>

      <section className="stats-section" style={{ position: 'relative' }}>
        <div className="grid-bg-dark"></div>
        <div className="stats-grid">
          <div className="stat-item slide-right-text">
            <div className="stat-content">
              <span className="stat-val counter" data-target="1467">0</span>
              <span className="stat-unit">HP</span>
            </div>
          </div>
          <div className="stat-item slide-right-text">
            <div className="stat-content">
              <span className="stat-val counter" data-target="1564">0</span>
              <span className="stat-unit">NM TORQUE</span>
            </div>
          </div>
          <div className="stat-item slide-right-text">
            <div className="stat-content">
              <span className="stat-val counter" data-target="2.3" data-decimals="1">0</span>
              <span className="stat-unit">SEC 0-100 KM/H</span>
            </div>
          </div>
          <div className="stat-item slide-right-text">
            <div className="stat-content">
              <span className="stat-val counter" data-target="411">0</span>
              <span className="stat-unit">KM/H TOP SPEED</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
