import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../common/SectionHeader';

export const BeyondSoftware = () => {
  const { data } = usePortfolio();
  const { beyondSoftware } = data;

  return (
    <section className="beyond-software-section" id="media">
      <div className="site-container">
        <SectionHeader
          title={beyondSoftware.title}
          description={beyondSoftware.description}
        />

        <div className="beyond-software-grid">
          {/* Main Cinematic Feature */}
          <div className="media-feature-large">
            <img
              src={beyondSoftware.images.large}
              alt="Media Production Set"
              loading="lazy"
            />
            <div className="hero-gallery-caption">
              STUDIO FILM & PHOTOGRAPHY SET — LONDON
            </div>
          </div>

          {/* Side Content & Secondary Visual */}
          <div className="media-feature-side">
            <div className="media-feature-card">
              <span className="tag-meta accent" style={{ display: 'block', marginBottom: '8px' }}>
                IN-HOUSE STUDIO
              </span>
              <p>{beyondSoftware.callout}</p>
              <div style={{ marginTop: '20px' }}>
                <Link to="/contact" className="link-arrow">
                  EXPLORE MEDIA PRODUCTION <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="media-feature-thumb">
              <img
                src={beyondSoftware.images.thumb}
                alt="Product Photography"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
