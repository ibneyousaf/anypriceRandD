import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './Partnerships.css';

const Partnerships = () => {
  return (
    <div className="p-page">
      <Header activeLink="partnerships" />
      
      <main className="p-content">
        <section className="p-hero">
          <div className="p-container">
            <div className="p-hero-center">
              <div className="section-badge center-badge">
                <span className="badge-line"></span>
                <span className="badge-text">STRATEGIC ALLIANCES</span>
              </div>
              <h1 className="p-main-title">
                Partner with us in Challenging<br />
                <span className="text-yellow">Pricing Authority</span>
              </h1>
              <p className="p-hero-desc">
                AnyPrice R&D seeks partnerships with institutions and researchers willing to question established pricing narratives, expose valuation manipulation, and develop transparent methodologies that challenge how elites control perceived value in global markets.
              </p>
            </div>
            
            <div className="p-types-grid">
              {/* Card 01 */}
              <div className="p-card highlighted">
                <span className="p-type-badge">PARTNER TYPE 01</span>
                <h3 className="p-card-title">Universities & Academic Institutions</h3>
                <p className="p-card-desc">Joint research projects, access to datasets, visiting researcher programs, and collaborative publications on pricing economics and market dynamics.</p>
                <ul className="p-card-list">
                  <li>&bull; Joint research initiatives</li>
                  <li>&bull; PhD student collaborations</li>
                  <li>&bull; Data access agreements</li>
                  <li>&bull; Visiting researcher programs</li>
                </ul>
              </div>

              {/* Card 02 */}
              <div className="p-card">
                <span className="p-type-badge">PARTNER TYPE 02</span>
                <h3 className="p-card-title">Financial Institutions</h3>
                <p className="p-card-desc">Collaboration on pricing methodologies, integration of market intelligence systems, and development of transparent pricing infrastructure for commodity finance.</p>
                <ul className="p-card-list">
                  <li>&bull; Methodology validation</li>
                  <li>&bull; Market data partnerships</li>
                  <li>&bull; Technology integration</li>
                  <li>&bull; Compliance framework development</li>
                </ul>
              </div>

              {/* Card 03 */}
              <div className="p-card">
                <span className="p-type-badge">PARTNER TYPE 03</span>
                <h3 className="p-card-title">Technology Companies</h3>
                <p className="p-card-desc">Joint development of financial infrastructure technologies, API integrations, and collaborative innovation in data analytics and pricing systems.</p>
                <ul className="p-card-list">
                  <li>&bull; Infrastructure co-development</li>
                  <li>&bull; API and platform integration</li>
                  <li>&bull; Data analytics collaboration</li>
                  <li>&bull; Open-source contributions</li>
                </ul>
              </div>

              {/* Card 04 */}
              <div className="p-card">
                <span className="p-type-badge">PARTNER TYPE 04</span>
                <h3 className="p-card-title">Commodity Market Participants</h3>
                <p className="p-card-desc">Partnerships with producers, traders, brokers, and consumers to gather market intelligence, validate pricing models, and test transparent negotiation frameworks.</p>
                <ul className="p-card-list">
                  <li>&bull; Market data contribution</li>
                  <li>&bull; Pilot program participation</li>
                  <li>&bull; Price discovery testing</li>
                  <li>&bull; Supply chain transparency</li>
                </ul>
              </div>

              {/* Card 05 */}
              <div className="p-card">
                <span className="p-type-badge">PARTNER TYPE 05</span>
                <h3 className="p-card-title">Government Organizations</h3>
                <p className="p-card-desc">Collaboration with regulatory bodies, trade ministries, and economic development agencies on pricing transparency initiatives and fair market frameworks.</p>
                <ul className="p-card-list">
                  <li>&bull; Policy research support</li>
                  <li>&bull; Regulatory framework development</li>
                  <li>&bull; Economic impact studies</li>
                  <li>&bull; Market oversight consulting</li>
                </ul>
              </div>

              {/* Card 06 */}
              <div className="p-card">
                <span className="p-type-badge">PARTNER TYPE 06</span>
                <h3 className="p-card-title">Laboratories & Schools</h3>
                <p className="p-card-desc">Partnerships with research laboratories and educational institutions for material testing, verification methodologies, and workforce development in pricing science.</p>
                <ul className="p-card-list">
                  <li>&bull; Materials verification testing</li>
                  <li>&bull; Laboratory equipment sharing</li>
                  <li>&bull; Student internship programs</li>
                  <li>&bull; Educational curriculum development</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="p-benefits bg-offwhite">
          <div className="p-container">
            <div className="p-benefits-header">
              <div className="p-header-left">
                <div className="section-badge">
                  <span className="badge-line"></span>
                  <span className="badge-text">BENEFITS</span>
                </div>
                <h2 className="p-main-title">
                  Why Partner with<br />
                  <span className="text-yellow">AnyPrice R&D</span>
                </h2>
              </div>
              <div className="p-header-right">
                <p className="p-header-desc">
                  Our partnership model is designed to create mutual value through knowledge sharing, resource collaboration, and aligned goals toward transparent, efficient global markets.
                </p>
                <p className="p-header-desc">
                  Partners gain access to unique datasets, proprietary methodologies, cutting-edge research, and opportunities to shape the future of pricing infrastructure in emerging markets and global commodity trade.
                </p>
              </div>
            </div>

            <div className="p-benefits-grid">
              <div className="benefit-card">
                <span className="p-type-badge">BENEFIT 01</span>
                <h3 className="p-card-title">Research Access</h3>
                <p className="p-card-desc">Access to proprietary research, datasets, and methodologies developed through years of field research in commodity markets and emerging economies.</p>
              </div>
              <div className="benefit-card">
                <span className="p-type-badge">BENEFIT 02</span>
                <h3 className="p-card-title">Technology Licensing</h3>
                <p className="p-card-desc">Licensing opportunities for our pricing technologies including the Price Negotiation Engine and Fair Market Value calculation systems.</p>
              </div>
              <div className="benefit-card">
                <span className="p-type-badge">BENEFIT 03</span>
                <h3 className="p-card-title">Co-Publishing Opportunities</h3>
                <p className="p-card-desc">Joint publication in academic journals and industry reports, enhancing institutional credibility and contributing to global knowledge.</p>
              </div>
              <div className="benefit-card">
                <span className="p-type-badge">BENEFIT 04</span>
                <h3 className="p-card-title">Ecosystem Integration</h3>
                <p className="p-card-desc">Integration opportunities within the broader AnyPrice ecosystem including verification, marketplace, logistics, and custody infrastructure.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="p-priorities">
          <div className="p-container">
            <div className="p-priorities-header">
              <div className="section-badge">
                <span className="badge-line"></span>
                <span className="badge-text">AREAS</span>
              </div>
              <h2 className="p-main-title">
                Active <span className="text-yellow">Collaboration</span> Priorities
              </h2>
            </div>

            <div className="p-priorities-grid">
              <div className="priority-card active-priority">
                <span className="p-type-badge">AREA 01</span>
                <h3 className="p-card-title">Emerging Market Pricing</h3>
                <p className="p-card-desc">Research and methodology development for transparent pricing in markets with limited traditional financial infrastructure.</p>
              </div>
              <div className="priority-card">
                <span className="p-type-badge">AREA 02</span>
                <h3 className="p-card-title">Agricultural Commodities</h3>
                <p className="p-card-desc">Fair value frameworks for agricultural products with quality variability and complex supply chain dynamics.</p>
              </div>
              <div className="priority-card">
                <span className="p-type-badge">AREA 03</span>
                <h3 className="p-card-title">Behavioral Economics</h3>
                <p className="p-card-desc">Study of negotiation behaviors, cognitive biases, and power dynamics in international commodity transactions.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="p-cta-section">
          <div className="p-cta-container">
            <span className="cta-badge">START COLLABORATING</span>
            <h2 className="p-cta-title">
              Explore <span className="text-yellow">Partnership</span> Opportunities
            </h2>
            <p className="p-cta-desc">
              Contact our partnerships team to discuss collaboration opportunities aligned with your organization's research priorities and strategic objectives.
            </p>
            <div className="p-cta-actions">
              <button className="btn btn-primary">Contact Partnerships Team</button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Partnerships;
