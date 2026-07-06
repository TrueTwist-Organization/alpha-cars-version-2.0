import React, { useEffect } from 'react';

export default function LegalPage({ pageId, setRoute }) {
  useEffect(() => {
    const el = document.querySelector('.legal-overlay-container');
    if (el) el.scrollTop = 0;
  }, [pageId]);

  const getContent = () => {
    switch (pageId) {
      case 'terms':
        return {
          title: "TERMS & CONDITIONS",
          subtitle: "ALPHA HYPERCARS LEGAL FRAMEWORK",
          content: [
            {
              section: "01. Acceptance of Terms",
              text: "Welcome to ALPHA AUTOMOBILES. By accessing, browsing, or using this digital platform, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. These terms govern all allocations, bespoke commissions, and digital interactions."
            },
            {
              section: "02. Bespoke Commissions & Allocations",
              text: "All custom vehicle configurations, bespoke material allocations, and private viewing event requests made through this website are invitations to treat. Final acquisition contracts are executed exclusively through authorized corporate sales officers in Molsheim, France."
            },
            {
              section: "03. Intellectual Property Rights",
              text: "The design architecture, W16 engine blueprints, aerodynamic simulations, and digital media displayed on this site are the exclusive intellectual property of ALPHA AUTOMOBILES S.A.S. Unauthorized duplication, modification, or distribution is strictly prohibited."
            },
            {
              section: "04. Cookie Policy",
              text: "We utilize cookies to deliver an optimized and customized user experience. By interacting with this platform, you agree to our use of tracking technologies in compliance with global luxury privacy regulations."
            }
          ]
        };
      case 'privacy':
        return {
          title: "PRIVACY POLICY",
          subtitle: "HIGH-SECURITY DATA PROTECTION STEWARDSHIP",
          content: [
            {
              section: "01. Collection of Bespoke Customer Information",
              text: "We collect only highly essential personal information during private allocations, VIP inquiries, and customization sessions. This data is gathered using encrypted luxury-grade security protocols with your explicit consent."
            },
            {
              section: "02. Secure Data Utilization & Protection",
              text: "Your configuration preferences, bespoke material choices, and contact details are utilized solely to personalize your ownership journey. We enforce military-grade encryption to protect client databases from unauthorized access."
            },
            {
              section: "03. NDA & Zero-Share Client Guarantee",
              text: "In accordance with elite automotive standards, ALPHA AUTOMOBILES maintains absolute confidentiality. We do not disclose, rent, or distribute client identity records to third parties unless required by strict legal mandates."
            }
          ]
        };
      case 'legal':
        return {
          title: "LEGAL NOTICE",
          subtitle: "ALPHA AUTOMOBILES S.A.S. CORPORATE DISCLOSURE",
          content: [
            {
              section: "Corporate Information",
              text: "ALPHA AUTOMOBILES S.A.S. is a registered French corporation. Head office: 1 Alpha Way, Molsheim, France. Capital stock: €500,000,000. Registered in the Commercial and Corporate Registry under registration number 987 654 321."
            },
            {
              section: "VAT Identification",
              text: "EU VAT Number: FR 99 987 654 321. Representative: Executive Board of ALPHA AUTOMOBILES S.A.S."
            },
            {
              section: "Liability Disclaimer",
              text: "The specifications, performance calculations, and design options shown are subject to regular updates and custom engineering adjustments. ALPHA AUTOMOBILES assumes no liability for current absolute completeness."
            }
          ]
        };
      case 'disclaimer':
        return {
          title: "LEGAL DISCLAIMER",
          subtitle: "PERFORMANCE EXPECTATIONS & PROTOTYPE NOTICE",
          content: [
            {
              section: "01. Hypercar Performance Calculations",
              text: "All performance numbers (acceleration, top speed, track lap times, drag coefficients) presented on this website are engineering simulations or closed-track prototype measurements. Production models may vary depending on bespoke client setups."
            },
            {
              section: "02. Bespoke Paint & Material Representation",
              text: "Digital renderings of carbon fiber weaves, anodized titanium highlights, and custom bespoke exterior colors are simulations. Actual materials delivered undergo meticulous physical validation with client coordination."
            },
            {
              section: "03. Third-Party Web Links",
              text: "This platform may contain links to external luxury events, lifestyle partners, and racing chronicles. ALPHA is not responsible for the content, privacy settings, or functionality of external systems."
            }
          ]
        };
      default:
        return {
          title: "PAGE NOT FOUND",
          subtitle: "ERROR CODE 404",
          content: [
            {
              section: "System Notice",
              text: "The luxury catalog page you are searching for does not exist or has been relocated to a private collector server."
            }
          ]
        };
    }
  };

  const data = getContent();

  return (
    <div className="legal-overlay-container" style={{ 
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      overflowY: 'auto',
      zIndex: 99999,
      backgroundColor: '#050505', 
      backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(200, 16, 46, 0.08) 0%, transparent 60%), radial-gradient(circle at 10% 80%, rgba(255, 255, 255, 0.03) 0%, transparent 40%)',
      color: '#fff', 
      padding: '120px 5% 80px 5%',
      fontFamily: 'var(--body-font), sans-serif',
      overflowX: 'hidden'
    }}>
      {/* Aesthetic Top Ambient Line */}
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
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-legal {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}} />

      <div className="animate-legal" style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Back Button */}
        <button 
          onClick={() => {
            window.location.hash = '#legal';
          }}
          style={{
            background: 'none',
            border: '1px solid rgba(255,255,255,0.1)',
            color: '#aaa',
            padding: '12px 28px',
            cursor: 'pointer',
            marginBottom: '60px',
            fontSize: '11px',
            fontFamily: 'var(--body-font)',
            letterSpacing: '3px',
            borderRadius: '50px',
            transition: 'all 0.3s ease',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px'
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
          <span>←</span> RETURN TO GALLERY
        </button>

        {/* Title Header Block */}
        <div style={{ marginBottom: '60px' }}>
          <span style={{
            fontSize: '11px',
            color: 'var(--accent-color)',
            letterSpacing: '5px',
            fontFamily: 'var(--heading-font)',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '10px'
          }}>
            {data.subtitle}
          </span>
          <h1 style={{ 
            fontSize: 'clamp(28px, 4vw, 44px)', 
            fontFamily: 'var(--heading-font)',
            letterSpacing: '6px', 
            fontWeight: 'normal',
            margin: '0 0 15px 0',
            textTransform: 'uppercase'
          }}>
            {data.title}
          </h1>
          <div style={{ width: '80px', height: '2px', backgroundColor: 'var(--accent-color)' }} />
        </div>

        {/* Legal Clauses Card Layout */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
          {data.content.map((clause, i) => (
            <div 
              key={i} 
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.01) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '8px',
                padding: '35px',
                transition: 'border-color 0.3s ease',
                backdropFilter: 'blur(10px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(200, 16, 46, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
              }}
            >
              <h3 style={{
                fontFamily: 'var(--heading-font)',
                fontSize: '16px',
                letterSpacing: '3px',
                color: '#fff',
                marginBottom: '15px',
                textTransform: 'uppercase'
              }}>
                {clause.section}
              </h3>
              <p style={{
                fontFamily: 'var(--body-font)',
                fontSize: '14px',
                color: '#bbb',
                lineHeight: '1.8',
                margin: 0
              }}>
                {clause.text}
              </p>
            </div>
          ))}
        </div>

        {/* Corporate Legal Footer */}
        <div style={{
          marginTop: '60px',
          borderTop: '1px solid rgba(255, 255, 255, 0.05)',
          paddingTop: '30px',
          textAlign: 'center',
          color: '#555',
          fontSize: '10px',
          letterSpacing: '2px'
        }}>
          &copy; {new Date().getFullYear()} ALPHA AUTOMOBILES S.A.S. ALL SYSTEMS ACTIVE.
        </div>
      </div>
    </div>
  );
}
