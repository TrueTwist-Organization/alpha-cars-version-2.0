import React, { useEffect } from 'react';

const blogsData = {
  '1': {
    title: "TWIN-TURBO KIT SECRETS",
    date: "JULY 02, 2026",
    subtitle: "CUSTOM BILLET BLOCKS AND FORGED INTERNALS",
    img: "/img/blog1.png",
    paragraphs: [
      "When factory limits aren't enough, you have to look deeper. The Alpha Supercar is an engineering marvel, but to extract 2,500 horsepower safely, we had to completely rethink the internal architecture. We started by ditching the factory block in favor of a custom 5-axis CNC machined billet aluminum block.",
      "The forged connecting rods and custom pistons were designed to withstand extreme cylinder pressures from the new twin 94mm turbochargers. We fabricated custom titanium manifolds to ensure maximum exhaust flow without heat soaking the engine bay.",
      "The result is a relentless, aggressive power delivery that snaps your neck back the moment you hit the throttle. It's not just about peak numbers; it's about building a bulletproof foundation that can handle high-boost applications all day at the track."
    ],
    stats: [
      { name: "POWER output", val: "2,500+ HP" },
      { name: "TURBO SETUP", val: "TWIN 94MM" },
      { name: "ENGINE BLOCK", val: "BILLET ALUMINUM" },
      { name: "INTERNALS", val: "FULLY FORGED" }
    ]
  },
  '2': {
    title: "AERO WIDEBODY REVEAL",
    date: "JUNE 15, 2026",
    subtitle: "AGGRESSIVE TRACK-FOCUSED WIDEBODY KIT",
    img: "/img/blog2.png",
    paragraphs: [
      "There is a certain taboo around cutting into the pristine factory carbon fiber of a hypercar, but to build a true time-attack monster, sacrifices must be made. We took an angle grinder to the Alpha's rear quarter panels to fit the most aggressive widebody kit ever designed.",
      "The new stance adds a massive 120mm to the overall width of the car, allowing us to fit custom 3-piece forged wheels wrapped in super-sticky racing slicks. But it's not just about looks. The entire aero package is highly functional.",
      "A gigantic dual-element GT3-style carbon wing was mounted directly to the chassis, generating over 1,200 kg of downforce at 250 km/h. Combined with the massive front splitter and aggressive canards, this car stays glued to the tarmac under cornering loads that would break traction on the factory setup."
    ],
    stats: [
      { name: "ADDED WIDTH", val: "+120 MM" },
      { name: "DOWNFORCE", val: "1,200 KG @ 250KM/H" },
      { name: "REAR WING", val: "DUAL ELEMENT GT3" },
      { name: "BODY MATERIAL", val: "DRY CARBON FIBER" }
    ]
  },
  '3': {
    title: "ECU TUNING MASTERY",
    date: "MAY 28, 2026",
    subtitle: "CALIBRATING FOR E85 AND TELEMETRY DATA",
    img: "/img/interior.png",
    paragraphs: [
      "Hardware is only half the battle when building a modified car. To truly unlock the potential of the Alpha, we had to throw out the factory ECU and wire in a completely standalone Motec M150 management system. This gave us total control over every engine parameter.",
      "We drained the standard pump gas and recalibrated the entire fuel system for E85 ethanol. Because E85 burns much cooler and has a higher octane rating, we were able to run significantly more aggressive ignition timing and crank the boost up by another 15 PSI.",
      "The telemetry data speaks for itself. The car now reliably pulls 8.2-second quarter miles at the drag strip every single weekend without breaking a sweat. It's a testament to the fact that with the right tuning, the Alpha platform is a completely different beast."
    ],
    stats: [
      { name: "ENGINE MAPPING", val: "CUSTOM MOTEC M150" },
      { name: "FUEL TYPE", val: "E85 ETHANOL" },
      { name: "1/4 MILE TIME", val: "8.2 SECONDS" },
      { name: "ADDED BOOST", val: "+15 PSI" }
    ]
  }
};

export default function BlogPage({ blogId, setRoute }) {
  useEffect(() => {
    const el = document.querySelector('.blog-overlay-container');
    if (el) el.scrollTop = 0;
  }, [blogId]);

  const blog = blogsData[blogId] || blogsData['1'];

  return (
    <div className="blog-overlay-container" style={{ 
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      overflowY: 'auto',
      zIndex: 99999,
      backgroundColor: '#050505',
      backgroundImage: 'radial-gradient(circle at 10% 20%, rgba(200, 16, 46, 0.05) 0%, transparent 60%)',
      color: '#fff', 
      paddingBottom: '100px',
      fontFamily: 'var(--body-font), sans-serif',
      overflowX: 'hidden'
    }}>
      {/* Top Border Line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '4px',
        background: 'linear-gradient(90deg, transparent, var(--accent-color), transparent)',
        opacity: 0.8
      }} />

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-blog {
          animation: fadeSlideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />

      {/* Cinematic Banner Image */}
      <div style={{
        width: '100%',
        height: '55vh',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)'
      }}>
        <img 
          src={blog.img} 
          alt={blog.title} 
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover'
          }}
        />
        {/* Cinematic Darkness Vignette Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(180deg, rgba(0,0,0,0.4) 0%, rgba(5,5,5,1) 100%)'
        }} />

        {/* Back Button inside image wrapper */}
        <div style={{
          position: 'absolute',
          top: '40px',
          left: '5%',
          zIndex: 10
        }}>
          <button 
            onClick={() => {
              window.location.hash = '#blog';
            }}
            style={{
              background: 'rgba(0,0,0,0.6)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#aaa',
              padding: '12px 28px',
              cursor: 'pointer',
              fontSize: '11px',
              letterSpacing: '3px',
              borderRadius: '50px',
              transition: 'all 0.3s ease',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              backdropFilter: 'blur(5px)'
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = 'var(--accent-color)';
              e.target.style.color = '#fff';
              e.target.style.transform = 'translateX(-3px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = 'rgba(255,255,255,0.1)';
              e.target.style.color = '#aaa';
              e.target.style.transform = 'none';
            }}
          >
            <span>←</span> BACK TO GALLERY
          </button>
        </div>
      </div>

      {/* Main Blog Core Layout */}
      <div className="animate-blog" style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '60px 5% 0 5%',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '60px'
      }}>
        {/* Left Side: Editorial Content */}
        <div style={{ gridColumn: 'span 2' }}>
          <div style={{ marginBottom: '40px' }}>
            <span style={{
              fontSize: '11px',
              color: 'var(--accent-color)',
              letterSpacing: '4px',
              fontFamily: 'var(--heading-font)',
              display: 'block',
              marginBottom: '8px'
            }}>
              {blog.date} &bull; {blog.subtitle}
            </span>
            <h1 style={{
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontFamily: 'var(--heading-font)',
              letterSpacing: '4px',
              lineHeight: '1.2',
              fontWeight: 'normal',
              textTransform: 'uppercase',
              margin: '0 0 20px 0'
            }}>
              {blog.title}
            </h1>
            <div style={{ width: '80px', height: '2px', backgroundColor: 'var(--accent-color)' }} />
          </div>

          <div style={{
            color: '#ccc',
            lineHeight: '1.9',
            fontSize: '16px',
            fontFamily: 'var(--body-font)'
          }}>
            {blog.paragraphs.map((para, i) => (
              <p key={i} style={{ marginBottom: '30px', textAlign: 'justify' }}>{para}</p>
            ))}
          </div>
        </div>

        {/* Right Side: Car Specs Card Info */}
        <div style={{ alignSelf: 'start' }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.01) 100%)',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            borderRadius: '8px',
            padding: '30px',
            backdropFilter: 'blur(10px)'
          }}>
            <h3 style={{
              fontFamily: 'var(--heading-font)',
              fontSize: '14px',
              letterSpacing: '3px',
              color: '#fff',
              borderBottom: '1px solid rgba(255,255,255,0.06)',
              paddingBottom: '15px',
              marginBottom: '20px',
              textTransform: 'uppercase'
            }}>
              VEHICLE SPEC SHEET
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {blog.stats.map((stat, i) => (
                <div key={i} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  borderBottom: '1px solid rgba(255,255,255,0.02)',
                  paddingBottom: '8px'
                }}>
                  <span style={{
                    fontSize: '11px',
                    color: '#666',
                    textTransform: 'uppercase',
                    letterSpacing: '1px'
                  }}>
                    {stat.name}
                  </span>
                  <span style={{
                    fontSize: '13px',
                    color: '#fff',
                    fontWeight: 'bold',
                    letterSpacing: '1px'
                  }}>
                    {stat.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer copyright */}
      <div style={{
        marginTop: '100px',
        textAlign: 'center',
        color: '#333',
        fontSize: '10px',
        letterSpacing: '2px'
      }}>
        <p style={{ margin: '0 0 8px 0' }}>
          &copy; {new Date().getFullYear()} ALPHA AUTOMOBILES S.A.S. ALL RIGHTS RESERVED.
        </p>
        <p style={{ color: '#555', fontSize: '9px', letterSpacing: '1px', textTransform: 'uppercase', margin: 0 }}>
          Designed By <a href="https://truetwist.in/" target="_blank" rel="noopener noreferrer" style={{ color: '#555', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'} onMouseLeave={(e) => e.target.style.color = '#555'}>Truetwist</a>
          &nbsp;&bull;&nbsp;
          Marketing By <a href="https://369network.com/" target="_blank" rel="noopener noreferrer" style={{ color: '#555', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color = 'var(--accent-color)'} onMouseLeave={(e) => e.target.style.color = '#555'}>369 Network</a>
        </p>
      </div>
    </div>
  );
}
