import React from 'react';

const ResearchPillars = () => {
  const pillars = [
    {
      id: "01 \u2014 RESEARCH",
      title: "Pricing Research",
      description: "Investigation into pricing manipulation and imposed valuations across asset classes. We expose how markets have deviated from negotiation-based discovery to authority-imposed pricing.",
      exampleTitle: "Stock Valuations:",
      exampleBoldText: " Financial media declares companies worth $2,000/share with no real underlying value.",
      exampleItalicText: "Who verifies these claims? AnyPrice challenges institutional narratives through independent research."
    },
    {
      id: "02 \u2014 METHODOLOGY",
      title: "Fair Market Value vs Perceived Value",
      description: "Development of transparent methodologies that distinguish between Fair Market Value (based on negotiation and data) and Perceived Value (imposed by authorities without accountability).",
      exampleTitle: "Gold Standard Manipulation:",
      exampleBoldText: " Governments forced gold surrender, then nearly doubled its price. Who decided? Based on what data?",
      exampleItalicText: "We investigate historical pricing manipulation and governmental control mechanisms."
    },
    {
      id: "03 \u2014 TECHNOLOGY",
      title: "Transparent Negotiation Framework",
      description: "Technology platform restoring negotiation-based price discovery. Before fiat currency, people negotiated directly. Today, prices are imposed. We're returning power to participants.",
      exampleTitle: "Californium Pricing:",
      exampleBoldText: " Sources claim $27M per gram. Where does this number come from? What methodology?",
      exampleItalicText: "AnyPrice demands transparent pricing methodologies for all commodities and rare earth metals."
    }
  ];

  return (
    <section className="pillars-section">
      <div className="pillars-container">
        <div className="pillars-header">
          <div className="pillars-header-left">
            <div className="section-badge">
              <span className="badge-line"></span>
              <span className="badge-text">RESEARCH FOCUS</span>
            </div>
            <h2 className="section-title">
              Three Pillars of <br />
              <span className="text-yellow">Pricing Science</span>
            </h2>
          </div>
          <div className="pillars-header-right">
            <p className="mission-text">
              Our research agenda is structured around exposing pricing manipulation across global markets. We investigate how elites, institutions, and governments impose prices rather than allowing true market discovery through transparent negotiation.
            </p>
          </div>
        </div>
        
        <div className="pillars-grid">
          {pillars.map((pillar, index) => (
            <div className="pillar-card" key={index}>
              <span className="pillar-id">{pillar.id}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.description}</p>
              
              <div className="pillar-example">
                <span className="example-badge">RESEARCH EXAMPLE</span>
                <p className="example-main">
                  <strong>{pillar.exampleTitle}</strong>{pillar.exampleBoldText}
                </p>
                <p className="example-italic">{pillar.exampleItalicText}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ResearchPillars;
