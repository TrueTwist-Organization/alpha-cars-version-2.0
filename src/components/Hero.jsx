import React, { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import videoFile from '../assets/scroll_video_clean.mp4';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  // Sound handled globally in App.jsx

  useGSAP(() => {
    const video = videoRef.current;
    if (!video) return;

    // Initial load animations for Hero elements
    const tlReveal = gsap.timeline();
    tlReveal.from(".reveal-text", {
      y: 50,
      opacity: 0,
      duration: 1.5,
      ease: "power4.out",
      stagger: 0.2,
      delay: 0.1
    })
      .from(".line-separator", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 1,
        ease: "power3.inOut"
      }, "-=1.0")
      .from(".scroll-indicator", {
        opacity: 0,
        duration: 1
      }, "-=0.5");

    let targetTime = 0;
    let actualTime = 0;
    let duration = video.duration || 0;
    let rafId = null;

    const updateVideo = () => {
      // Smoothly interpolate actualTime towards targetTime
      const ease = 0.06; // Fine-tuned for smooth catch-up with GSAP scrub
      actualTime += (targetTime - actualTime) * ease;

      const currentDuration = duration || video.duration || 0;
      if (currentDuration) {
        if (Math.abs(actualTime - targetTime) > 0.005) {
          if (!video.seeking) {
            video.currentTime = actualTime;
          }
        } else {
          actualTime = targetTime;
          if (!video.seeking) {
            video.currentTime = targetTime;
          }
        }
      }

      rafId = requestAnimationFrame(updateVideo);
    };

    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "+=4500", // Increased scroll distance to ensure video completes fully
      pin: true,
      pinSpacing: true,
      scrub: 1.2, // GSAP-level smooth interpolation of progress
      onUpdate: (self) => {
        const currentDuration = duration || video.duration || 0;
        if (currentDuration) {
          targetTime = self.progress * currentDuration;

          if (self.progress >= 0.98) {
            targetTime = currentDuration;
            actualTime = currentDuration;
            video.currentTime = currentDuration;
          }
        }

        // Make ALPHA text and scroll indicator disappear immediately when scroll starts
        gsap.set(".hero-content", {
          opacity: Math.max(0, 1 - self.progress * 40),
          y: -self.progress * 120
        });
        gsap.set(".scroll-indicator", {
          opacity: Math.max(0, 1 - self.progress * 40),
          y: -self.progress * 50
        });
      }
    });

    const handleMetadata = () => {
      duration = video.duration;
      ScrollTrigger.refresh();
    };

    if (video.readyState >= 1) {
      duration = video.duration;
      ScrollTrigger.refresh();
    } else {
      video.addEventListener('loadedmetadata', handleMetadata);
    }

    rafId = requestAnimationFrame(updateVideo);

    return () => {
      video.removeEventListener('loadedmetadata', handleMetadata);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      trigger.kill();
    };
  }, { scope: containerRef });

  const handleCardClick = (id) => {
    sessionStorage.setItem('returnScrollPos', window.scrollY.toString());
    window.location.hash = `#feature-${id}`;
  };

  return (
    <section ref={containerRef} className="hero-section" id="home">
      {/* Abstract Tech Grid Background */}
      <div className="hero-bg-blur"></div>

      <div className="hero-layout">

        {/* Left Sidebar */}
        <div className="hero-sidebar left-sidebar">
          <div className="chat-box box-1" onClick={() => handleCardClick(1)}>
            <div className="box-header">
              <span className="box-num">01</span>
              <span className="box-title">CUSTOM BILLET W16</span>
            </div>
            <div className="box-image-container">
              <img src="/img/hero_engine.png" alt="Engine" className="box-img" />
            </div>
            <div className="box-stats">BILLET • 2500+ HP</div>
          </div>
          <div className="chat-box box-2" onClick={() => handleCardClick(2)}>
            <div className="box-header">
              <span className="box-num">02</span>
              <span className="box-title">MOTEC ECU TELEMETRY</span>
            </div>
            <div className="box-image-container">
              <img src="/img/hero_cruise.png" alt="Motec ECU" className="box-img" />
            </div>
            <div className="box-stats">M150 • E85 FLEX</div>
          </div>
        </div>

        {/* Center Column */}
        <div className="center-column">
          <div className="mobile-hero-tagline">
            <p>MODIFIED BEYOND EXPECTATIONS</p>
          </div>
          <div className="hero-video-frame">
            <div className="vignette"></div>
            <video
              ref={videoRef}
              id="hero-video"
              src={videoFile}
              muted
              playsInline
              preload="auto"
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            ></video>
          </div>

          <div className="hero-content">
            <h2 className="model-name reveal-text">ALPHA</h2>
            <div className="line-separator"></div>
            <p className="model-tagline reveal-text delay-1">MODIFIED BEYOND EXPECTATIONS</p>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="hero-sidebar right-sidebar">
          <div className="chat-box box-3" onClick={() => handleCardClick(3)}>
            <div className="box-header">
              <span className="box-num">03</span>
              <span className="box-title">RACE-SPEC BIG BRAKE KIT</span>
            </div>
            <div className="box-image-container">
              <img src="/img/hero_brakes.png" alt="Race Brakes" className="box-img" />
            </div>
            <div className="box-stats">8-PISTON • 420MM</div>
          </div>
          <div className="chat-box box-4" onClick={() => handleCardClick(4)}>
            <div className="box-header">
              <span className="box-num">04</span>
              <span className="box-title">TWIN 94MM TURBOS</span>
            </div>
            <div className="box-image-container">
              <img src="/img/suspension.png" alt="Twin Turbos" className="box-img" />
            </div>
            <div className="box-stats">45 PSI • TITANIUM</div>
          </div>
          <div className="chat-box box-5" onClick={() => handleCardClick(5)}>
            <div className="box-header">
              <span className="box-num">05</span>
              <span className="box-title">GT3 CARBON WING AERO</span>
            </div>
            <div className="box-image-container">
              <img src="/img/comfort.png" alt="Aero Wing" className="box-img" />
            </div>
            <div className="box-stats">1200KG • DOWNFORCE</div>
          </div>
        </div>

      </div>

      <div className="scroll-indicator">
        <div className="mouse"></div>
        <span>SCROLL</span>
      </div>
    </section>
  );
}
