import React from 'react';

const EcoSupport = () => {
  return (
    <section className="eco-support">
      <div className="eco-container">
        <div className="support-header">
          <div className="section-badge">
            <span className="badge-line"></span>
            <span className="badge-text">INTEGRATION POINTS</span>
          </div>
          <h2 className="structure-title">
            Supporting <span className="text-yellow">Each Division</span>
          </h2>
        </div>
        
        <div className="support-list">
          <div className="support-row">
            <div className="support-left">
              <span className="s-badge">PARENT ENTITY</span>
              <h3 className="s-division">AnyPrice LLC</h3>
            </div>
            <div className="support-right">
              <p className="s-desc">We provide strategic research insights and market intelligence that inform ecosystem-wide decisions, business development strategies, and expansion planning.</p>
              <div className="s-points">
                <div className="s-point"><span>&rarr;</span> Market opportunity analysis</div>
                <div className="s-point"><span>&rarr;</span> Strategic research direction</div>
              </div>
            </div>
          </div>

          <div className="support-row">
            <div className="support-left">
              <span className="s-badge">VERIFICATION</span>
              <h3 className="s-division">AnyPrice RTV LLC</h3>
            </div>
            <div className="support-right">
              <p className="s-desc">Our Fair Market Value methodologies depend on accurate quality verification. We provide the algorithmic frameworks that translate RTV quality data into pricing adjustments.</p>
              <div className="s-points">
                <div className="s-point"><span>&rarr;</span> Quality-adjusted pricing algorithms</div>
                <div className="s-point"><span>&rarr;</span> Verification data integration protocols</div>
              </div>
            </div>
          </div>

          <div className="support-row">
            <div className="support-left">
              <span className="s-badge">MARKETPLACE</span>
              <h3 className="s-division">AnyPrice Capital</h3>
            </div>
            <div className="support-right">
              <p className="s-desc">The Price Negotiation Engine enables transparent, fair transactions within the marketplace. Our pricing intelligence ensures both buyers and sellers operate with complete information.</p>
              <div className="s-points">
                <div className="s-point"><span>&rarr;</span> PNE negotiation platform</div>
                <div className="s-point"><span>&rarr;</span> Real-time FMV calculations</div>
              </div>
            </div>
          </div>

          <div className="support-row">
            <div className="support-left">
              <span className="s-badge">LOGISTICS</span>
              <h3 className="s-division">AnyPrice TLS</h3>
            </div>
            <div className="support-right">
              <p className="s-desc">Our pricing methodologies account for logistics costs, transportation variables, and storage factors that impact total delivered value across global supply chains.</p>
              <div className="s-points">
                <div className="s-point"><span>&rarr;</span> Logistics cost modeling</div>
                <div className="s-point"><span>&rarr;</span> Total delivered value calculations</div>
              </div>
            </div>
          </div>

          <div className="support-row">
            <div className="support-left">
              <span className="s-badge">CUSTODY</span>
              <h3 className="s-division">AnyPrice Trust</h3>
            </div>
            <div className="support-right">
              <p className="s-desc">We provide the valuation frameworks necessary for asset custody, ensuring that stored commodities maintain accurate, auditable pricing records over time.</p>
              <div className="s-points">
                <div className="s-point"><span>&rarr;</span> Asset valuation protocols</div>
                <div className="s-point"><span>&rarr;</span> Custody pricing documentation</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcoSupport;
