import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/common/SectionHeader';

export const AboutPage = () => {
  const { data } = usePortfolio();
  const { team } = data;

  const values = [
    {
      num: '01',
      title: 'SENIOR PRACTITIONERS ONLY',
      desc: 'No junior handoffs or bureaucratic overhead. Every line of code, design token, and camera angle is steered directly by proven specialists.'
    },
    {
      num: '02',
      title: 'ENGINEERED FOR SCALE',
      desc: 'We write clean, modular software built on typed foundations and battle-tested cloud infrastructure that grows seamlessly alongside your revenue.'
    },
    {
      num: '03',
      title: 'CINEMATIC IDENTITY',
      desc: 'Technical excellence without visual distinction fails to command premium positioning. We bridge cutting-edge code with world-class art direction.'
    },
    {
      num: '04',
      title: 'RADICAL TRANSPARENCY',
      desc: 'Direct communication, bi-weekly staging builds, and zero corporate posturing. We operate as an aligned extension of your internal product team.'
    }
  ];

  return (
    <main style={{ padding: 'var(--space-4xl) 0' }}>
      <div className="site-container">
        <SectionHeader
          marker="ABOUT NOVA / OUR COLLECTIVE"
          title="THE STUDIO"
          description="Founded in London & Tokyo, Nova is an independent creative engineering agency operating at the intersection of scalable software and cinematic media."
        />

        {/* Narrative Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 'var(--space-3xl)', marginBottom: 'var(--space-4xl)', alignItems: 'center' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', textTransform: 'uppercase', marginBottom: '16px', lineHeight: 1.1 }}>
              WE BUILT NOVA TO SOLVE THE AGENCY FRAGMENTATION PROBLEM.
            </h3>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: '16px' }}>
              Historically, companies had to hire one software dev shop to write code and a separate creative branding agency to handle visuals. The result was inevitable: disjointed design systems, misaligned goals, and compromised user experiences.
            </p>
            <p style={{ fontSize: '1rem', color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
              Nova combines full-cycle software architecture with a dedicated commercial media and motion studio under one collaborative roof.
            </p>
          </div>

          <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', padding: 'var(--space-2xl)', borderRadius: 'var(--radius-sm)' }}>
            <span className="tag-meta accent" style={{ display: 'block', marginBottom: '12px' }}>STUDIO STATS</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700 }}>2024</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>FOUNDED ACROSS LONDON & TOKYO</div>
              </div>
              <div style={{ height: '1px', background: 'var(--border-light)' }}></div>
              <div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 700 }}>100% INDEPENDENT</div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>FOUNDER-LED & BOOTSTRAPPED</div>
              </div>
            </div>
          </div>
        </div>

        {/* Studio Values */}
        <div style={{ marginBottom: 'var(--space-4xl)' }}>
          <SectionHeader title="OUR CORE PRINCIPLES" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-xl)' }}>
            {values.map((v) => (
              <div key={v.num} style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', padding: 'var(--space-xl)', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-accent)', display: 'block', marginBottom: '8px' }}>
                  {v.num}
                </span>
                <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', textTransform: 'uppercase', marginBottom: '8px' }}>
                  {v.title}
                </h4>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', lineHeight: 1.55 }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div>
          <SectionHeader title="CORE TEAM MEMBERS" description="Meet the senior directors and engineers behind every Nova engagement." />
          <div className="team-grid">
            {team.map((member) => (
              <div key={member.id} className="team-card">
                <div className="team-photo-container">
                  <img src={member.image} alt={member.name} loading="lazy" />
                </div>
                <span className="team-role-tag">{member.role}</span>
                <h4 className="team-name" style={{ fontSize: '1rem' }}>{member.name}</h4>
                <p className="team-title">{member.title}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};
