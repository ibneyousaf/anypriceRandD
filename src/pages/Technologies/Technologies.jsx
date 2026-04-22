import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './Technologies.css';

const Technologies = () => {
  return (
    <div className="tech-page">
      <Header activeLink="technologies" />
      
      <main className="tech-content">
        <section className="tech-header-section">
          <div className="tech-container">
            <div className="t-header-top">
              <div className="t-header-left">
                <div className="section-badge">
                  <span className="badge-line"></span>
                  <span className="badge-text">TECHNOLOGY DEVELOPMENT</span>
                </div>
                <h1 className="t-main-title">
                  Research-Driven<br />
                  <span className="text-yellow">Pricing Technologies</span>
                </h1>
              </div>
              <div className="t-header-right">
                <p className="t-desc">
                  Our research spans pricing mechanisms, market dynamics, data analytics, and behavioral patterns in global commodity markets. Each domain contributes unique insights that combine to form a comprehensive approach to pricing science.
                </p>
              </div>
            </div>
            
            <div className="tech-grid">
              
              {/* Card 1 */}
              <div className="tech-card">
                <span className="tech-block-badge">CORE PLATFORM</span>
                <h2 className="tech-big-title">PNE</h2>
                <h4 className="tech-sub-title">PRICE NEGOTIATION ENGINE</h4>
                <p className="tech-card-desc">
                  A sophisticated software system designed to structure and facilitate negotiations between buyers and sellers while ensuring transparency and fairness through data-driven frameworks.
                </p>
                <ul className="tech-list">
                  <li><span className="arr">&rarr;</span> Real-time Fair Market Value calculations</li>
                  <li><span className="arr">&rarr;</span> Structured negotiation protocols</li>
                  <li><span className="arr">&rarr;</span> Bias reduction mechanisms</li>
                  <li><span className="arr">&rarr;</span> Complete transaction auditability</li>
                </ul>
                <a href="#pne" className="tech-link">LEARN MORE &rarr;</a>
              </div>

              {/* Card 2 */}
              <div className="tech-card">
                <span className="tech-block-badge">VALUATION SYSTEM</span>
                <h2 className="tech-big-title">FMV</h2>
                <h4 className="tech-sub-title">FAIR MARKET VALUE PLATFORM</h4>
                <p className="tech-card-desc">
                  Algorithmic systems that calculate transparent, defensible market valuations across asset classes by integrating quality metrics, market conditions, and supply-demand factors.
                </p>
                <ul className="tech-list">
                  <li><span className="arr">&rarr;</span> Multi-variable pricing algorithms</li>
                  <li><span className="arr">&rarr;</span> Quality-adjusted valuations</li>
                  <li><span className="arr">&rarr;</span> Market condition integration</li>
                  <li><span className="arr">&rarr;</span> Continuous methodology validation</li>
                </ul>
                <a href="#fmv" className="tech-link">VIEW METHODOLOGY &rarr;</a>
              </div>

              {/* Card 3 - Active/Highlighted */}
              <div className="tech-card active-tech-card">
                <span className="tech-block-badge">INTELLIGENCE</span>
                <h2 className="tech-big-title">MIA</h2>
                <h4 className="tech-sub-title">MARKET INTELLIGENCE ANALYTICS</h4>
                <p className="tech-card-desc">
                  Comprehensive analytics platforms that aggregate, analyze, and visualize market pricing trends to enable data-driven decision-making across the entire value chain.
                </p>
                <ul className="tech-list">
                  <li><span className="arr">&rarr;</span> Multi-source data aggregation</li>
                  <li><span className="arr">&rarr;</span> Predictive price modeling</li>
                  <li><span className="arr">&rarr;</span> Real-time market monitoring</li>
                  <li><span className="arr">&rarr;</span> Interactive data visualization</li>
                </ul>
                <a href="#mia" className="tech-link">VIEW CAPABILITIES &rarr;</a>
              </div>

            </div>
          </div>
        </section>

        {/* How PNE Works Section */}
        <section className="tech-pne-section bg-offwhite">
          <div className="tech-container">
            <div className="t-header-top">
              <div className="t-header-left">
                <div className="section-badge">
                  <span className="badge-line"></span>
                  <span className="badge-text">CORE TECHNOLOGY</span>
                </div>
                <h2 className="t-main-title">
                  How the <span className="text-yellow">PNE</span> Works
                </h2>
              </div>
              <div className="t-header-right">
                <p className="t-desc margin-bottom-3">
                  The Price Negotiation Engine provides a structured framework that reduces information asymmetries, minimizes bias, and enables participants to reach fair market outcomes based on objective data and transparent methodologies.
                </p>
                <p className="t-desc">
                  Rather than replacing human decision-making, the PNE augments negotiation capabilities by providing real-time market intelligence, quality-adjusted pricing recommendations, and structured communication protocols that ensure both parties operate with complete information transparency.
                </p>
              </div>
            </div>
            
            <div className="pne-grid">
              {/* Component 01 */}
              <div className="pne-card">
                <span className="pne-badge">COMPONENT 01</span>
                <h3 className="pne-title">Fair Value Calculation</h3>
                <p className="pne-desc">
                  Real-time FMV calculations based on current market conditions, verified quality metrics, and supply-demand dynamics specific to the asset being negotiated.
                </p>
              </div>

              {/* Component 02 */}
              <div className="pne-card">
                <span className="pne-badge">COMPONENT 02</span>
                <h3 className="pne-title">Bias Reduction Framework</h3>
                <p className="pne-desc">
                  Structured negotiation protocols that minimize cognitive biases, anchoring effects, and power imbalances through blind bidding and phased revelation mechanisms.
                </p>
              </div>

              {/* Component 03 */}
              <div className="pne-card">
                <span className="pne-badge">COMPONENT 03</span>
                <h3 className="pne-title">Data Integration Layer</h3>
                <p className="pne-desc">
                  Seamless integration with verification systems (AnyPrice RTV), market data feeds, quality metrics, and historical transaction databases.
                </p>
              </div>

              {/* Component 04 */}
              <div className="pne-card">
                <span className="pne-badge">COMPONENT 04</span>
                <h3 className="pne-title">Transaction Security</h3>
                <p className="pne-desc">
                  Complete audit trail of negotiation steps, secure communication channels, and compliance with regulatory requirements for transparent record-keeping.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Infrastructure Section */}
        <section className="tech-infra-section">
          <div className="tech-container">
            <div className="r-header-left margin-bottom-large">
              <div className="section-badge">
                <span className="badge-line"></span>
                <span className="badge-text">INFRASTRUCTURE</span>
              </div>
              <h2 className="t-main-title margin-bottom-0">
                Built on <span className="text-yellow">Enterprise-Grade</span> Architecture
              </h2>
            </div>
            
            <div className="infra-grid">
              {/* Layer 01 */}
              <div className="infra-card active-card">
                <span className="infra-badge">LAYER 01</span>
                <h3 className="infra-title">Cloud Infrastructure</h3>
                <p className="infra-desc">
                  Scalable cloud architecture designed for high availability, data redundancy, and geographic distribution to serve global markets.
                </p>
              </div>

              {/* Layer 02 */}
              <div className="infra-card">
                <span className="infra-badge">LAYER 02</span>
                <h3 className="infra-title">Security & Compliance</h3>
                <p className="infra-desc">
                  Bank-grade encryption, multi-factor authentication, and compliance with international data protection and financial transaction regulations.
                </p>
              </div>

              {/* Layer 03 */}
              <div className="infra-card">
                <span className="infra-badge">LAYER 03</span>
                <h3 className="infra-title">API Integration</h3>
                <p className="infra-desc">
                  RESTful APIs enabling seamless integration with third-party systems, enterprise software, and ecosystem partner platforms.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technologies CTA Section */}
        <section className="tech-cta-section">
          <div className="tech-cta-container">
            <span className="cta-badge">TECHNOLOGY ACCESS</span>
            
            <h2 className="cta-title">
              Deploy Our <span className="text-yellow">Pricing Infrastructure</span>
            </h2>
            
            <p className="cta-desc">
              Our technologies are available for licensing and integration. Contact us to discuss implementation options for your organization or market.
            </p>
            
            <div className="cta-actions">
              <button className="btn btn-primary">Request Technology Access</button>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
};

export default Technologies;
