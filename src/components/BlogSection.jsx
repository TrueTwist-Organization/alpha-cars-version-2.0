import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const blogs = [
  {
    id: 1,
    date: "JULY 02, 2026",
    title: "TWIN-TURBO KIT SECRETS",
    desc: "Extracting 2,500 HP safely. A deep dive into custom billet blocks, forged internals, and high-boost applications.",
    img: "/img/blog1.png",
    hash: "#blog-1"
  },
  {
    id: 2,
    date: "JUNE 15, 2026",
    title: "AERO WIDEBODY REVEAL",
    desc: "Cutting into the factory carbon chassis to fit the most aggressive, track-focused widebody kit ever designed for the Alpha.",
    img: "/img/blog2.png",
    hash: "#blog-2"
  },
  {
    id: 3,
    date: "MAY 28, 2026",
    title: "ECU TUNING MASTERY",
    desc: "Pushing beyond factory limits. How custom mapping, telemetry data, and E85 fuel transform the Alpha into a drag strip monster.",
    img: "/img/interior.png",
    hash: "#blog-3"
  }
];

export default function BlogSection() {
  useGSAP(() => {
    const cards = gsap.utils.toArray('.blog-card');
    
    // Create a timeline triggered when the cards container comes into view
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.blog-cards-container',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
      }
    });

    // Set initial states
    gsap.set(cards[0], { x: -150, opacity: 0 });
    gsap.set(cards[1], { y: 100, scale: 0.9, opacity: 0 });
    gsap.set(cards[2], { x: 150, rotation: 5, opacity: 0 });

    // Animate them sequentially (one after another)
    tl.to(cards[0], { x: 0, opacity: 1, duration: 1.0, ease: 'power3.out' })
      .to(cards[1], { y: 0, scale: 1, opacity: 1, duration: 1.0, ease: 'power3.out' }, "-=0.5") // Starts 0.5s before previous finishes
      .to(cards[2], { x: 0, rotation: 0, opacity: 1, duration: 1.0, ease: 'power3.out' }, "-=0.5");

  }, []);

  const handleBlogClick = () => {
    // Save scroll position so user returns to the exact journal section
    sessionStorage.setItem('returnScrollPos', window.scrollY);
  };

  return (
    <>
      <section className="blog-section" id="journal" style={{
        padding: '120px 5%',
        background: '#0a0a0a',
        position: 'relative'
      }}>
        <div className="section-label" style={{ padding: '0 0 40px 0' }}>THE JOURNAL</div>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ marginBottom: '60px', textAlign: 'center' }}>
            <h2 style={{
              fontFamily: 'var(--heading-font)',
              fontSize: 'clamp(28px, 4vw, 44px)',
              letterSpacing: '6px',
              fontWeight: 'normal',
              textTransform: 'uppercase',
              color: '#fff',
              margin: '0 0 15px 0'
            }}>
              LATEST STORIES
            </h2>
            <div style={{ width: '60px', height: '2px', backgroundColor: 'var(--accent-color)', margin: '0 auto' }} />
          </div>

          <div className="blog-cards-container" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '40px'
          }}>
            {blogs.map((blog) => (
              <a
                href={blog.hash}
                onClick={handleBlogClick}
                key={blog.id}
                className="blog-card"
                style={{
                  textDecoration: 'none',
                  color: '#fff',
                  background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.01) 100%)',
                  border: '1px solid rgba(255, 255, 255, 0.04)',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease, box-shadow 0.4s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.borderColor = 'rgba(200, 16, 46, 0.3)';
                  e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.5), 0 0 30px rgba(200, 16, 46, 0.05)';
                  e.currentTarget.querySelector('.blog-img').style.transform = 'scale(1.05)';
                  e.currentTarget.querySelector('.blog-title').style.color = 'var(--accent-color)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.querySelector('.blog-img').style.transform = 'scale(1)';
                  e.currentTarget.querySelector('.blog-title').style.color = '#fff';
                }}
              >
                {/* Image Container */}
                <div style={{ width: '100%', height: '240px', overflow: 'hidden', position: 'relative' }}>
                  <img
                    className="blog-img"
                    src={blog.img}
                    alt={blog.title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                  />
                  <div style={{
                    position: 'absolute',
                    bottom: '15px',
                    left: '15px',
                    backgroundColor: 'rgba(0, 0, 0, 0.75)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    padding: '6px 12px',
                    fontSize: '10px',
                    letterSpacing: '2px',
                    color: 'var(--accent-color)',
                    borderRadius: '4px',
                    fontFamily: 'var(--heading-font)'
                  }}>
                    {blog.date}
                  </div>
                </div>

                {/* Content Block */}
                <div style={{ padding: '30px', flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h3 className="blog-title" style={{
                      fontFamily: 'var(--heading-font)',
                      fontSize: '18px',
                      letterSpacing: '2px',
                      lineHeight: '1.4',
                      marginBottom: '15px',
                      transition: 'color 0.3s ease',
                      fontWeight: 'normal'
                    }}>
                      {blog.title}
                    </h3>
                    <p style={{
                      color: '#888',
                      fontSize: '13px',
                      lineHeight: '1.6',
                      fontFamily: 'var(--body-font)',
                      marginBottom: '20px'
                    }}>
                      {blog.desc}
                    </p>
                  </div>

                  <span style={{
                    fontSize: '11px',
                    letterSpacing: '2px',
                    color: '#fff',
                    textTransform: 'uppercase',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    borderBottom: '1px solid rgba(255,255,255,0.1)',
                    paddingBottom: '3px',
                    alignSelf: 'flex-start'
                  }}>
                    READ ARTICLE <span>→</span>
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
