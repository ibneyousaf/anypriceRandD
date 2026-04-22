import React from 'react';

const EcoStructure = () => {
  return (
    <section className="eco-structure bg-offwhite">
      <div className="eco-container structure-container">
        <div className="structure-left">
          <div className="section-badge">
            <span className="badge-line"></span>
            <span className="badge-text">STRUCTURE</span>
          </div>
          <h2 className="structure-title">
            Five Divisions, <span className="text-yellow">One Ecosystem</span>
          </h2>
          <p className="structure-desc">
            While each division within the AnyPrice ecosystem has its specialized function&mdash;verification, trading, logistics, custody&mdash;all depend on the pricing intelligence, methodologies, and technological infrastructure developed by our research institute.
          </p>
        </div>
        
        <div className="structure-right">
          <div className="eco-table">
            <div className="eco-table-header">
              <span className="table-badge">RESEARCH FOUNDATION</span>
              <h3 className="table-main-title">AnyPrice R&D LLC</h3>
            </div>
            
            <div className="eco-table-grid">
              <div className="table-cell">
                <h4 className="cell-title">ANYPRICE LLC</h4>
                <p className="cell-desc">Strategic governance and ecosystem leadership</p>
              </div>
              <div className="table-cell">
                <h4 className="cell-title">ANYPRICE RTV LLC</h4>
                <p className="cell-desc">Verification and testing infrastructure</p>
              </div>
              <div className="table-cell">
                <h4 className="cell-title">ANYPRICE CAPITAL</h4>
                <p className="cell-desc">Buying and selling marketplace</p>
              </div>
              <div className="table-cell">
                <h4 className="cell-title">ANYPRICE TLS</h4>
                <p className="cell-desc">Logistics and storage infrastructure</p>
              </div>
              <div className="table-cell full-width-cell">
                <h4 className="cell-title">ANYPRICE TRUST</h4>
                <p className="cell-desc">Legal asset custody and transaction security</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcoStructure;
