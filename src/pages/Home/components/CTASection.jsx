import React from 'react';

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <span className="cta-badge">RESEARCH COMMUNITY</span>
        
        <h2 className="cta-title">
          Join us in advancing the Science of<br />
          Market Transparency
        </h2>
        
        <p className="cta-desc">
          We welcome collaboration with researchers, institutions, and organizations working to advance market transparency and economic development.
        </p>
        
        <div className="cta-actions">
          <button className="btn btn-primary">Partner with us</button>
          <button className="btn btn-outline">View Publications</button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
