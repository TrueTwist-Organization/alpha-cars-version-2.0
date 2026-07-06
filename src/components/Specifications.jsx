import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Specifications() {
  const container = useRef();

  useGSAP(() => {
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
  }, { scope: container });

  return (
    <div ref={container}>
      <section className="interior-section split-section reverse" id="specifications" style={{ position: 'relative' }}>
        <div className="section-label" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: 0 }}>SPECIFICATIONS</div>
        <div className="split-content right">
          <h2 className="fade-up-text">EXQUISITE CRAFTSMANSHIP</h2>
          <p className="fade-up-text">The interior of the ALPHA reflects the exterior's C-line motif. Hand-selected leather, carbon fiber, and solid aluminum are meticulously assembled to create an unparalleled luxury experience.</p>
        </div>
        <div className="split-image left">
          <img className="reveal-img" src="/img/interior.png" alt="Interior" />
        </div>
      </section>

      <section className="stats-section">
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
