import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import './Header.css';

const Header = ({ activeLink }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo-container">
          <img src={logo} alt="AnyPrice R&D" className="logo-image" />
        </Link>
        
        <nav className={`header-nav ${isMobileOpen ? 'open' : ''}`}>
          <ul>
            <li><Link to="/about" className={activeLink === 'about' ? 'active-link' : ''} onClick={() => setIsMobileOpen(false)}>About</Link></li>
            <li><Link to="/research" className={activeLink === 'research' ? 'active-link' : ''} onClick={() => setIsMobileOpen(false)}>Research</Link></li>
            <li><Link to="/technologies" className={activeLink === 'technologies' ? 'active-link' : ''} onClick={() => setIsMobileOpen(false)}>Technologies</Link></li>
            <li><Link to="/insights" className={activeLink === 'insights' ? 'active-link' : ''} onClick={() => setIsMobileOpen(false)}>Insights & Publications</Link></li>
            <li><Link to="/partnerships" className={activeLink === 'partnerships' ? 'active-link' : ''} onClick={() => setIsMobileOpen(false)}>Partnerships</Link></li>
          </ul>
        </nav>
        
        <div className="header-right">
          <div className="header-action">
            <Link to="/contact">
              <button className="btn btn-primary" onClick={() => setIsMobileOpen(false)}>Contact Us</button>
            </Link>
          </div>
          <button className="mobile-menu-toggle" onClick={() => setIsMobileOpen(!isMobileOpen)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              {isMobileOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
