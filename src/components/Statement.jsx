import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export default function Statement() {
  const renderCarSvg = (colorGradId) => {
    return (
      <g transform="scale(0.28) translate(-100, -225)">
        {/* Shadow */}
        <rect x="30" y="20" width="140" height="410" rx="60" fill="black" filter="blur(15px)" opacity="0.6" />

        {/* Wheels */}
        <rect className="scroll-car-wheel" x="15" y="60" width="25" height="70" rx="5" fill="#111" />
        <rect className="scroll-car-wheel" x="160" y="60" width="25" height="70" rx="5" fill="#111" />
        <rect className="scroll-car-wheel" x="15" y="320" width="25" height="70" rx="5" fill="#111" />
        <rect className="scroll-car-wheel" x="160" y="320" width="25" height="70" rx="5" fill="#111" />

        {/* Main Body */}
        <path d="M 50 80 C 40 40, 70 10, 100 10 C 130 10, 160 40, 150 80 L 165 350 C 175 420, 140 440, 100 440 C 60 440, 25 420, 35 350 Z" fill={`url(#${colorGradId})`} />

        {/* Front grille */}
        <path d="M 85 10 L 115 10 L 120 20 L 80 20 Z" fill="#111" stroke="#333" strokeWidth="2" />

        {/* Glass / Cabin */}
        <path d="M 55 140 C 65 110, 135 110, 145 140 L 135 250 C 120 280, 80 280, 65 250 Z" fill="url(#stmtGlassGradient)" />
        <path d="M 100 10 L 100 440" stroke="#111111" strokeWidth="4" opacity="0.9" />

        {/* Headlights */}
        <path d="M 45 40 L 60 50 L 55 60 L 40 50 Z" fill="#fff" filter="drop-shadow(0 0 15px #fff)" />
        <path d="M 155 40 L 140 50 L 145 60 L 160 50 Z" fill="#fff" filter="drop-shadow(0 0 15px #fff)" />

        {/* Rear wing */}
        <path d="M 25 410 C 50 400, 150 400, 175 410 L 180 430 C 140 420, 60 420, 20 430 Z" fill="#111" stroke="#333" strokeWidth="2" />
        {/* Taillight strip */}
        <rect x="35" y="435" width="130" height="5" fill="#ff0000" filter="drop-shadow(0 0 15px #ff0000)" />
      </g>
    );
  };

  useGSAP(() => {
    // Statement Text Reveal
    gsap.utils.toArray('.mask-content').forEach((text) => {
      gsap.fromTo(text,
        { y: '100%' },
        {
          y: '0%',
          duration: 1.5,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: text.parentElement,
            start: 'top 85%',
            toggleActions: 'play none none reset'
          }
        }
      );
    });

    // Initial placement of cars
    gsap.set("#stmtCarBlue", {
      motionPath: {
        path: "#stmtPathBlue",
        align: "#stmtPathBlue",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90,
        start: 0,
        end: 0
      }
    });
    gsap.set("#stmtCarRed", {
      motionPath: {
        path: "#stmtPathRed",
        align: "#stmtPathRed",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90,
        start: 0,
        end: 0
      }
    });
    gsap.set("#stmtCarYellow", {
      motionPath: {
        path: "#stmtPathYellow",
        align: "#stmtPathYellow",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90,
        start: 0,
        end: 0
      }
    });

    let scrollTimeout;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".statement-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 1.2,
        onUpdate: (self) => {
          const overlay = document.querySelector('.statement-cars-overlay');
          if (overlay) {
            overlay.classList.add('is-moving');
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
              overlay.classList.remove('is-moving');
            }, 100);
          }
        }
      }
    });

    tl.to("#stmtCarRed", {
      motionPath: {
        path: "#stmtPathRed",
        align: "#stmtPathRed",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90
      },
      ease: "power2.inOut",
      duration: 1
    }, 0);

    tl.to("#stmtCarYellow", {
      motionPath: {
        path: "#stmtPathYellow",
        align: "#stmtPathYellow",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90
      },
      ease: "power2.inOut",
      duration: 1
    }, 0.04);

    tl.to("#stmtCarBlue", {
      motionPath: {
        path: "#stmtPathBlue",
        align: "#stmtPathBlue",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90
      },
      ease: "power2.inOut",
      duration: 1
    }, 0.08);
  });

  return (
    <>
      <section className="statement-section" id="about">
        <div className="grid-bg-light"></div>

        {/* Cars Overlay */}
        <div className="statement-cars-overlay" style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 5,
          overflow: 'hidden'
        }}>
          <svg className="statement-road-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }}>
            <defs>
              <linearGradient id="stmtCarBodyGradRed" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff1a1a" />
                <stop offset="50%" stopColor="#cc0000" />
                <stop offset="100%" stopColor="#800000" />
              </linearGradient>
              <linearGradient id="stmtCarBodyGradBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3385ff" />
                <stop offset="50%" stopColor="#005ce6" />
                <stop offset="100%" stopColor="#002b80" />
              </linearGradient>
              <linearGradient id="stmtCarBodyGradYellow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffd700" />
                <stop offset="50%" stopColor="#ffa500" />
                <stop offset="100%" stopColor="#cc7a00" />
              </linearGradient>
              <linearGradient id="stmtGlassGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#050505" />
                <stop offset="50%" stopColor="#1a1a1a" />
                <stop offset="100%" stopColor="#050505" />
              </linearGradient>
            </defs>

            {/* Visible neon track lines removed as per user request */}

            {/* Hidden motion paths curving down from top to bottom */}
            <path id="stmtPathBlue" d="M 650 -100 C 1350 400, 550 800, 1250 1200" fill="none" stroke="none" />
            <path id="stmtPathRed" d="M 960 -100 C 850 400, 1070 800, 960 1200" fill="none" stroke="none" />
            <path id="stmtPathYellow" d="M 1270 -100 C 570 400, 1370 800, 670 1200" fill="none" stroke="none" />

            <g id="stmtCarBlue" className="scroll-car">
              {renderCarSvg("stmtCarBodyGradBlue")}
            </g>
            <g id="stmtCarRed" className="scroll-car">
              {renderCarSvg("stmtCarBodyGradRed")}
            </g>
            <g id="stmtCarYellow" className="scroll-car">
              {renderCarSvg("stmtCarBodyGradYellow")}
            </g>
          </svg>
        </div>

        <div className="section-label">ABOUT</div>
        <div className="container statement-container">
          <div className="mask-line">
            <div className="mask-content">THE ALPHA IS THE MOST POWERFUL,</div>
          </div>
          <div className="mask-line">
            <div className="mask-content">FASTEST AND EXCLUSIVE SUPER SPORTS CAR</div>
          </div>
          <div className="mask-line">
            <div className="mask-content">IN ALPHA'S HISTORY.</div>
          </div>
        </div>
      </section>
    </>
  );
}
