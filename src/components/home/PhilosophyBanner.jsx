import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export const PhilosophyBanner = () => {
  const { data } = usePortfolio();
  const { philosophy } = data;

  return (
    <section className="philosophy-banner" id="philosophy">
      <div className="site-container philosophy-grid">
        <div>
          <span className="section-marker">{philosophy.marker}</span>
        </div>
        <div className="philosophy-content">
          <h2>{philosophy.headline}</h2>
          <p>{philosophy.description}</p>
        </div>
      </div>
    </section>
  );
};
