import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './Research.css';

const Research = () => {
  return (
    <div className="research-page">
      <Header activeLink="research" />
      
      <main className="research-content">
        <section className="research-domains">
          <div className="research-container">
            <div className="r-header-top">
              <div className="r-header-left">
                <div className="section-badge">
                  <span className="badge-line"></span>
                  <span className="badge-text">RESEARCH INSTITUTE</span>
                </div>
                <h1 className="r-main-title">
                  Four Domains in the<br />
                  <span className="text-yellow">Economics of Truth</span>
                </h1>
              </div>
              <div className="r-header-right">
                <p className="r-desc">
                  Our research spans pricing mechanisms, market dynamics, data analytics, and behavioral patterns in global commodity markets. Each domain contributes unique insights that combine to form a comprehensive approach to pricing science.
                </p>
              </div>
            </div>
            
            <div className="domains-grid">
              {/* Card 1 */}
              <div className="domain-card">
                <span className="domain-badge">DOMAIN 01</span>
                <h3 className="domain-title">Pricing Research</h3>
                <p className="domain-desc">
                  Study of price discovery mechanisms across markets and asset classes, with particular focus on inefficiencies in commodity markets and emerging economies.
                </p>
                <div className="domain-tags">
                  <span className="tag">INFORMATION ASYMMETRIES</span>
                  <span className="tag">MARKET POWER</span>
                  <span className="tag">PRICE FORMATION</span>
                  <span className="tag">CROSS-MARKET ANALYSIS</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="domain-card">
                <span className="domain-badge">PILLAR 02</span>
                <h3 className="domain-title">Fair Market Value (FMV) Development</h3>
                <p className="domain-desc">
                  Development of methodologies to calculate transparent and unbiased pricing benchmarks that reflect true market conditions.
                </p>
                <div className="domain-tags">
                  <span className="tag">ALGORITHMIC FRAMEWORKS</span>
                  <span className="tag">QUALITY METRICS</span>
                  <span className="tag">VALIDATION METHODS</span>
                  <span className="tag">REAL-TIME ADJUSTMENT</span>
                </div>
              </div>

              {/* Card 3 */}
              <div className="domain-card border-top-0">
                <span className="domain-badge">PILLAR 03</span>
                <h3 className="domain-title">Market Data and Analytics</h3>
                <p className="domain-desc">
                  Collection and analysis of pricing data across markets and supply chains to inform methodologies and identify market trends.
                </p>
                <div className="domain-tags">
                  <span className="tag">DATA COLLECTION</span>
                  <span className="tag">STATISTICAL ANALYSIS</span>
                  <span className="tag">PREDICTIVE MODELING</span>
                  <span className="tag">VISUALIZATION TOOLS</span>
                </div>
              </div>

              {/* Card 4 */}
              <div className="domain-card border-top-0">
                <span className="domain-badge">PILLAR 04</span>
                <h3 className="domain-title">Behavioral Market Analysis</h3>
                <p className="domain-desc">
                  Study of negotiation patterns and pricing biases in global trade to understand how human behavior influences market outcomes.
                </p>
                <div className="domain-tags">
                  <span className="tag">NEGOTIATION TACTICS</span>
                  <span className="tag">COGNITIVE BIASES</span>
                  <span className="tag">POWER DYNAMICS</span>
                  <span className="tag">STRUCTURED FRAMEWORKS</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Focus Areas Section */}
        <section className="research-focus">
          <div className="research-container">
            <div className="r-header-left margin-bottom-large">
              <div className="section-badge">
                <span className="badge-line"></span>
                <span className="badge-text">ACTIVE RESEARCH</span>
              </div>
              <h2 className="r-main-title margin-bottom-0">
                Current Research <span className="text-yellow">Focus Areas</span>
              </h2>
            </div>
            
            <div className="focus-grid">
              {/* Project Alpha */}
              <div className="focus-card active-card">
                <span className="focus-badge">PROJECT ALPHA</span>
                <h3 className="focus-title">Precious Metals Pricing in African Markets</h3>
                <p className="focus-desc">
                  Developing Fair Market Value methodologies for gold, silver, and other precious metals in regions where traditional pricing mechanisms are absent or unreliable.
                </p>
              </div>

              {/* Project Beta */}
              <div className="focus-card">
                <span className="focus-badge">PROJECT BETA</span>
                <h3 className="focus-title">Agricultural Commodity Price Discovery</h3>
                <p className="focus-desc">
                  Research into transparent pricing systems for agricultural commodities traded by small-scale farmers in Southeast Asia and Latin America.
                </p>
              </div>

              {/* Project Gamma */}
              <div className="focus-card">
                <span className="focus-badge">PROJECT GAMMA</span>
                <h3 className="focus-title">Supply Chain Transparency Mechanisms</h3>
                <p className="focus-desc">
                  Research designed to create measurable improvements in market fairness and economic outcomes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Research CTA Section */}
        <section className="research-cta-section">
          <div className="research-cta-container">
            <span className="cta-badge">RESEARCH COLLABORATION</span>
            
            <h2 className="cta-title">
              Partner on <span className="text-yellow">Active Research</span>
            </h2>
            
            <p className="cta-desc">
              We welcome collaboration with researchers, institutions, and organizations working to advance market transparency and economic development.
            </p>
            
            <div className="cta-actions">
              <button className="btn btn-primary">Partner With Us</button>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
};

export default Research;
