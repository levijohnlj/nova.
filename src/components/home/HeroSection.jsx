import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const HeroSection = () => {
  const { data } = usePortfolio();
  const { hero } = data;

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section" id="hero">
      <div className="site-container">
        {/* Top Text Grid */}
        <div className="hero-top-grid">
          <div>
            <h1 className="hero-main-title">
              {hero.headline.split('\n').map((line, i, arr) => (
                <React.Fragment key={i}>
                  {line}
                  {i < arr.length - 1 && <br />}
                </React.Fragment>
              ))}
            </h1>
          </div>

          <div className="hero-side-content">
            <p className="hero-description">
              {hero.description}
            </p>

            <div className="hero-cta-group">
              <button
                onClick={scrollToWork}
                className="btn-pill btn-pill-dark"
                id="hero-view-work-btn"
              >
                {hero.primaryCta.text}
              </button>

              <Link to="/services" className="link-arrow">
                {hero.secondaryCta.text}
              </Link>
            </div>
          </div>
        </div>

        {/* 3-Image Editorial Composition Matching Screenshot */}
        <div className="hero-gallery">
          {hero.gallery.map((item, index) => (
            <div
              key={item.id}
              className={`hero-gallery-item ${item.tall ? 'tall' : ''} ${index === 2 ? 'hide-tablet' : ''}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading={index === 0 ? 'eager' : 'lazy'}
              />
              <div className="hero-gallery-caption">
                {item.caption}
              </div>
            </div>
          ))}
        </div>

        {/* Ticker Subbar */}
        <div className="ticker-subbar">
          <div>
            {hero.ticker.join('  /  ')}
          </div>
          <button
            onClick={scrollToWork}
            className="link-arrow"
            style={{ fontSize: '0.6875rem' }}
          >
            SCROLL TO EXPLORE <ArrowDown size={12} />
          </button>
        </div>
      </div>
    </section>
  );
};
