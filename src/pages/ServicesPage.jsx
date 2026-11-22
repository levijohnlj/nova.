import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/common/SectionHeader';

export const ServicesPage = () => {
  const { data } = usePortfolio();
  const { services } = data;

  return (
    <main style={{ padding: 'var(--space-4xl) 0' }}>
      <div className="site-container">
        <SectionHeader
          marker="CAPABILITIES & DELIVERABLES"
          title="SERVICES & PRACTICE"
          description="How we partner with companies: high-velocity software engineering, precision product design, and cinematic media."
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3xl)' }}>
          {services.map((service) => (
            <div
              key={service.id}
              style={{
                backgroundColor: 'var(--color-bg-card)',
                border: 'var(--border-light)',
                borderRadius: 'var(--radius-sm)',
                padding: 'var(--space-2xl)',
                display: 'grid',
                gridTemplateColumns: '80px 1.25fr 2fr',
                gap: 'var(--space-2xl)'
              }}
            >
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-accent)' }}>
                {service.number}
              </div>

              <div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', textTransform: 'uppercase', marginBottom: '8px' }}>
                  {service.title}
                </h3>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  {service.summary}
                </p>
                <div style={{ marginTop: '24px' }}>
                  <Link to="/contact" className="btn-pill btn-pill-dark" style={{ padding: '8px 18px', fontSize: '0.75rem' }}>
                    INQUIRE ABOUT THIS SERVICE <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>

              <div>
                <p style={{ fontSize: '1rem', color: 'var(--color-text-primary)', lineHeight: 1.6, marginBottom: '24px' }}>
                  {service.description}
                </p>

                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8125rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-muted)', marginBottom: '12px' }}>
                  CORE DELIVERABLES:
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  {service.deliverables.map((item) => (
                    <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>
                      <CheckCircle2 size={15} color="var(--color-accent)" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
