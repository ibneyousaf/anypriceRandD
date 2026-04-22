import React from 'react';

const ChallengeSection = () => {
  const caseStudies = [
    {
      id: "01",
      title: "Stock Valuations",
      description: "Financial media declares companies worth $2,000 per share when they have no real underlying value. Who verifies these claims? Who audits the methodology?",
      italicText: "AnyPrice challenges institutional stock pricing narratives through independent valuation research."
    },
    {
      id: "02",
      title: "Gold Standard Manipulation",
      description: "Governments mandated gold surrender in exchange for fiat, then nearly doubled gold's price. Who decided this? Based on what data? Why were people compliant?",
      italicText: "We investigate historical pricing manipulation and publish findings on governmental control mechanisms."
    },
    {
      id: "03",
      title: "Californium Pricing",
      description: "Sources claim Californium runs $27,000,000 per gram. Where does this number come from? What methodology? Who verified it?",
      italicText: "AnyPrice demands transparent pricing methodologies for rare earth metals and challenges arbitrary valuations."
    }
  ];

  return (
    <section className="challenge-section">
      <div className="challenge-container">
        <div className="challenge-header">
          <div className="section-badge center-badge">
            <span className="badge-line"></span>
            <span className="badge-text">WHAT WE CHALLENGE</span>
            <span className="badge-line"></span>
          </div>
          <h2 className="section-title text-center">
            Questioning <span className="text-yellow">Authority</span> on Pricing
          </h2>
        </div>
        
        <div className="case-studies-grid">
          {caseStudies.map((study) => (
            <div className="case-card" key={study.id}>
              <span className="case-number">CASE STUDY {study.id}</span>
              <h3 className="case-title">{study.title}</h3>
              <p className="case-desc">{study.description}</p>
              <p className="case-italic">{study.italicText}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChallengeSection;
