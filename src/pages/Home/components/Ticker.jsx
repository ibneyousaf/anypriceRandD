import React from 'react';

const Ticker = () => {
  const tickerItems = [
    "MARKET TRANSPARENCY",
    "FAIR MARKET VALUE DEVELOPMENT",
    "PRICE NEGOTIATION ENGINE",
    "ALGORITHMIC PRICE DISCOVERY",
    "ECONOMIC MODELING",
  ];

  // Duplicate items to ensure smooth infinite scroll
  const duplicatedItems = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div className="ticker-wrapper">
      <div className="ticker-track">
        {duplicatedItems.map((item, index) => (
          <div className="ticker-item" key={index}>
            {item} <span className="ticker-slash">///</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
