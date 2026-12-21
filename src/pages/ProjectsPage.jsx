import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/common/SectionHeader';

export const ProjectsPage = () => {
  const { data } = usePortfolio();
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(() => {
    const derived = data.projects
      .map((p) => (p.category || '').split('/')[0].trim().toUpperCase())
      .filter(Boolean);
    return ['ALL', ...Array.from(new Set(derived))];
  }, [data.projects]);

  const effectiveFilter = categories.includes(activeFilter) ? activeFilter : 'ALL';

  const filteredProjects = effectiveFilter === 'ALL'
    ? data.projects
    : data.projects.filter((p) => (p.category || '').toUpperCase().includes(effectiveFilter));

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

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
              type="button"
              onClick={() => setActiveFilter(cat)}
              className={`tech-pill ${effectiveFilter === cat ? 'active' : ''}`}
              style={{
                cursor: 'pointer',
                backgroundColor: effectiveFilter === cat ? 'var(--color-bg-dark)' : 'transparent',
                color: effectiveFilter === cat ? '#FFFFFF' : 'var(--color-text-secondary)',
                borderColor: effectiveFilter === cat ? 'var(--color-bg-dark)' : 'var(--color-border)',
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
        {filteredProjects.length === 0 ? (
          <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-3xl)', textAlign: 'center' }}>
            <p style={{ color: 'var(--color-text-secondary)' }}>No projects found in this category.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))', gap: 'var(--space-2xl)' }}>
            {filteredProjects.map((proj) => (
              <article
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
                <div style={{ aspectRatio: '16 / 10', overflow: 'hidden', backgroundColor: '#E2DFD7', borderBottom: 'var(--border-light)' }}>
                  <img
                    src={proj.image || '/project-placeholder.svg'}
                    alt={proj.title}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>

                <div style={{ padding: 'var(--space-xl)', display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1, justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-accent)', marginBottom: '4px', gap: '8px' }}>
                      <span>{proj.category}</span>
                      <span>{proj.year}</span>
                    </div>

                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', textTransform: 'uppercase', marginBottom: '4px' }}>
                      {proj.title}
                    </h3>

                    {proj.client && (
                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '10px' }}>
                        CLIENT: {proj.client}
                      </div>
                    )}

                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: '16px' }}>
                      {proj.description}
                    </p>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                      {(proj.tags || []).map((t) => (
                        <span key={t} className="tech-pill">{t}</span>
                      ))}
                    </div>
                  </div>

                  <div style={{ paddingTop: '12px', borderTop: 'var(--border-light)' }}>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      className="link-arrow accent"
                      style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer' }}
                    >
                      VIEW CASE STUDY DETAILS <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Case Study Detail Modal */}
        {selectedProject && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.78)',
              backdropFilter: 'blur(6px)',
              zIndex: 300,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'var(--space-lg)'
            }}
            onClick={() => setSelectedProject(null)}
          >
            <div
              style={{
                maxWidth: '780px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                backgroundColor: 'var(--color-bg-card)',
                border: 'var(--border-light)',
                borderRadius: 'var(--radius-sm)'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ position: 'relative', aspectRatio: '16 / 9', backgroundColor: '#E2DFD7' }}>
                <img
                  src={selectedProject.image || '/project-placeholder.svg'}
                  alt={selectedProject.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close case study"
                  style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: 'rgba(17, 17, 17, 0.8)',
                    color: '#FFFFFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: 'var(--space-2xl)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-accent)', marginBottom: '8px' }}>
                  <span>{selectedProject.category}</span>
                  <span>{selectedProject.index || selectedProject.year}</span>
                </div>

                <h2 id="project-modal-title" style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', textTransform: 'uppercase', marginBottom: '8px' }}>
                  {selectedProject.title}
                </h2>

                {selectedProject.client && (
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', marginBottom: '16px' }}>
                    CLIENT: {selectedProject.client} • YEAR: {selectedProject.year}
                  </p>
                )}

                <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.65, marginBottom: '20px' }}>
                  {selectedProject.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
                  {(selectedProject.tags || []).map((t) => (
                    <span key={t} className="tech-pill">{t}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', paddingTop: '16px', borderTop: 'var(--border-light)' }}>
                  <Link to="/contact" className="btn-pill btn-pill-accent" onClick={() => setSelectedProject(null)}>
                    START A SIMILAR PROJECT <ArrowUpRight size={15} />
                  </Link>
                  <button type="button" onClick={() => setSelectedProject(null)} className="btn-pill btn-pill-outline">
                    CLOSE
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
