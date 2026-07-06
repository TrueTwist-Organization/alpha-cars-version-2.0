import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Statement() {
  useGSAP(() => {
    // Statement Text Mask Reveal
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
          }
        }
      );
    });
  });

  return (
    <>
      <section className="statement-section" id="about">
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
