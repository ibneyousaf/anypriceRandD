import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './Insights.css';

import chartImg from '../../assets/insights/chart.png';
import cubesImg from '../../assets/insights/cubes.png';

const Insights = () => {
  return (
    <div className="insights-page">
      <Header activeLink="insights" />
      
      <main className="insights-content">
        <section className="insights-hero">
          <div className="insights-container">
            <div className="section-badge">
              <span className="badge-line"></span>
              <span className="badge-text">RESEARCH INSIGHTS</span>
            </div>
            
            <div className="insights-header-block">
              <h1 className="insights-main-title">
                Insights & <span className="text-yellow">Publications</span>
              </h1>
              <p className="insights-desc">
                Our latest findings from surveys, research, experiments, and case studies exposing pricing manipulation and advocating for transparency across global commodity markets.
              </p>
            </div>
            
            <div className="news-layout">
              {/* Main Articles Area */}
              <div className="news-main-articles">
                {/* Article 1 */}
                <article className="news-card">
                  <div className="news-image-wrapper">
                    <span className="news-badge">RESEARCH PAPER</span>
                    <img src={chartImg} alt="Commodity Chart" className="news-image" />
                  </div>
                  <div className="news-meta">
                    <span>ANYPRICE R&D RESEARCH TEAM</span>
                    <span className="separator">&bull;</span>
                    <span>March 18, 2024</span>
                    <span className="separator">&bull;</span>
                    <span>12 min read</span>
                  </div>
                  <h2 className="news-title">
                    Information Asymmetries in Emerging Market Commodity Pricing: A Structural Analysis
                  </h2>
                  <p className="news-excerpt">
                    Examining how systematic information gaps create pricing inefficiencies across African and Southeast Asian commodity markets, with particular focus on precious metals and agricultural products.
                  </p>
                  <div className="news-tags">
                    <span className="tag">EMERGING MARKETS</span>
                    <span className="tag">INFORMATION ASYMMETRY</span>
                    <span className="tag">COMMODITY PRICING</span>
                  </div>
                </article>

                {/* Article 2 */}
                <article className="news-card">
                  <div className="news-image-wrapper">
                    <span className="news-badge">METHODOLOGY</span>
                    <img src={cubesImg} alt="Methodology Cubes" className="news-image" />
                  </div>
                  <div className="news-meta">
                    <span>ANYPRICE R&D METHODOLOGY GROUP</span>
                    <span className="separator">&bull;</span>
                    <span>March 12, 2024</span>
                    <span className="separator">&bull;</span>
                    <span>18 min read</span>
                  </div>
                  <h2 className="news-title">
                    Fair Market Value Framework for Precious Metals in Low-Infrastructure Markets
                  </h2>
                  <p className="news-excerpt">
                    Comprehensive methodology for calculating defensible market valuations in regions lacking traditional price discovery mechanisms and formal market infrastructure.
                  </p>
                  <div className="news-tags">
                    <span className="tag">FMV</span>
                    <span className="tag">PRECIOUS METALS</span>
                    <span className="tag">METHODOLOGY</span>
                  </div>
                </article>
              </div>
              
              {/* Sidebar Latest Area */}
              <aside className="news-sidebar">
                <h3 className="sidebar-title">Latest</h3>
                
                <div className="sidebar-list">
                  <article className="sidebar-item">
                    <h4 className="sidebar-item-title">
                      Gold Pricing Methodology Under Scrutiny: Post-Gold Standard Analysis Reveals Manipulation
                    </h4>
                    <div className="sidebar-item-meta">
                      <span className="meta-author">AnyPrice Research</span>
                      <span className="separator">&bull;</span>
                      <span className="meta-time">3h ago</span>
                      <span className="meta-ticker positive">GOLD +3.69%</span>
                    </div>
                  </article>

                  <article className="sidebar-item">
                    <h4 className="sidebar-item-title">
                      Californium Valuation Challenge: $27M Per Gram Claims Lack Transparent Methodology
                    </h4>
                    <div className="sidebar-item-meta">
                      <span className="meta-author">Methodology Division</span>
                      <span className="separator">&bull;</span>
                      <span className="meta-time">5h ago</span>
                    </div>
                  </article>

                  <article className="sidebar-item">
                    <h4 className="sidebar-item-title">
                      Stock Valuation Discrepancies: Independent Analysis Contradicts Institutional Claims
                    </h4>
                    <div className="sidebar-item-meta">
                      <span className="meta-author">Market Analysis</span>
                      <span className="separator">&bull;</span>
                      <span className="meta-time">8h ago</span>
                      <span className="meta-ticker negative">SPX -0.23%</span>
                    </div>
                  </article>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Latest Research Section */}
        <section className="latest-research-section">
          <div className="insights-container">
            <div className="latest-research-layout">
              
              {/* Left: Research List */}
              <div className="research-list-side">
                <div className="list-header">
                  <h2 className="list-title">Latest Research</h2>
                  <a href="#all" className="view-all-link">VIEW ALL &rarr;</a>
                </div>
                
                <div className="research-items">
                  {/* Item 1 */}
                  <div className="research-item">
                    <div className="item-meta">
                      <span className="item-cat">MARKET REPORT</span>
                      <span className="item-time">4h ago</span>
                    </div>
                    <h3 className="item-title">Agricultural Commodity Price Discovery in Southeast Asia: Q1 2024 Market Analysis</h3>
                    <p className="item-author">Market Intelligence Division</p>
                    <div className="item-tags-row">
                      <span>AGRICULTURE</span>
                      <span>SOUTHEAST ASIA</span>
                    </div>
                  </div>

                  {/* Item 2 */}
                  <div className="research-item">
                    <div className="item-meta">
                      <span className="item-cat">RESEARCH PAPER</span>
                      <span className="item-time">1d ago</span>
                    </div>
                    <h3 className="item-title">Behavioral Biases in Negotiation: Evidence from Cross-Border Commodity Transactions</h3>
                    <p className="item-author">AnyPrice R&D Research Team</p>
                    <div className="item-tags-row">
                      <span>BEHAVIORAL ECONOMICS</span>
                      <span>NEGOTIATION</span>
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="research-item">
                    <div className="item-meta">
                      <span className="item-cat">METHODOLOGY</span>
                      <span className="item-time">2d ago</span>
                    </div>
                    <h3 className="item-title">Quality-Adjusted Valuation Protocols for Agricultural Commodities</h3>
                    <p className="item-author">AnyPrice R&D Methodology Group</p>
                    <div className="item-tags-row">
                      <span>AGRICULTURE</span>
                      <span>QUALITY STANDARDS</span>
                    </div>
                  </div>

                  {/* Item 4 */}
                  <div className="research-item">
                    <div className="item-meta">
                      <span className="item-cat">POLICY BRIEF</span>
                      <span className="item-time">3d ago</span>
                    </div>
                    <h3 className="item-title">Regulatory Frameworks for Transparent Pricing in International Trade</h3>
                    <p className="item-author">Policy Research Division</p>
                    <div className="item-tags-row">
                      <span>POLICY</span>
                      <span>INTERNATIONAL TRADE</span>
                    </div>
                  </div>

                  {/* Item 5 */}
                  <div className="research-item">
                    <div className="item-meta">
                      <span className="item-cat">MARKET REPORT</span>
                      <span className="item-time">5d ago</span>
                    </div>
                    <h3 className="item-title">Copper Market Dynamics: Supply Chain Analysis Across Emerging Economies</h3>
                    <p className="item-author">Market Intelligence Division</p>
                    <div className="item-tags-row">
                      <span>COPPER</span>
                      <span>SUPPLY CHAIN</span>
                    </div>
                  </div>

                  {/* Item 6 */}
                  <div className="research-item">
                    <div className="item-meta">
                      <span className="item-cat">RESEARCH PAPER</span>
                      <span className="item-time">1w ago</span>
                    </div>
                    <h3 className="item-title">Price Formation Mechanisms in Decentralized Commodity Markets</h3>
                    <p className="item-author">AnyPrice R&D Research Team</p>
                    <div className="item-tags-row">
                      <span>PRICE DISCOVERY</span>
                      <span>MARKET STRUCTURE</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Sidebar Widgets */}
              <aside className="research-sidebar">
                {/* Topics Widget */}
                <div className="sidebar-widget">
                  <h4 className="widget-title">RESEARCH TOPICS</h4>
                  <div className="topic-cloud">
                    <span className="topic-tag active">All Topics</span>
                    <span className="topic-tag">Pricing Mechanisms</span>
                    <span className="topic-tag">FMV Methodologies</span>
                    <span className="topic-tag">Market Analysis</span>
                    <span className="topic-tag">Behavioral Economics</span>
                    <span className="topic-tag">Commodity Markets</span>
                    <span className="topic-tag">Emerging Markets</span>
                    <span className="topic-tag">Policy Analysis</span>
                  </div>
                </div>

                {/* Output Stats Widget */}
                <div className="sidebar-widget">
                  <h4 className="widget-title">RESEARCH OUTPUT</h4>
                  <div className="output-stats">
                    <div className="stat-row">
                      <span className="stat-label">TOTAL PUBLICATIONS</span>
                      <span className="stat-val">38</span>
                    </div>
                    <div className="stat-row">
                      <span className="stat-label">RESEARCH PAPERS</span>
                      <span className="stat-val">14</span>
                    </div>
                    <div className="stat-row">
                      <span className="stat-label">MARKET REPORTS</span>
                      <span className="stat-val">12</span>
                    </div>
                    <div className="stat-row">
                      <span className="stat-label">METHODOLOGIES</span>
                      <span className="stat-val">8</span>
                    </div>
                  </div>
                </div>

                {/* Access Widget */}
                <div className="sidebar-widget bg-offwhite-widget">
                  <h4 className="widget-title">PUBLICATION ACCESS</h4>
                  <p className="widget-desc">
                    Selected publications are available to academic partners and research collaborators. Contact us to request access to specific papers or methodologies.
                  </p>
                  <a href="#access" className="widget-link">REQUEST ACCESS &rarr;</a>
                </div>

                {/* Updates Widget */}
                <div className="sidebar-widget research-updates-widget">
                  <h4 className="widget-title">RESEARCH UPDATES</h4>
                  <p className="widget-desc">
                    Subscribe to receive notifications when new research papers, market reports, and methodologies are published.
                  </p>
                  <button className="btn btn-primary w-full">SUBSCRIBE</button>
                </div>
              </aside>

            </div>
          </div>
        </section>

        {/* Section 3: Research Output Formats */}
        <section className="research-formats-section bg-offwhite">
          <div className="insights-container">
            <div className="formats-header">
              <div className="section-badge">
                <span className="badge-line"></span>
                <span className="badge-text">PUBLICATION TYPES</span>
              </div>
              <h2 className="insights-main-title">
                Research <span className="text-yellow">Output Formats</span>
              </h2>
            </div>
            
            <div className="formats-grid">
              {/* Format 01 */}
              <div className="format-card active-card">
                <span className="format-badge">FORMAT 01</span>
                <h3 className="format-title">Research Papers</h3>
                <p className="format-desc">
                  Academic-quality research on pricing mechanisms, market dynamics, and economic modeling.
                </p>
              </div>

              {/* Format 02 */}
              <div className="format-card">
                <span className="format-badge">FORMAT 02</span>
                <h3 className="format-title">Market Reports</h3>
                <p className="format-desc">
                  Analysis of pricing trends, market conditions, and commodity-specific market intelligence.
                </p>
              </div>

              {/* Format 03 */}
              <div className="format-card">
                <span className="format-badge">FORMAT 03</span>
                <h3 className="format-title">Methodologies</h3>
                <p className="format-desc">
                  Documentation of Fair Market Value methodologies and pricing calculation frameworks.
                </p>
              </div>

              {/* Format 04 */}
              <div className="format-card">
                <span className="format-badge">FORMAT 04</span>
                <h3 className="format-title">Policy Analysis</h3>
                <p className="format-desc">
                  Analysis of regulatory frameworks and policy recommendations for market transparency.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Access Library CTA */}
        <section className="access-library-section">
          <div className="access-container">
            <span className="access-badge">ACADEMIC COLLABORATION</span>
            <h2 className="access-title">
              Access Our <span className="text-yellow">Research Library</span>
            </h2>
            <p className="access-desc">
              Selected publications are available to academic partners, research institutions, and collaborative organizations working in pricing transparency and market efficiency.
            </p>
            <div className="access-actions">
              <button className="btn btn-primary">Request Publication Access</button>
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
};

export default Insights;
