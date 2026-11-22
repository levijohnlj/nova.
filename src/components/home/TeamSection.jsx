import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../common/SectionHeader';

export const TeamSection = () => {
  const { data } = usePortfolio();
  const { team } = data;

  const leadership = team.filter((m) => m.featured);
  const specialists = team.filter((m) => !m.featured);

  return (
    <section className="team-section" id="about">
      <div className="site-container">
        <SectionHeader
          title="THE PEOPLE BEHIND NOVA"
          description="A tight-knit collective of veteran engineers, designers, and creative directors who work directly on your product."
        />

        <div className="team-grid">
          {/* Leadership Cards (2 large) */}
          {leadership.map((member) => (
            <div key={member.id} className="team-card featured">
              <div className="team-photo-container">
                <img src={member.image} alt={member.name} loading="lazy" />
              </div>
              <span className="team-role-tag">{member.role}</span>
              <h3 className="team-name">{member.name}</h3>
              <p className="team-title">{member.title}</p>
            </div>
          ))}

          {/* Specialists (4 columns) */}
          {specialists.map((member) => (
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
    </section>
  );
};
