import React from 'react';

const HeroLeft = () => {
  return (
    <div className="hero-left">
      <div className="division-badge">
        <span className="badge-line"></span>
        <span className="badge-text">RESEARCH & TECHNOLOGY DIVISION</span>
      </div>
      
      <h1 className="hero-title">
        Challenging the <span className="text-yellow">Global Pricing</span> Status Quo with Research
      </h1>
      
      <p className="hero-description">
        AnyPrice R&D LLC is a non-profit research institute dedicated to exposing pricing manipulation and developing transparent methodologies that challenge how elites, governments, and institutions control the perceived value of assets worldwide.
      </p>
      
      <div className="hero-actions">
        <button className="btn btn-primary">Explore Research</button>
        <button className="btn btn-outline">Partner With Us</button>
      </div>
      
      <div className="hero-stats">
        <div className="stat-item">
          <h3 className="stat-number">4</h3>
          <p className="stat-label">CORE RESEARCH DOMAINS</p>
        </div>
        <div className="stat-item">
          <h3 className="stat-number">47+</h3>
          <p className="stat-label">GLOBAL MARKETS</p>
        </div>
        <div className="stat-item">
          <h3 className="stat-number">38+</h3>
          <p className="stat-label">PUBLICATIONS</p>
        </div>
        <div className="stat-item">
          <h3 className="stat-number">5</h3>
          <p className="stat-label">ECOSYSTEM DIVISIONS</p>
        </div>
      </div>
    </div>
  );
};

export default HeroLeft;
