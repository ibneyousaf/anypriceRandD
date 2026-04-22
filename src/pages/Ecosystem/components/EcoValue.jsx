import React from 'react';

const EcoValue = () => {
  return (
    <section className="eco-value bg-offwhite">
      <div className="eco-container value-container">
        <div className="value-left">
          <div className="section-badge">
            <span className="badge-line"></span>
            <span className="badge-text">CORE VALUE</span>
          </div>
          <h2 className="structure-title">
            Standardized Pricing<br />
            <span className="text-yellow">Across the Value Chain</span>
          </h2>
          <p className="structure-desc">
            By centralizing pricing research and methodology development within AnyPrice R&D, the entire ecosystem benefits from consistent, defensible, and transparent pricing approaches at every stage of the commodity lifecycle.
          </p>
        </div>
        
        <div className="value-right">
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-num">100%</span>
              <span className="stat-label">ECOSYSTEM INTEGRATION</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">5</span>
              <span className="stat-label">SUPPORTED DIVISIONS</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">47+</span>
              <span className="stat-label">GLOBAL MARKETS</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">1</span>
              <span className="stat-label">UNIFIED METHODOLOGY</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcoValue;
