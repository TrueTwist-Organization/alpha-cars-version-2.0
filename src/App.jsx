import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import Lenis from '@studio-freight/lenis';

import Preloader from './components/Preloader';
import Header from './components/Header';
import NavOverlay from './components/NavOverlay';
import Intro from './components/Intro';
import ScrollRoad from './components/ScrollRoad';
import Hero from './components/Hero';
import Statement from './components/Statement';
import Journey from './components/Journey';
import Parts from './components/Parts';
import Specifications from './components/Specifications';
import Reviews from './components/Reviews';
import PointillismPortrait from './components/PointillismPortrait';
import BlogSection from './components/BlogSection';
import CarShowcase from './components/CarShowcase';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LegalPage from './components/LegalPage';
import BlogPage from './components/BlogPage';
import FeatureDetailPage from './components/FeatureDetailPage';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

function App() {
  const [navOpen, setNavOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState(window.location.hash);
  const [isMuted, setIsMuted] = useState(true);
  const audioRef = useRef(null);
  const heroVideoRef = useRef(null);

  const handleToggleMute = () => {
    if (audioRef.current) {
      audioRef.current.volume = 1.0;
      if (isMuted) {
        audioRef.current.play()
          .then(() => setIsMuted(false))
          .catch(e => console.log('Audio error:', e));
      } else {
        audioRef.current.pause();
        setIsMuted(true);
      }
    }
  };

  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (!route.startsWith('#legal-') && !route.startsWith('#blog-')) {
      const scrollPos = sessionStorage.getItem('returnScrollPos');
      if (scrollPos) {
        setTimeout(() => {
          window.scrollTo(0, parseInt(scrollPos, 10));
          sessionStorage.removeItem('returnScrollPos');
        }, 80);
      }
    }
  }, [route]);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [loading]);

  useEffect(() => {
    if (route.startsWith('#legal-') || route.startsWith('#blog-')) return;

    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      smoothTouch: true,
      syncTouch: true,
      infinite: false,
    });

    window.lenis = lenis;

    let hasRefreshed = false;
    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      if (!hasRefreshed && e.scroll > 5) {
        ScrollTrigger.refresh();
        hasRefreshed = true;
      }
    });

    // Stop Lenis scrolling if feature detail page overlay is open
    if (route.startsWith('#feature-')) {
      lenis.stop();
    } else {
      lenis.start();
    }

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      window.lenis = null;
      gsap.ticker.remove(tick);
    };
  }, [route]);



  if (route.startsWith('#legal-')) {
    const pageId = route.replace('#legal-', '');
    return <LegalPage pageId={pageId} setRoute={setRoute} />;
  }

  if (route.startsWith('#blog-')) {
    const blogId = route.replace('#blog-', '');
    return <BlogPage blogId={blogId} setRoute={setRoute} />;
  }

  if (loading) {
    return <Preloader loading={loading} setLoading={setLoading} />;
  }

  return (
    <>
      <Header navOpen={navOpen} setNavOpen={setNavOpen} />
      <NavOverlay navOpen={navOpen} setNavOpen={setNavOpen} />

      <main style={{ position: 'relative' }}>
        <div className="intro-hero-wrapper">
          <ScrollRoad videoRef={heroVideoRef} />
          <div className="horizontal-slides">
            <div className="horizontal-slide-item">
              <Intro />
            </div>
            <div className="horizontal-slide-item">
              {/* Empty section for the 3 cyber cars to drive past smoothly without overlapping text */}
            </div>
            <div className="horizontal-slide-item">
              <Hero videoRef={heroVideoRef} />
            </div>
          </div>
        </div>
        <Statement />
        <Journey />
        <CarShowcase />
        <Parts />
        <Specifications />
        <Reviews />
        <PointillismPortrait />
        <BlogSection />
        <Contact />
      </main>
      <Footer />

      {route.startsWith('#feature-') && (
        <FeatureDetailPage featureId={route.replace('#feature-', '')} setRoute={setRoute} />
      )}

      {/* Global audio player for background music */}
      <audio ref={audioRef} src="/prettyjohn1-funk-funky-music_32sec-483398.mp3" loop preload="auto" />

      {/* Globally fixed circular sound toggle button */}
      <button
        onClick={handleToggleMute}
        className="sound-toggle-btn"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          zIndex: 1000,
          background: 'rgba(0,0,0,0.6)',
          border: '1px solid rgba(255,255,255,0.2)',
          color: '#fff',
          width: '50px',
          height: '50px',
          borderRadius: '50%',
          cursor: 'pointer',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          padding: 0
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = 'var(--accent-color)';
          e.currentTarget.style.background = 'rgba(200, 16, 46, 0.3)';
          e.currentTarget.style.transform = 'scale(1.05)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
          e.currentTarget.style.background = 'rgba(0,0,0,0.6)';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        <span style={{ fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {isMuted ? '🔇' : '🔊'}
        </span>
      </button>
    </>
  );
}

export default App;
