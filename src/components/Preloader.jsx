import React, { useEffect } from 'react';
import gsap from 'gsap';
import './Preloader.css';

export default function Preloader({ loading, setLoading }) {
  useEffect(() => {
    if (!loading) return;

    // Show the ALPHA loader for 3 seconds, then fade out
    const timer = setTimeout(() => {
      gsap.to('.simple-loader-container', {
        opacity: 0,
        duration: 1,
        ease: 'power3.inOut',
        onComplete: () => {
          setLoading(false);
        }
      });
    }, 3000);

    return () => clearTimeout(timer);
  }, [loading, setLoading]);

  if (!loading) return null;

  return (
    <div className="simple-loader-container" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      background: '#0a0a0c',
      zIndex: 999999,
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <div className="alpha-loader"></div>
    </div>
  );
}
