import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../common/SectionHeader';

export const ProcessSection = () => {
  const { data } = usePortfolio();
  const { process } = data;

  return (
    <section className="process-section" id="process">
      <div className="site-container">
        <SectionHeader
          marker={process.marker}
          title={process.title}
          description={process.description}
        />

        <div className="process-grid">
          {process.steps.map((step) => (
            <div key={step.number} className="process-card">
              <span className="process-number">{step.number}</span>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
