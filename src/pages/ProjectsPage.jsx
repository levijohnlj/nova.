import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/common/SectionHeader';

export const ProjectsPage = () => {
  const { data } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState('ALL');

  const categories = ['ALL', 'FINTECH', 'ECOMMERCE', 'MEDIA & PRODUCTION', 'AI & ML'];

  const filteredProjects = activeFilter === 'ALL'
    ? data.projects
    : data.projects.filter((p) => p.category.toUpperCase().includes(activeFilter));

  return (
    <main style={{ padding: 'var(--space-4xl) 0' }}>
      <div className="site-container">
        <SectionHeader
          marker="PORTFOLIO / CASE STUDIES"
          title="SELECTED PROJECTS"
          description="A comprehensive archive of software systems, web platforms, and cinematic brand identities engineered by Nova."
        />

        {/* Filter Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: 'var(--space-3xl)' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`tech-pill ${activeFilter === cat ? 'active' : ''}`}
              style={{
                cursor: 'pointer',
                backgroundColor: activeFilter === cat ? 'var(--color-bg-dark)' : 'transparent',
                color: activeFilter === cat ? '#FFFFFF' : 'var(--color-text-secondary)',
                borderColor: activeFilter === cat ? 'var(--color-bg-dark)' : 'var(--color-border)',
                padding: '8px 16px',
                fontSize: '0.75rem',
                borderRadius: 'var(--radius-pill)'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: 'var(--space-2xl)' }}>
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              style={{
                backgroundColor: 'var(--color-bg-card)',
                border: 'var(--border-light)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ padding: 'var(--space-xl)', display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1, justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-accent)', marginBottom: '4px' }}>
                    <span>{proj.category}</span>
                    <span>{proj.year}</span>
                  </div>

                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', textTransform: 'uppercase', marginBottom: '8px' }}>
                    {proj.title}
                  </h3>

                  <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
                    {proj.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                    {proj.tags.map((t) => (
                      <span key={t} className="tech-pill">{t}</span>
                    ))}
                  </div>
                </div>

                <div style={{ paddingTop: '12px', borderTop: 'var(--border-light)' }}>
                  <span className="link-arrow accent">
                    VIEW ARCHITECTURE SPEC <ArrowUpRight size={13} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};
