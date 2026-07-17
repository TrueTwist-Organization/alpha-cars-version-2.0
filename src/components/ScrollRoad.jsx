import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import './ScrollRoad.css';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

export default function ScrollRoad({ videoRef }) {
  const containerRef = useRef(null);
  const carRedRef = useRef(null);
  const carBlueRef = useRef(null);
  const carYellowRef = useRef(null);

  useGSAP(() => {
    // 1. Initial placement of cars at progress 0
    gsap.set(carRedRef.current, {
      motionPath: {
        path: "#roadPathRed",
        align: "#roadPathRed",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90,
        start: 0,
        end: 0
      }
    });
    gsap.set(carBlueRef.current, {
      motionPath: {
        path: "#roadPathBlue",
        align: "#roadPathBlue",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90,
        start: 0,
        end: 0
      }
    });
    gsap.set(carYellowRef.current, {
      motionPath: {
        path: "#roadPathYellow",
        align: "#roadPathYellow",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90,
        start: 0,
        end: 0
      }
    });

    // 2. Timeline controlled by page scroll
    let scrollTimeout;

    // Check if mobile for scroll distance
    const isMobile = window.innerWidth <= 992;
    const scrollDistance = isMobile ? "+=2000" : "+=2500";

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".intro-hero-wrapper",
        start: "top top",
        end: scrollDistance, // dynamically set duration
        pin: true,
        pinSpacing: true,
        scrub: 1.2,
        onUpdate: (self) => {
          const p = self.progress;

          // Toggle is-moving class for wheels spinning
          const container = containerRef.current;
          if (container) {
            container.classList.add('is-moving');

            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
              container.classList.remove('is-moving');
            }, 100);
          }

          // Update video target time (Phase 2, from progress 0.6 to 1.0)
          const videoDuration = window.heroVideoDuration || 0;
          if (videoDuration) {
            if (p < 0.6) {
              window.heroVideoTargetTime = 0;
            } else {
              const videoProgress = (p - 0.6) / 0.4;
              window.heroVideoTargetTime = videoProgress * videoDuration;
            }
          }
        }
      }
    });

    // 1. Horizontal slide: moves left by 200vw (2 slides out of 3)
    tl.to('.horizontal-slides', {
      x: "-200vw",
      ease: "none",
      duration: 0.6
    }, 0);

    // 2. Animate cars driving down and exiting right in the middle slide (time 0.15 to 0.45)
    tl.to(carRedRef.current, {
      motionPath: {
        path: "#roadPathRed",
        align: "#roadPathRed",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90
      },
      ease: "power2.inOut",
      duration: 0.3
    }, 0.15);

    tl.to(carBlueRef.current, {
      motionPath: {
        path: "#roadPathBlue",
        align: "#roadPathBlue",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90
      },
      ease: "power2.inOut",
      duration: 0.3
    }, 0.20);

    tl.to(carYellowRef.current, {
      motionPath: {
        path: "#roadPathYellow",
        align: "#roadPathYellow",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90
      },
      ease: "power2.inOut",
      duration: 0.3
    }, 0.17);

    // 3. Fade out the white overlay inside the Hero section (from time 0.5 to 0.6)
    tl.to('.hero-white-overlay', {
      opacity: 0,
      ease: "power1.inOut",
      duration: 0.1
    }, 0.5);

    // 4. Fade out container after cars exit so it doesn't block hero bg (from 0.45 to 0.55)
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.1,
      ease: "none"
    }, 0.45);

    // 5. Phase 2: extend timeline with a dummy tween so it continues for scrubbing
    tl.to({}, {
      duration: 0.7
    }, 0.3);

  });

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
        <path d="M 55 140 C 65 110, 135 110, 145 140 L 135 250 C 120 280, 80 280, 65 250 Z" fill="url(#scrollGlassGradient)" />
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

  return (
    <div ref={containerRef} className="scroll-road-container">
      <svg className="scroll-road-svg" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="scrollCarBodyGradRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff1a1a" />
            <stop offset="50%" stopColor="#cc0000" />
            <stop offset="100%" stopColor="#800000" />
          </linearGradient>
          <linearGradient id="scrollCarBodyGradBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3385ff" />
            <stop offset="50%" stopColor="#005ce6" />
            <stop offset="100%" stopColor="#002b80" />
          </linearGradient>
          <linearGradient id="scrollCarBodyGradYellow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffd700" />
            <stop offset="50%" stopColor="#ffa500" />
            <stop offset="100%" stopColor="#cc7a00" />
          </linearGradient>
          <linearGradient id="scrollGlassGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#050505" />
            <stop offset="50%" stopColor="#1a1a1a" />
            <stop offset="100%" stopColor="#050505" />
          </linearGradient>
        </defs>

        {/* Cyber road paths definitions mapped to 1920x1080 viewport */}
        <path id="roadPathBlue" d="M 800 380 L 2100 380" fill="none" stroke="none" />
        <path id="roadPathRed" d="M 960 540 L 2100 540" fill="none" stroke="none" />
        <path id="roadPathYellow" d="M 880 700 L 2100 700" fill="none" stroke="none" />



        {/* Animated racing cars groups */}
        <g ref={carBlueRef} className="scroll-car">
          {renderCarSvg("scrollCarBodyGradBlue")}
        </g>
        <g ref={carRedRef} className="scroll-car">
          {renderCarSvg("scrollCarBodyGradRed")}
        </g>
        <g ref={carYellowRef} className="scroll-car">
          {renderCarSvg("scrollCarBodyGradYellow")}
        </g>
      </svg>
    </div>
  );
}
