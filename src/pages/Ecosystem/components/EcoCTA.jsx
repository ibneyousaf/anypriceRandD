import React from 'react';

const EcoCTA = () => {
  return (
    <section className="eco-cta-section">
      <div className="eco-cta-container">
        <span className="cta-badge">ECOSYSTEM FOUNDATION</span>
        <h2 className="cta-title">
          Building the <span className="text-yellow">Infrastructure</span> for Global Markets
        </h2>
        <p className="cta-desc">
          Our research and technologies form the backbone of transparent pricing across the entire AnyPrice ecosystem and beyond.
        </p>
        <div className="cta-actions">
          <button className="btn btn-primary">Explore Research</button>
          <button className="btn btn-outline">Partner With Us</button>
        </div>
      </div>
    </section>
  );
};

export default EcoCTA;
