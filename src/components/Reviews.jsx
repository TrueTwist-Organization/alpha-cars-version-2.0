import React, { useState, useEffect } from 'react';

const reviewsData = [
  {
    text: "We completely stripped the block and threw in a custom twin-turbo setup. The way this chassis handles 2,000+ horsepower without breaking a sweat is absolutely mind-blowing.",
    name: "ALEX STANDAL",
    title: "LEAD TUNER, APEX PERFORMANCE",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    text: "A lot of people think you can't improve on factory perfection. We proved them wrong. Swapped in a forged sequential gearbox and straight-piped the exhaust. The sound alone shatters glass.",
    name: "SOPHIA LAURENT",
    title: "CUSTOM BUILDER & FABRICATOR",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    text: "Tuning the ECU on the Alpha gave us an extra 400whp just on pump gas. Once we switched to E85 and dialed in the aggressive timing, it basically became a street-legal fighter jet.",
    name: "MICHAEL CHANG",
    title: "MASTER ECU CALIBRATOR",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop"
  },
  {
    text: "We ripped out the luxury interior and caged it. Added a carbon widebody kit and aggressive aero. It generates so much downforce now that the suspension had to be entirely rebuilt.",
    name: "ELENA ROSTOVA",
    title: "TRACK DAY ENTHUSIAST",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
  },
  {
    text: "The aftermarket support for this platform is insane. We're running a custom methanol injection kit with fully forged internals. It reliably pulls 8-second quarter miles every single weekend.",
    name: "DAVID STERLING",
    title: "DRAG RACING VETERAN",
    img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop"
  }
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % reviewsData.length);
        setFade(true);
      }, 500); // Wait for fade out
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const review = reviewsData[index];

  return (
    <>
      <section className="review-section" style={{ position: 'relative' }}>
        <div className="grid-bg-dark"></div>
        <div className="section-label">CLIENT REVIEWS</div>
        <div className="review-container fade-up-text" id="review-wrapper" style={{ transition: 'opacity 0.5s ease', opacity: fade ? 1 : 0 }}>
          <div className="quote-icon">"</div>
          <p className="review-text" id="review-text">{review.text}</p>
          <div className="reviewer-info">
            <img src={review.img} alt="Reviewer" className="reviewer-img" id="review-img" />
            <div>
              <h4 className="reviewer-name" id="reviewer-name">{review.name}</h4>
              <span className="reviewer-title" id="reviewer-title">{review.title}</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
