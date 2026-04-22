import React from 'react';

const HeroRight = () => {
  return (
    <div className="hero-right">
      <div className="card live-feed-card">
        <div className="card-header">
          <span className="card-title">LIVE INTELLIGENCE FEED</span>
          <span className="live-dot"></span>
        </div>
        <div className="feed-items">
          <div className="feed-item">
            <span className="item-name">CRUDE OIL (WTI)</span>
            <span className="item-value text-dark">$74.30</span>
          </div>
          <div className="feed-item">
            <span className="item-name">GOLD SPOT</span>
            <span className="item-value text-green">$2,043</span>
          </div>
          <div className="feed-item">
            <span className="item-name">COPPER (LME)</span>
            <span className="item-value text-yellow">$8,421</span>
          </div>
          <div className="feed-item">
            <span className="item-name">NAT GAS (HENRY)</span>
            <span className="item-value text-dark">$2.89</span>
          </div>
        </div>
      </div>

      <div className="card ecosystem-card">
        <div className="card-header">
          <span className="card-title">ECOSYSTEM NETWORK</span>
        </div>
        <div className="network-items">
          <div className="network-item">
            <span className="dot dot-green"></span>
            <span className="net-name">AnyPrice R&D LLC</span>
            <span className="net-status text-green">ACTIVE</span>
          </div>
          <div className="network-item">
            <span className="dot dot-yellow"></span>
            <span className="net-name">AnyPrice LLC</span>
          </div>
          <div className="network-item">
            <span className="dot dot-yellow"></span>
            <span className="net-name">AnyPrice RTV LLC</span>
          </div>
          <div className="network-item">
            <span className="dot dot-yellow"></span>
            <span className="net-name">AnyPrice Capital</span>
          </div>
          <div className="network-item">
            <span className="dot dot-yellow"></span>
            <span className="net-name">AnyPrice Trust</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroRight;
