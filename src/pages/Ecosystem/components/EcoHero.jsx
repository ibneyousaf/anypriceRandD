import React from 'react';

const EcoHero = () => {
  return (
    <section className="eco-hero">
      <div className="eco-container">
        <div className="e-header-top">
          <div className="e-header-left">
            <div className="section-badge">
              <span className="badge-line"></span>
              <span className="badge-text">ECOSYSTEM INTEGRATION</span>
            </div>
            <h1 className="e-main-title">
              The Research<br />
              Engine of the<br />
              <span className="text-yellow">AnyPrice Ecosystem</span>
            </h1>
          </div>
          <div className="e-header-right">
            <p className="e-desc">
              AnyPrice R&D functions as the intellectual and technological foundation of the entire AnyPrice ecosystem. Our research, methodologies, and technologies enable every other division to operate with transparency, efficiency, and fairness.
            </p>
            <p className="e-desc">
              This foundational role ensures consistency across the value chain, with standardized pricing approaches informing every stage from initial valuation to final custody.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcoHero;
