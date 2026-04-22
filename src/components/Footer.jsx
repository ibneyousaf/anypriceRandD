import React from 'react';
import logo from '../../assets/logo.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <img src={logo} alt="AnyPrice R&D" className="footer-logo" />
            <p className="footer-desc">
              Research and pricing intelligence division focused on fair market value development and negotiation technologies.
            </p>
          </div>
          
          <div className="footer-links">
            <div className="link-group">
              <h4 className="link-heading">Research</h4>
              <ul>
                <li><a href="#research">Research Areas</a></li>
                <li><a href="#technologies">Technologies</a></li>
                <li><a href="#publications">Publications</a></li>
              </ul>
            </div>
            
            <div className="link-group">
              <h4 className="link-heading">Institute</h4>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#partnerships">Partnerships</a></li>
              </ul>
            </div>
            
            <div className="link-group">
              <h4 className="link-heading">Legal</h4>
              <ul>
                <li><a href="#terms">Terms & Conditions</a></li>
                <li><a href="#privacy">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 AnyPrice LLC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
