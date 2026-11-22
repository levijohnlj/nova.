import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../common/SectionHeader';

export const SelectedWork = () => {
  const { data } = usePortfolio();
  const { projects } = data;

  return (
    <section className="selected-work-section" id="work">
      <div className="site-container">
        <SectionHeader
          title="SELECTED WORK"
          description="A SELECTION OF RECENT PROJECTS SPANNING ENTERPRISE PLATFORMS, CONSUMER PRODUCTS, AND BRAND EXPERIENCES."
        />

        {/* Major Work Items with alternating layout */}
        <div className="work-list">
          {projects.map((proj) => (
            <div
              key={proj.id}
              className={`work-card-row no-media ${proj.reverse ? 'reverse' : ''}`}
            >
              {/* Info Container */}
              <div className="work-info-container">
                <div className="work-meta-header">
                  <span className="tag-meta accent">{proj.category}</span>
                  <span>{proj.index}</span>
                </div>

                <h3 className="work-title">{proj.title}</h3>

                <p className="work-desc">{proj.description}</p>

                <div className="work-tech-tags">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="tech-pill">
                      {tag}
                    </span>
                  ))}
                </div>

                <div>
                  <Link to="/projects" className="link-arrow accent">
                    VIEW CASE STUDY <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
