import React from 'react';

const EcosystemSection = () => {
  return (
    <section className="eco-section">
      <div className="eco-container">
        <div className="eco-left">
          <div className="section-badge">
            <span className="badge-line"></span>
            <span className="badge-text">ECOSYSTEM ROLE</span>
          </div>
          <h2 className="eco-title">
            The Research Engine of the <br />
            <span className="text-yellow">AnyPrice Ecosystem</span>
          </h2>
          <p className="eco-desc">
            AnyPrice R&D provides the intellectual and technological foundation that powers the entire AnyPrice ecosystem. Our research and tools are deployed across five interconnected divisions, each serving a distinct function in global market infrastructure.
          </p>
        </div>
        
        <div className="eco-right">
          <div className="eco-table">
            <div className="table-header">
              <span className="th-small">RESEARCH FOUNDATION</span>
              <span className="th-large">AnyPrice R&D LLC</span>
            </div>
            
            <div className="table-grid">
              <div className="table-cell">
                <span className="cell-title">ANYPRICE LLC</span>
                <p className="cell-desc">Strategic governance and ecosystem leadership</p>
              </div>
              <div className="table-cell">
                <span className="cell-title">ANYPRICE RTV LLC</span>
                <p className="cell-desc">Verification and testing infrastructure</p>
              </div>
              <div className="table-cell">
                <span className="cell-title">ANYPRICE CAPITAL</span>
                <p className="cell-desc">Buying and selling marketplace</p>
              </div>
              <div className="table-cell">
                <span className="cell-title">ANYPRICE TLS</span>
                <p className="cell-desc">Logistics and storage infrastructure</p>
              </div>
            </div>
            
            <div className="table-footer">
              <span className="cell-title">ANYPRICE TRUST</span>
              <p className="cell-desc">Legal asset custody and transaction security</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcosystemSection;
