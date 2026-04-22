import React from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './Contact.css';

const Contact = () => {
  return (
    <div className="c-page">
      <Header activeLink="contact" />
      
      <main className="c-content">
        <section className="c-hero">
          <div className="c-container">
            <div className="c-hero-center">
              <div className="section-badge center-badge">
                <span className="badge-line"></span>
                <span className="badge-text">GET IN TOUCH</span>
              </div>
              <h1 className="c-main-title">
                Contact Our <span className="text-yellow">Research Team</span>
              </h1>
              <p className="c-hero-desc">
                Reach out to discuss collaboration opportunities, access research publications, or learn more about our methodologies and technologies.
              </p>
            </div>
            
            <div className="c-grid">
              {/* Form Column */}
              <div className="c-form-col">
                <form className="c-form-card">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">NAME</label>
                      <input type="text" id="name" placeholder="Your full name" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">EMAIL</label>
                      <input type="email" id="email" placeholder="Your email address" />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="org">ORGANIZATION</label>
                      <input type="text" id="org" placeholder="Company or Institution" />
                    </div>
                    <div className="form-group">
                      <label htmlFor="type">INQUIRY TYPE</label>
                      <select id="type">
                        <option value="">Select inquiry type</option>
                        <option value="partnership">Research Partnership</option>
                        <option value="publication">Publication Access</option>
                        <option value="licensing">Technology Licensing</option>
                        <option value="data">Data Partnership</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="form-group full-width">
                    <label htmlFor="message">MESSAGE</label>
                    <textarea id="message" rows="8" placeholder="How can we help you?"></textarea>
                  </div>
                  
                  <button type="submit" className="c-submit-btn">
                    SEND MESSAGE <span className="plane-icon">&rarr;</span>
                  </button>
                </form>
              </div>
              
              {/* Info Column */}
              <div className="c-info-col">
                <div className="info-stack">
                  {/* Email Card */}
                  <div className="info-card">
                    <span className="info-label">EMAIL</span>
                    <p className="info-value">research@anyprice.com</p>
                  </div>
                  
                  {/* Institute Card */}
                  <div className="info-card">
                    <span className="info-label">RESEARCH INSTITUTE</span>
                    <div className="info-text-group">
                      <p className="info-value-bold">AnyPrice R&D LLC</p>
                      <p className="info-subtext">Research & Technology Division</p>
                      <p className="info-subtext">Part of the AnyPrice Ecosystem</p>
                    </div>
                  </div>
                  
                  {/* Response Time Card */}
                  <div className="info-card">
                    <span className="info-label">RESPONSE TIME</span>
                    <p className="info-paragraph">
                      Our research team typically responds to inquiries within 2-3 business days. For urgent partnership or collaboration discussions, please indicate priority in your message.
                    </p>
                    <p className="info-paragraph mt-1">
                      For general AnyPrice ecosystem inquiries, please visit the main AnyPrice LLC contact page.
                    </p>
                  </div>
                  
                  {/* Common Inquiries Card */}
                  <div className="info-card highlight-info">
                    <span className="info-label">COMMON INQUIRIES</span>
                    <div className="inquiry-list">
                      <div className="inquiry-item">
                        <p className="i-title">Research Partnerships</p>
                        <p className="i-desc">Joint research initiatives and collaborations</p>
                      </div>
                      <div className="inquiry-item">
                        <p className="i-title">Publication Access</p>
                        <p className="i-desc">Requesting research papers and reports</p>
                      </div>
                      <div className="inquiry-item">
                        <p className="i-title">Technology Licensing</p>
                        <p className="i-desc">PNE and FMV platform integration</p>
                      </div>
                      <div className="inquiry-item">
                        <p className="i-title">Data Partnerships</p>
                        <p className="i-desc">Market data collaboration opportunities</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Contact;
