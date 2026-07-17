import React from 'react';

export default function Contact() {
  return (
    <>
      <section id="contact" className="contact-section" style={{ position: 'relative' }}>
        <div className="grid-bg-dark"></div>
        <div className="section-label" style={{ padding: '0 0 40px 0' }}>CONTACT</div>
        <div className="contact-container">
          <div className="contact-info slide-right-text">
            <h2>INQUIRE ABOUT<br />OWNERSHIP</h2>
            <p>Experience the ultimate luxury. Contact our exclusive sales team to discuss allocation, bespoke configurations, and private viewing events.</p>
            <div className="contact-details">
              <p><strong>EMAIL:</strong> VIP@ALPHA.COM</p>
              <p><strong>PHONE:</strong> +1 (800) 555-0199</p>
              <p><strong>LOCATION:</strong> MOLSHEIM, FRANCE</p>
            </div>
          </div>
          <div className="contact-form-container slide-right-text">
            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="FULL NAME" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="EMAIL ADDRESS" required />
              </div>
              <div className="form-group">
                <textarea placeholder="YOUR INQUIRY" rows="4" required></textarea>
              </div>
              <button type="submit" className="submit-btn">SUBMIT INQUIRY</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
