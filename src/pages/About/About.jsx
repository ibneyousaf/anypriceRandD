import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <Header activeLink="about" />
      
      <main className="about-content">
        
        {/* Section 1: Economics of Truth */}
        <section className="about-section">
          <div className="about-container">
            <div className="about-left">
              <div className="section-badge">
                <span className="badge-line"></span>
                <span className="badge-text">ABOUT THE INSTITUTE</span>
              </div>
              <h1 className="about-title">
                An Institute Built on<br />
                the <span className="text-yellow">Economics of<br />Truth</span>
              </h1>
            </div>
            <div className="about-right">
              <p className="about-text">
                AnyPrice R&D LLC is the research and technology development division within the AnyPrice ecosystem. We operate at the intersection of economic science, data analytics, and financial technology — developing the tools and methodologies that make global markets more transparent and efficient.
              </p>
              <p className="about-text">
                Our work is grounded in academic rigor and applied economics. Every model we build is validated against real-world market behavior. Every methodology we publish is designed to withstand institutional scrutiny and regulatory review.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: Mission */}
        <section className="about-section">
          <div className="about-container">
            <div className="about-left">
              <div className="section-badge">
                <span className="badge-line"></span>
                <span className="badge-text">MISSION</span>
              </div>
              <h2 className="about-title">
                Advancing<br />
                Transparency in<br />
                <span className="text-yellow">Pricing Systems</span>
              </h2>
            </div>
            <div className="about-right">
              <p className="about-text">
                Our mission is to advance transparency and efficiency in pricing systems worldwide. We believe that fair, verifiable market prices are a public good — and that the methodologies to determine them should be open to academic scrutiny.
              </p>
              <p className="about-text">
                We pursue this mission through original research in pricing mechanisms, the development of Fair Market Value methodologies, and the engineering of technologies that bring our research into practical use within the AnyPrice ecosystem and beyond.
              </p>
              <p className="about-text">
                Our research is tailored to the unique challenges of emerging markets and international trade environments, where pricing opacity creates the greatest barriers to efficient commerce.
              </p>
            </div>
          </div>
        </section>
        {/* Section 3: Research Philosophy */}
        <section className="about-philosophy bg-offwhite">
          <div className="about-container-full">
            <div className="philosophy-header">
              <div className="section-badge">
                <span className="badge-line"></span>
                <span className="badge-text">RESEARCH PHILOSOPHY</span>
              </div>
              <h2 className="about-title">
                Where <span className="text-yellow">Academic Rigor</span><br />
                Meets Applied Economics
              </h2>
            </div>
            
            <div className="philosophy-grid">
              <div className="philosophy-card">
                <span className="card-badge">PILLAR 01</span>
                <h3 className="card-title">Academic Rigor</h3>
                <p className="card-desc">
                  Our research is conducted with the methodological rigor of academic institutions, ensuring theoretical soundness and empirical validation. Every methodology undergoes peer review and statistical testing before deployment.
                </p>
              </div>
              <div className="philosophy-card">
                <span className="card-badge">PILLAR 02</span>
                <h3 className="card-title">Applied Focus</h3>
                <p className="card-desc">
                  We prioritize research that addresses real-world market challenges and can be translated into practical solutions and deployable technologies. Theory must serve practice &mdash; our research outputs are designed for implementation at scale.
                </p>
              </div>
              <div className="philosophy-card border-top-0">
                <span className="card-badge">PILLAR 03</span>
                <h3 className="card-title">Market Validation</h3>
                <p className="card-desc">
                  All models are tested against actual market conditions before deployment. We validate our methodologies using historical data, real-time transactions, and cross-market comparisons to ensure accuracy and reliability.
                </p>
              </div>
              <div className="philosophy-card border-top-0">
                <span className="card-badge">PILLAR 04</span>
                <h3 className="card-title">Collaborative Approach</h3>
                <p className="card-desc">
                  We work closely with academic partners, industry experts, and market participants to ensure our research reflects diverse perspectives and market realities. Collaboration strengthens both rigor and relevance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Core Principles */}
        <section className="about-principles">
          <div className="about-container-full">
            <div className="principles-header">
              <div className="section-badge">
                <span className="badge-line"></span>
                <span className="badge-text">CORE PRINCIPLES</span>
              </div>
              <h2 className="about-title">
                Institutional <span className="text-yellow">Values</span>
              </h2>
            </div>
            
            <div className="values-grid">
              <div className="value-card">
                <span className="value-num">01</span>
                <h3 className="value-title">Independence</h3>
                <p className="value-desc">Unbiased research and methodologies free from commercial influence or conflicts of interest.</p>
              </div>
              <div className="value-card">
                <span className="value-num">02</span>
                <h3 className="value-title">Transparency</h3>
                <p className="value-desc">Open methodologies and verifiable research processes that can be independently validated.</p>
              </div>
              <div className="value-card">
                <span className="value-num">03</span>
                <h3 className="value-title">Innovation</h3>
                <p className="value-desc">Pioneering new approaches to pricing research and market analysis using advanced technologies.</p>
              </div>
              <div className="value-card">
                <span className="value-num">04</span>
                <h3 className="value-title">Impact</h3>
                <p className="value-desc">Research designed to create measurable improvements in market fairness and economic outcomes.</p>
              </div>
            </div>
          </div>
        </section>
        {/* Section 5: Implementation Pipeline */}
        <section className="about-pipeline bg-offwhite">
          <div className="about-container-full pipeline-container">
            <div className="pipeline-left">
              <div className="section-badge">
                <span className="badge-line"></span>
                <span className="badge-text">IMPLEMENTATION</span>
              </div>
              <h2 className="about-title">
                Research-to-Technology<br />
                <span className="text-yellow">Pipeline</span>
              </h2>
              <p className="pipeline-desc">
                Our research doesn't stop at publication. We implement our findings as scalable technologies deployed across the AnyPrice ecosystem and made available to market participants worldwide.
              </p>
              
              <div className="pipeline-steps">
                <div className="step-item">
                  <div className="step-num"><span>STEP</span>01</div>
                  <div className="step-content">
                    <h4 className="step-title">Economic Research</h4>
                    <p className="step-desc">Study pricing mechanisms, market dynamics, and negotiation behaviors to identify inefficiencies and develop theoretical frameworks.</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-num"><span>STEP</span>02</div>
                  <div className="step-content">
                    <h4 className="step-title">Methodology Development</h4>
                    <p className="step-desc">Translate research insights into formal methodologies for Fair Market Value calculation, price discovery, and verification protocols.</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-num"><span>STEP</span>03</div>
                  <div className="step-content">
                    <h4 className="step-title">Technology Implementation</h4>
                    <p className="step-desc">Deploy methodologies as scalable technologies including the Price Negotiation Engine and analytics platforms used across the ecosystem.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="pipeline-right">
              <div className="stats-grid">
                <div className="stat-card">
                  <span className="stat-num">47+</span>
                  <span className="stat-label">GLOBAL MARKETS</span>
                </div>
                <div className="stat-card">
                  <span className="stat-num">38+</span>
                  <span className="stat-label">PUBLICATIONS</span>
                </div>
                <div className="stat-card">
                  <span className="stat-num">4</span>
                  <span className="stat-label">RESEARCH DOMAINS</span>
                </div>
                <div className="stat-card">
                  <span className="stat-num">5</span>
                  <span className="stat-label">ECOSYSTEM DIVISIONS</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 6: About CTA */}
        <section className="about-cta-section">
          <div className="about-cta-container">
            <span className="cta-badge">RESEARCH COMMUNITY</span>
            
            <h2 className="cta-title">
              Join the <span className="text-yellow">Economics of Truth</span>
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

export default About;
