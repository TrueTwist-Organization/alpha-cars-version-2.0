import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import './Preloader.css'; // Let's keep specific styles here or in index.css

gsap.registerPlugin(MotionPathPlugin);
// Trigger HMR

export default function Preloader({ loading, setLoading }) {
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768);
  const svgRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize(); // Initial check
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const resumeAudio = () => {
    if (!window.skidAudioCtx) {
      window.skidAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (window.skidAudioCtx && window.skidAudioCtx.state === 'suspended') {
      window.skidAudioCtx.resume()
        .then(() => {
          window.removeEventListener('click', resumeAudio);
          window.removeEventListener('touchstart', resumeAudio);
          window.removeEventListener('mousemove', resumeAudio);
        })
        .catch(e => console.log('Resume failed:', e));
    } else if (window.skidAudioCtx && window.skidAudioCtx.state === 'running') {
      window.removeEventListener('click', resumeAudio);
      window.removeEventListener('touchstart', resumeAudio);
      window.removeEventListener('mousemove', resumeAudio);
    }
  };

  useEffect(() => {
    if (!loading) return;
    window.addEventListener('click', resumeAudio);
    window.addEventListener('touchstart', resumeAudio);
    window.addEventListener('mousemove', resumeAudio);
    return () => {
      window.removeEventListener('click', resumeAudio);
      window.removeEventListener('touchstart', resumeAudio);
      window.removeEventListener('mousemove', resumeAudio);
    };
  }, [loading]);

  useEffect(() => {
    if (!loading) return;

    const loadingState = { progress: 0 };
    let smokeInterval;
    
    // 1. Setup the car animation along the path
    const carTween = gsap.to('.loader-car', {
      motionPath: {
        path: "#cinematicRoad",
        align: "#cinematicRoad",
        alignOrigin: [0.5, 0.5],
        autoRotate: 90
      },
      duration: 100, // arbitrary, controlled by progress()
      ease: "none",
      paused: true
    });

    // Synthetic Drift Sound logic
    let skidAudioCtx = null;
    let skidGain = null;
    let skidSource = null;
    let isSkidding = false;

    const startSkidSound = () => {
      try {
        if (!skidAudioCtx) {
          if (window.skidAudioCtx) {
            skidAudioCtx = window.skidAudioCtx;
          } else {
            skidAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
            window.skidAudioCtx = skidAudioCtx;
          }
        }
        if (skidAudioCtx.state === 'suspended') {
          skidAudioCtx.resume();
        }
        const bufferSize = skidAudioCtx.sampleRate * 2;
        const buffer = skidAudioCtx.createBuffer(1, bufferSize, skidAudioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
           // White noise with a slight screechy overtone
           data[i] = (Math.random() * 2 - 1) * 0.7 + Math.sin(i * 0.15) * 0.3; 
        }
        skidSource = skidAudioCtx.createBufferSource();
        skidSource.buffer = buffer;
        skidSource.loop = true;
        
        const filter = skidAudioCtx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1800; // Tire squeal frequency
        filter.Q.value = 2;
        
        skidGain = skidAudioCtx.createGain();
        skidGain.gain.setValueAtTime(0, skidAudioCtx.currentTime);
        skidGain.gain.linearRampToValueAtTime(0.6, skidAudioCtx.currentTime + 0.3);
        
        skidSource.connect(filter);
        filter.connect(skidGain);
        skidGain.connect(skidAudioCtx.destination);
        skidSource.start();
        isSkidding = true;
      } catch (e) {
        console.log("Autoplay blocked for drift sound", e);
      }
    };

    const stopSkidSound = () => {
      if (skidGain && skidAudioCtx) {
        skidGain.gain.linearRampToValueAtTime(0, skidAudioCtx.currentTime + 0.5);
        setTimeout(() => {
           if (skidSource) {
              try { skidSource.stop(); } catch(e){} 
              skidSource = null;
           }
        }, 500);
      }
      isSkidding = false;
    };

    // Function to generate dynamic smoke particles
    const createSmokeParticle = () => {
      if (!svgRef.current) return;
      
      // Get exact position of the car in SVG space directly from GSAP
      const carX = gsap.getProperty('.loader-car', 'x');
      const carY = gsap.getProperty('.loader-car', 'y');
      
      if (carX === undefined || carY === undefined) return;
      
      // Create SVG smoke particle
      const smoke = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      smoke.setAttribute("r", "30"); // Start slightly larger
      smoke.setAttribute("fill", "rgba(255, 255, 255, 0.6)");
      smoke.setAttribute("filter", "url(#smoke-blur)");
      
      // Spawn at car's current SVG coordinates
      smoke.setAttribute("cx", carX);
      smoke.setAttribute("cy", carY);
      
      // Insert behind the car
      const smokeContainer = document.querySelector('.smoke-container');
      if (smokeContainer) {
        smokeContainer.appendChild(smoke);
        
        gsap.to(smoke, {
          r: 220,
          opacity: 0,
          x: (Math.random() - 0.5) * 300,
          y: (Math.random() - 0.5) * 300,
          duration: 6 + Math.random() * 2, // Linger for a long time until the car exits
          ease: "power2.out",
          onComplete: () => smoke.remove()
        });
      }
    };

    // 2. Main Loading Timeline
    gsap.to(loadingState, {
      progress: 1,
      duration: 7.5, // Increased from 4.5 to 7.5 seconds to slow down the car
      ease: "power2.inOut",
      onUpdate: () => {
        const p = loadingState.progress;
        setProgress(Math.floor(p * 100));
        
        // Scrub the car along the path
        carTween.progress(p);
        
        // Smoke generation continues until the very end once it starts
        if (p > 0.25) {
          if (p < 0.75) {
             if (Math.random() > 0.2) createSmokeParticle(); // Heavy smoke during drift
          } else {
             if (Math.random() > 0.6) createSmokeParticle(); // Trailing smoke after drift
          }
        }
        
        // Drifting specific effects (Camera shake, sound, counter-steering)
        if (p > 0.25 && p < 0.75) {
          if (!isSkidding) startSkidSound();
          
          // Camera shake on the SVG
          gsap.to(svgRef.current, {
             x: (Math.random() - 0.5) * 25, // More aggressive shake
             y: (Math.random() - 0.5) * 25,
             duration: 0.05
          });
          
          // Counter steering: dynamically adjust rotation on top of autoRotate
          gsap.to('.loader-car-body', {
            rotation: (Math.random() - 0.5) * 40, // Wider tail swing
            duration: 0.1
          });
        } else {
          if (isSkidding) stopSkidSound();
          
          // Stable camera and steering outside drift zones
          gsap.set(svgRef.current, { x: 0, y: 0 });
          gsap.to('.loader-car-body', { rotation: 0, duration: 0.3 });
        }
      },
      onComplete: () => {
        // Exit Animation
        const exitTl = gsap.timeline({
          onComplete: () => {
            setLoading(false);
            gsap.to('.reveal-text', {
              y: 0,
              opacity: 1,
              duration: 1.5,
              stagger: 0.2,
              ease: 'power3.out'
            });
          }
        });

        exitTl.to('.cinematic-loader', {
          opacity: 0,
          scale: 1.05, // Slight punch-in on exit
          duration: 0.8,
          ease: 'power3.inOut'
        });
      }
    });

  }, [loading, setLoading]);

  if (!loading) return null;

  const viewBoxStr = isMobile ? "0 0 1080 1920" : "0 0 1920 1080";
  const roadPathData = isMobile
    ? "M -200 -200 C 200 200, 540 400, 540 960 C 540 1300, 200 1300, 200 960 C 200 620, 540 620, 540 960 C 540 1200, 300 1200, 300 960 C 300 720, 540 720, 540 960 C 540 1200, 800 1700, 1280 2120"
    : "M -200 -200 C 200 200, 400 540, 960 540 C 1300 540, 1300 200, 960 200 C 620 200, 620 540, 960 540 C 1200 540, 1200 300, 960 300 C 720 300, 720 540, 960 540 C 1200 540, 1700 800, 2120 1280";
  
  const skidPathData = isMobile
    ? "M 540 600 C 540 1300, 200 1300, 200 960 C 200 620, 540 620, 540 960 C 540 1200, 300 1200, 300 960"
    : "M 600 540 C 1300 540, 1300 200, 960 200 C 620 200, 620 540, 960 540 C 1200 540, 1200 300, 960 300";

  return (
    <div className="cinematic-loader" onClick={resumeAudio} onTouchStart={resumeAudio}>
      <div className="vignette"></div>
      
      <svg ref={svgRef} className="cinematic-svg" viewBox={viewBoxStr} preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id="smoke-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="15" />
          </filter>
          {/* Detailed Premium Red Car Body Gradient */}
          <linearGradient id="carBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff1a1a" />
            <stop offset="50%" stopColor="#cc0000" />
            <stop offset="100%" stopColor="#800000" />
          </linearGradient>
          <linearGradient id="glassGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#050505" />
            <stop offset="50%" stopColor="#1a1a1a" />
            <stop offset="100%" stopColor="#050505" />
          </linearGradient>
        </defs>

        {/* The Dark Asphalt Road */}
        <path 
          d={roadPathData}
          fill="none" 
          stroke="#111" 
          strokeWidth="180" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        {/* Subtle Skid Marks in the center loop area (drawn underneath the car) */}
        <path 
          d={skidPathData}
          fill="none" 
          stroke="#050505" 
          strokeWidth="100" 
          strokeLinecap="round" 
          opacity="0.5"
        />
        {/* Road Lane Markings */}
        <path 
          id="cinematicRoad"
          d={roadPathData}
          fill="none" 
          stroke="rgba(255,255,255,0.4)" 
          strokeWidth="4" 
          strokeDasharray="40 40" 
        />

        {/* Container for smoke particles to keep them behind the car */}
        <g className="smoke-container"></g>

        {/* The White Sports Car */}
        <g className="loader-car">
          <g className="loader-car-body">
            {/* Highly detailed realistic hypercar SVG (scaled and centered) */}
            <g transform={`scale(${isMobile ? 0.40 : 0.28}) translate(-100, -225)`}>
              {/* Shadow */}
              <rect x="30" y="20" width="140" height="410" rx="60" fill="black" filter="blur(15px)" opacity="0.6" />
              
              {/* Wheels (spinning blur effect via CSS) */}
              <rect className="car-wheel" x="15" y="60" width="25" height="70" rx="5" fill="#111" />
              <rect className="car-wheel" x="160" y="60" width="25" height="70" rx="5" fill="#111" />
              <rect className="car-wheel" x="15" y="320" width="25" height="70" rx="5" fill="#111" />
              <rect className="car-wheel" x="160" y="320" width="25" height="70" rx="5" fill="#111" />
              
              {/* Main Body */}
              <path d="M 50 80 C 40 40, 70 10, 100 10 C 130 10, 160 40, 150 80 L 165 350 C 175 420, 140 440, 100 440 C 60 440, 25 420, 35 350 Z" fill="url(#carBodyGrad)" />
              {/* Front grille */}
              <path d="M 85 10 L 115 10 L 120 20 L 80 20 Z" fill="#111" stroke="#333" strokeWidth="2" />
              {/* Front intakes */}
              <rect x="65" y="40" width="20" height="40" rx="5" fill="#000" opacity="0.6" />
              <rect x="115" y="40" width="20" height="40" rx="5" fill="#000" opacity="0.6" />
              {/* Glass / Cabin */}
              <path d="M 55 140 C 65 110, 135 110, 145 140 L 135 250 C 120 280, 80 280, 65 250 Z" fill="url(#glassGradient)" />
              {/* Spine */}
              <path d="M 100 10 L 100 440" stroke="#111111" strokeWidth="4" opacity="0.9" style={{ filter: 'drop-shadow(0 0 5px #000000)' }} />
              {/* Headlights */}
              <path d="M 45 40 L 60 50 L 55 60 L 40 50 Z" fill="#fff" filter="drop-shadow(0 0 15px #fff)" />
              <path d="M 155 40 L 140 50 L 145 60 L 160 50 Z" fill="#fff" filter="drop-shadow(0 0 15px #fff)" />
              {/* Engine bay */}
              <path d="M 65 280 L 135 280 L 125 380 L 75 380 Z" fill="#151515" />
              <path d="M 70 300 L 130 300 M 72 320 L 128 320 M 74 340 L 126 340" stroke="#000" strokeWidth="4" />
              <path d="M 85 290 L 85 370 M 115 290 L 115 370" stroke="#000" strokeWidth="3" />
              {/* Rear wing */}
              <path d="M 25 410 C 50 400, 150 400, 175 410 L 180 430 C 140 420, 60 420, 20 430 Z" fill="#111" stroke="#333" strokeWidth="2" />
              {/* Taillight strip */}
              <rect x="35" y="435" width="130" height="5" fill="#ff0000" filter="drop-shadow(0 0 15px #ff0000)" />
            </g>
          </g>
        </g>
      </svg>

      <div className="loader-ui">
        <div className="loader-pct">{progress}%</div>
        <div className="loader-bar-container">
          <div className="loader-bar-fill" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="loader-tagline">LOADING ALPHA TELEMETRY</div>
      </div>
    </div>
  );
}
