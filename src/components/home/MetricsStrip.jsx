import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export const MetricsStrip = () => {
  const { data } = usePortfolio();
  const { metrics } = data;

  const partnerLogos = [
    'AURA PARIS',
    'AETHEL CAPITAL',
    'HORIZON LABS',
    'KANSO SPATIAL',
    'KINESIS MEDIA',
    'VALKYRIE DATA'
  ];

  return (
    <section className="metrics-section" id="metrics">
      <div className="site-container">
        <div className="metrics-layout">
          <div className="metrics-statement">
            <span className="section-marker" style={{ marginBottom: '12px' }}>
              PROVEN TRACK RECORD
            </span>
            <h2>
              SMALL TEAM.<br />
              BIG PROBLEMS.<br />
              PRACTICAL<br />
              SOLUTIONS.
            </h2>
            <p>{metrics.description}</p>
          </div>

          <div className="metrics-cards-grid">
            {metrics.stats.map((stat) => (
              <div key={stat.label} className="metric-card">
                <div className="metric-number">{stat.value}</div>
                <div className="metric-label">{stat.label}</div>
                <div className="metric-detail">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Client Partners Bar */}
        <div
          style={{
            marginTop: 'var(--space-3xl)',
            paddingTop: 'var(--space-xl)',
            borderTop: 'var(--border-light)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--space-md)'
          }}
        >
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>
            TRUSTED BY AMBITIOUS TEAMS:
          </span>
          <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap', alignItems: 'center' }}>
            {partnerLogos.map((logo) => (
              <span
                key={logo}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'var(--color-text-secondary)',
                  opacity: 0.75
                }}
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
