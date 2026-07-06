import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Journey() {
  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".image-showcase",
        start: "top 50%", // Triggers exactly at 50% viewport scroll
        toggleActions: "play none none reverse"
      }
    });

    // 1. Hide image and content initially
    tl.set(['.showcase-img-wrapper', '.showcase-content'], {
      opacity: 0
    });

    // 2. Set curtain to cover the screen initially
    tl.set('.journey-full-curtain', {
      y: '0%'
    });

    // 3. Make background image and text container visible under the curtain
    tl.set(['.showcase-img-wrapper', '.showcase-content'], {
      opacity: 1
    });

    // 4. Slide the curtain down and out to the bottom to reveal the section
    tl.to('.journey-full-curtain', {
      y: '100%',
      duration: 1.0,
      ease: 'power3.inOut'
    });

    // 5. Staggered zoom-out of image and slide-up of text during reveal
    tl.fromTo('.showcase-img',
      { scale: 1.15 },
      { scale: 1, duration: 1.4, ease: 'power2.out' },
      "-=1.0"
    );

    // 6. Ethereal focus-convergence animation for the title
    tl.fromTo('.showcase-content h2',
      { opacity: 0, letterSpacing: '24px', filter: 'blur(10px)', y: 20 },
      { opacity: 1, letterSpacing: '4px', filter: 'blur(0px)', y: 0, duration: 1.4, ease: 'power3.out' },
      "-=1.1"
    );

    // 7. Smooth fade-in, slide-up, and focus resolve for description
    tl.fromTo('.showcase-content p',
      { opacity: 0, y: 30, filter: 'blur(4px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out' },
      "-=1.2"
    );
  });

  return (
    <>
      <section className="image-showcase" id="journey">
        {/* Full Screen Black Curtain Overlay */}
        <div className="journey-full-curtain"></div>

        <div className="section-label" style={{ position: 'absolute', top: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10, padding: 0 }}>JOURNEY</div>
        <div className="showcase-img-wrapper">
          <img className="showcase-img" src="https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=2070&auto=format&fit=crop" alt="Alpha Detail" />
        </div>
        <div className="showcase-content">
          <h2 className="showcase-text">FORM FOLLOWS PERFORMANCE</h2>
          <p className="showcase-text">Every element of the ALPHA is designed to achieve absolute top performance. From the iconic C-line to the aggressive front grille, nothing is purely aesthetic.</p>
        </div>
      </section>
    </>
  );
}
