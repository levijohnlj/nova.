import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const CtaBanner = () => {
  const { data } = usePortfolio();
  const { cta } = data;

  return (
    <section className="bottom-cta-section" id="contact-cta">
      <div className="site-container">
        <div className="bottom-cta-grid">
          <div className="bottom-cta-left">
            <span className="section-marker dark" style={{ marginBottom: '16px', display: 'inline-block' }}>
              ENGAGEMENT / GET IN TOUCH
            </span>
            <h2>
              HAVE A<br />
              PROBLEM<br />
              WORTH<br />
              SOLVING?
            </h2>
            <p>{cta.description}</p>
          </div>

          <div className="bottom-cta-actions">
            <Link to={cta.primaryCta.link} className="btn-pill btn-pill-accent" style={{ width: '100%' }}>
              {cta.primaryCta.text} <ArrowUpRight size={16} />
            </Link>

            <Link to={cta.secondaryCta.link} className="btn-pill btn-pill-outline-dark" style={{ width: '100%' }}>
              {cta.secondaryCta.text}
            </Link>
          </div>
        </div>

        <div className="bottom-cta-footer-note">
          <div>
            DIRECT INQUIRIES: <a href={`mailto:${cta.email}`} style={{ color: '#FFFFFF', textDecoration: 'underline' }}>{cta.email}</a>
          </div>
          <div>
            {cta.actionNote}
          </div>
        </div>
      </div>
    </section>
  );
};
