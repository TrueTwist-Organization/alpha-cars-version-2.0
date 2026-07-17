import React, { useRef, useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import videoFile from '../assets/scroll_video_clean.mp4';

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ videoRef }) {
  const localVideoRef = useRef(null);
  const activeVideoRef = videoRef || localVideoRef;
  const containerRef = useRef(null);
  // Sound handled globally in App.jsx

  useGSAP(() => {
    const video = activeVideoRef.current;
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
      }, "-=1.0");

    let targetTime = 0;
    let actualTime = 0;
    let duration = video.duration || 0;
    let rafId = null;
    let lastSeekTime = 0;

    const updateVideo = () => {
      const now = performance.now();
      const timeSinceLastSeek = now - lastSeekTime;

      // Smoothly interpolate actualTime towards targetTime from window
      const target = window.heroVideoTargetTime !== undefined ? window.heroVideoTargetTime : targetTime;
      const ease = 0.12;
      actualTime += (target - actualTime) * ease;

      // Robust check to update duration if it was NaN or 0 initially
      if (!duration || isNaN(duration)) {
        if (video.duration && !isNaN(video.duration)) {
          duration = video.duration;
          window.heroVideoDuration = duration;
        }
      }

      if (timeSinceLastSeek > 33) {
        const currentDuration = duration || video.duration || 0;
        if (currentDuration && !isNaN(currentDuration) && !video.seeking) {
          if (Math.abs(video.currentTime - actualTime) > 0.01) {
            video.currentTime = actualTime;
            lastSeekTime = now;
          }
        }
      }

      rafId = requestAnimationFrame(updateVideo);
    };

    const handleMetadata = () => {
      if (video.duration && !isNaN(video.duration)) {
        duration = video.duration;
        window.heroVideoDuration = duration;
      }
    };

    video.addEventListener('loadedmetadata', handleMetadata);
    video.addEventListener('durationchange', handleMetadata);

    if (video.readyState >= 1) {
      handleMetadata();
    }

    rafId = requestAnimationFrame(updateVideo);

    return () => {
      video.removeEventListener('loadedmetadata', handleMetadata);
      video.removeEventListener('durationchange', handleMetadata);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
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
      <div className="grid-bg-dark"></div>

      {/* Light Overlay to keep the screen white until cars exit */}
      <div className="hero-white-overlay">
        <div className="hero-layout" style={{ background: '#ffffff', pointerEvents: 'none' }}>
        </div>
      </div>

      <div className="hero-layout">
        {/* Center Column */}
        <div className="center-column" style={{ width: '100%' }}>
          <div className="mobile-hero-tagline">
            <p>MODIFIED BEYOND EXPECTATIONS</p>
          </div>
          <div className="hero-video-frame">
            <div className="vignette"></div>
            <video
              ref={activeVideoRef}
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
      </div>

      <div className="scroll-indicator">
        <div className="mouse"></div>
        <span>SCROLL</span>
      </div>
    </section>
  );
}
