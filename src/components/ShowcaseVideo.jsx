import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import videoFile from '../assets/scroll_video_clean.mp4';

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseVideo() {
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  const [isMobile, setIsMobile] = React.useState(window.innerWidth <= 992);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 992);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useGSAP(() => {
    const video = videoRef.current;
    if (!video) return;

    const scrollDistance = isMobile ? "+=1200" : "+=1800";

    const videoTween = gsap.to(video, {
      currentTime: video.duration || 1,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: scrollDistance,
        scrub: 1.2,
        pin: true,
        pinSpacing: true
      }
    });

    const handleMetadata = () => {
      if (video.duration) {
        videoTween.vars.currentTime = video.duration;
        videoTween.invalidate();
      }
    };

    video.addEventListener('loadedmetadata', handleMetadata);
    video.addEventListener('durationchange', handleMetadata);

    if (video.readyState >= 1) {
      handleMetadata();
    }

    // Minor visual triggers for subtitle reveal
    gsap.fromTo('.futuristic-badge-container',
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 60%",
          end: "top 20%",
          scrub: 1
        }
      }
    );

    return () => {
      video.removeEventListener('loadedmetadata', handleMetadata);
      video.removeEventListener('durationchange', handleMetadata);
    };

  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="image-showcase" style={{ background: '#ffffff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div className="grid-bg-light"></div>
      <div className="section-label" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: 0 }}>SHOWCASE</div>

      <div className="hero-video-frame" style={{ width: isMobile ? '95%' : '80%', maxWidth: '1000px', margin: '0 auto', zIndex: 5 }}>
        <video
          ref={videoRef}
          src={videoFile}
          muted
          playsInline
          preload="auto"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        ></video>
      </div>

      <div className="showcase-content" style={{ marginTop: '40px', position: 'relative', zIndex: 10 }}>
        <div className="futuristic-badge-container">
          <div className="badge-dots badge-dots-left"></div>
          <div className="futuristic-badge">
            <div className="badge-chevron badge-chevron-left"></div>
            <div className="badge-card">
              <span className="badge-text-1">Personalize Every Detail,</span>
              <span className="badge-text-2">Drive Your Dream</span>
            </div>
            <div className="badge-chevron badge-chevron-right"></div>
          </div>
          <div className="badge-dots badge-dots-right"></div>
        </div>
      </div>
    </section>
  );
}
