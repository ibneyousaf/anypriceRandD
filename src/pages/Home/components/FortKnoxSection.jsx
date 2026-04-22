import React from 'react';

const FortKnoxSection = () => {
  return (
    <section className="fort-section">
      <div className="fort-container">
        <div className="fort-left">
          <div className="section-badge">
            <span className="badge-line"></span>
            <span className="badge-text">RESEARCH & TECHNOLOGY DIVISION</span>
          </div>
          <h2 className="section-title">
            Transparency vs <span className="text-yellow">Fort Knox</span>
          </h2>
          <div className="fort-text-block">
            <p className="mission-text">
              AnyPrice aims to become the world's largest rare earth metals custodian — with a radical difference. While Fort Knox operates on lies, promises, and threats if you dare challenge their authority, AnyPrice commits to ultimate transparency.
            </p>
            <p className="mission-text">
              <strong>Our goal: Send custodied reserves to space where no one can access them.</strong> Not hidden in government vaults behind closed doors, but in orbit — verifiable, trackable, and beyond the reach of any single authority.
            </p>
            <p className="mission-text">
              This is about giving power back to the people. A new currency. A new world order.
            </p>
          </div>
        </div>
        
        <div className="fort-right">
          <div className="comparison-box">
            <div className="comparison-part">
              <span className="example-badge">TRADITIONAL MODEL</span>
              <h4 className="comp-title">Fort Knox Approach</h4>
              <ul className="comp-list negative-list">
                <li><span className="list-icon">×</span> Secretive operations</li>
                <li><span className="list-icon">×</span> Unverifiable claims</li>
                <li><span className="list-icon">×</span> Threat-based authority</li>
                <li><span className="list-icon">×</span> Government-controlled access</li>
              </ul>
            </div>
            
            <div className="comp-divider"></div>
            
            <div className="comparison-part">
              <span className="example-badge">ANYPRICE VISION</span>
              <h4 className="comp-title">Space Custody Model</h4>
              <ul className="comp-list positive-list">
                <li><span className="list-icon text-yellow">✓</span> Complete transparency</li>
                <li><span className="list-icon text-yellow">✓</span> Publicly verifiable reserves</li>
                <li><span className="list-icon text-yellow">✓</span> Beyond government reach</li>
                <li><span className="list-icon text-yellow">✓</span> Power returned to people</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FortKnoxSection;
