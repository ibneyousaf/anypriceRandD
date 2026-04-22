import React from 'react';

const MissionSection = () => {
  return (
    <section className="mission-section">
      <div className="mission-container">
        <div className="mission-left">
          <div className="section-badge">
            <span className="badge-line"></span>
            <span className="badge-text">OUR MISSION</span>
          </div>
          <h2 className="section-title">
            Exposing <br />
            Pricing <br />
            <span className="text-yellow">Manipulation</span>
          </h2>
        </div>
        <div className="mission-right">
          <p className="mission-text">
            <strong>AnyPrice R&D believes that the prices of assets are globally incorrect</strong> — inflated, deflated, and manipulated by institutions, governments, and elites who control perceived value rather than allowing true market discovery.
          </p>
          <p className="mission-text">
            Before fiat currency, people exchanged goods through direct negotiation. Each party determined their own value and reached agreements through transparent dialogue. Today, we are imposed prices. The elites control everything — from stock valuations of companies with no real value, to the doubling of gold prices after the gold standard abandonment, to outrageous figures like $27 million per gram for Californium with no transparent methodology.
          </p>
          <p className="mission-text">
            <strong>Who decided these prices? Based on what data?</strong> AnyPrice R&D challenges these authority structures. We investigate Fair Market Value vs Perceived Value. We publish our findings through surveys, research, experiments, and case studies to expose pricing manipulation and return transparency to global markets.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
