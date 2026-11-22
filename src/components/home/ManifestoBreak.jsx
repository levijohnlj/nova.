import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export const ManifestoBreak = () => {
  const { data } = usePortfolio();
  const { manifesto } = data;

  return (
    <section className="manifesto-section" id="manifesto">
      <div className="site-container manifesto-grid">
        <div className="manifesto-left">
          <div className="section-marker dark" style={{ marginBottom: '16px' }}>
            MANIFESTO / CORE APPROACH
          </div>
          <h2>
            WE DON'T<br />
            START WITH<br />
            CODE.
          </h2>
          <p>{manifesto.description}</p>
        </div>

        <div className="manifesto-principles">
          {manifesto.principles.map((p) => (
            <div key={p.title} className="principle-item">
              <div className="principle-title">{p.title}</div>
              <p className="principle-desc">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
