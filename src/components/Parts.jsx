import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

export default function Parts() {
  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 992);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 992);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Wait for the DOM and SVG to fully render and calculate dimensions
  useGSAP(() => {
    setTimeout(() => {
      // 1. Scrub the car ALONG THE SVG PATH
      gsap.to('.mini-car-wrapper', {
        motionPath: {
          path: "#roadPath",
          align: "#roadPath",
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
          end: 0.955
        },
        ease: "none",
        scrollTrigger: {
          trigger: ".track-section",
          start: "top center", // Start when section hits center
          end: "bottom center", // End when section finishes
          scrub: 1.5, // Smooth catch-up scrub
          // Audio triggers removed
        }
      });

      // 2. Reveal part nodes and draw laser lines
      const partNodes = document.querySelectorAll('.part-node');
      partNodes.forEach((node) => {
        const connectLine = node.querySelector('.connect-line');

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: node,
            start: "top 60%", // Trigger when car reaches it
            end: "bottom 40%", // When it leaves the car area
            toggleClass: "active", // Adds the massive glow
            toggleActions: "play reverse play reverse"
          }
        });

        // Fade in node
        tl.fromTo(node,
          { opacity: 0, y: 50, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power2.out" }
        );

        // Shoot the laser line out
        if (connectLine) {
          tl.to(connectLine, {
            width: "10%", // Bridges the 10% gap between dot and text panel
            duration: 0.3,
            ease: "power2.out"
          }, "-=0.1");
        }
      });

      // 3. Trigger massive headlight beams at the end of the track
      gsap.to('.massive-beam', {
        opacity: 1,
        duration: 0.5,
        scrollTrigger: {
          trigger: ".track-section",
          start: "bottom 60%", // Activates as it touches the black strip
          toggleActions: "play reverse play reverse"
        }
      });

      ScrollTrigger.refresh();
    }, 100);
  });

  const pathD = isMobile 
    ? "M 500 0 C 500 600, 350 900, 350 1500 S 650 2100, 650 3000 S 350 3900, 350 4500 S 500 5400, 500 6000"
    : "M 500 0 C 500 200, 350 300, 350 500 S 650 700, 650 1000 S 350 1300, 350 1500 S 500 1800, 500 2000";

  const viewBox = isMobile ? "0 0 1000 6000" : "0 0 1000 2000";

  return (
    <>
      <section className="track-section" id="parts">
        <div className="grid-bg-dark"></div>
        <div className="section-label">PARTS</div>
        <div className="track-container">
          <svg className="road-svg" viewBox={viewBox} preserveAspectRatio="xMidYMid slice">
            <path className="road-border" d={pathD} fill="none" stroke="#333" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <path className="road-asphalt" d={pathD} fill="none" stroke="#1a1a1a" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <path id="roadPath" className="road-center" d={pathD} fill="none" stroke="#fff" strokeWidth="4" strokeDasharray="20, 40" vectorEffect="non-scaling-stroke" />
          </svg>

          <div className="mini-car-wrapper">
            <svg className="mini-car-img" viewBox="0 0 200 450" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '140px', height: 'auto', transform: 'rotate(90deg)', filter: 'drop-shadow(0 20px 20px rgba(0,0,0,0.8))', marginLeft: '-40px', overflow: 'visible' }}>
              <rect x="30" y="20" width="140" height="410" rx="60" fill="black" filter="blur(15px)" opacity="0.6" />
              <path d="M 50 80 C 40 40, 70 10, 100 10 C 130 10, 160 40, 150 80 L 165 350 C 175 420, 140 440, 100 440 C 60 440, 25 420, 35 350 Z" fill="url(#bodyGradient)" />
              <path d="M 85 10 L 115 10 L 120 20 L 80 20 Z" fill="#111" stroke="#e0e0e0" strokeWidth="2" />
              <rect x="65" y="40" width="20" height="40" rx="5" fill="#000" opacity="0.6" />
              <rect x="115" y="40" width="20" height="40" rx="5" fill="#000" opacity="0.6" />
              <path d="M 55 140 C 65 110, 135 110, 145 140 L 135 250 C 120 280, 80 280, 65 250 Z" fill="url(#glassGradient)" />
              <path d="M 100 10 L 100 440" stroke="#111111" strokeWidth="4" opacity="0.9" style={{ filter: 'drop-shadow(0 0 5px #000000)' }} />
              <path d="M 45 40 L 60 50 L 55 60 L 40 50 Z" fill="#fff" filter="drop-shadow(0 0 15px #fff)" />
              <path d="M 155 40 L 140 50 L 145 60 L 160 50 Z" fill="#fff" filter="drop-shadow(0 0 15px #fff)" />
              <polygon points="50,45 65,45 90,-250 -30,-250" fill="url(#headlightBeam)" />
              <polygon points="135,45 150,45 230,-250 110,-250" fill="url(#headlightBeam)" />
              <polygon className="massive-beam" points="45,45 65,45 1500,-5000 -1200,-5000" fill="url(#headlightBeam)" opacity="0" />
              <polygon className="massive-beam" points="135,45 155,45 1600,-5000 -1100,-5000" fill="url(#headlightBeam)" opacity="0" />
              <path d="M 65 280 L 135 280 L 125 380 L 75 380 Z" fill="#151515" />
              <path d="M 70 300 L 130 300 M 72 320 L 128 320 M 74 340 L 126 340" stroke="#000" strokeWidth="4" />
              <path d="M 85 290 L 85 370 M 115 290 L 115 370" stroke="#000" strokeWidth="3" />
              <path d="M 25 410 C 50 400, 150 400, 175 410 L 180 430 C 140 420, 60 420, 20 430 Z" fill="#111" stroke="#333" strokeWidth="2" />
              <rect x="35" y="435" width="130" height="5" fill="#ff0000" filter="drop-shadow(0 0 15px #ff0000)" />
              <defs>
                <linearGradient id="headlightBeam" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255, 255, 255, 0.35)" />
                  <stop offset="25%" stopColor="rgba(255, 255, 255, 0.1)" />
                  <stop offset="100%" stopColor="rgba(255, 255, 255, 0)" />
                </linearGradient>
                <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#b38600" />
                  <stop offset="30%" stopColor="#ffcc00" />
                  <stop offset="70%" stopColor="#ffcc00" />
                  <stop offset="100%" stopColor="#b38600" />
                </linearGradient>
                <linearGradient id="glassGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#050505" />
                  <stop offset="50%" stopColor="#1a1a1a" />
                  <stop offset="100%" stopColor="#050505" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="part-node right-node">
            <div className="part-point"></div>
            <div className="connect-line"></div>
            <div className="part-content">
              <div className="glass-panel image-panel" style={{ '--hover-bg': 'url("/img/engine.png")' }}></div>
              <div className="part-text">
                <h3 className="part-title">CUSTOM BILLET W16</h3>
                <p className="part-desc">Ditching the factory cast block for a 5-axis CNC machined billet aluminum masterpiece. Fully forged internals built to handle 2,500+ horsepower without breaking a sweat.</p>
              </div>
            </div>
          </div>

          <div className="part-node right-node">
            <div className="part-point"></div>
            <div className="connect-line"></div>
            <div className="part-content">
              <div className="glass-panel image-panel" style={{ '--hover-bg': 'url("/img/cruise.png")' }}></div>
              <div className="part-text">
                <h3 className="part-title">MOTEC ECU TELEMETRY</h3>
                <p className="part-desc">Replaced the restrictive factory electronics with a standalone Motec M150 system. Custom E85 mapping and real-time racing telemetry right on the dash.</p>
              </div>
            </div>
          </div>

          <div className="part-node left-node">
            <div className="part-content">
              <div className="glass-panel image-panel" style={{ '--hover-bg': 'url("/img/brakes.png")' }}></div>
              <div className="part-text">
                <h3 className="part-title">RACE-SPEC BIG BRAKE KIT</h3>
                <p className="part-desc">Massive 420mm carbon-ceramic slotted rotors clamped by 8-piston billet calipers. Zero brake fade even under extreme track day temperatures.</p>
              </div>
            </div>
            <div className="connect-line"></div>
            <div className="part-point"></div>
          </div>

          <div className="part-node right-node">
            <div className="part-point"></div>
            <div className="connect-line"></div>
            <div className="part-content">
              <div className="glass-panel image-panel" style={{ '--hover-bg': 'url("/img/turbos.png")' }}></div>
              <div className="part-text">
                <h3 className="part-title">TWIN 94MM TURBOS</h3>
                <p className="part-desc">Scrapped the factory quad setup for two massive 94mm precision turbos. Custom titanium piping and aggressive spool characteristics for drag strip dominance.</p>
              </div>
            </div>
          </div>

          <div className="part-node right-node">
            <div className="part-point"></div>
            <div className="connect-line"></div>
            <div className="part-content">
              <div className="glass-panel image-panel" style={{ '--hover-bg': 'url("/img/aero.png")' }}></div>
              <div className="part-text">
                <h3 className="part-title">GT3 CARBON WING AERO</h3>
                <p className="part-desc">A chassis-mounted, dual-element dry carbon wing generating over 1,200kg of downforce. Paired with a custom track-focused front splitter and canards.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
