import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const Footer = () => {
  const { data } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" id="main-footer">
      <div className="site-container">
        {/* Top Header Row */}
        <div className="footer-top-row">
          <div className="footer-statement">
            ENGINEERING & MEDIA FOR AMBITIOUS TEAMS WORLDWIDE.
          </div>
          <Link to="/contact" className="link-arrow">
            WORK WITH US <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Huge Architectural Wordmark */}
        <div className="footer-huge-logo">
          {data.studio.name}
        </div>

        {/* 4-Column Grid */}
        <div className="footer-columns-grid">
          <div>
            <h4 className="footer-col-title">NAVIGATION</h4>
            <ul className="footer-link-list">
              <li><Link to="/projects" className="footer-link-item">SELECTED WORK</Link></li>
              <li><Link to="/services" className="footer-link-item">SERVICES & CAPABILITIES</Link></li>
              <li><Link to="/media" className="footer-link-item">MEDIA PRODUCTION</Link></li>
              <li><Link to="/about" className="footer-link-item">ABOUT THE STUDIO</Link></li>
              <li><Link to="/#team" className="footer-link-item">COLLECTIVE & TEAM</Link></li>
              <li><Link to="/contact" className="footer-link-item">START A PROJECT</Link></li>
              <li><Link to="/admin" className="footer-link-item" style={{ color: 'var(--color-accent)' }}>ADMIN PORTAL</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">CAPABILITIES</h4>
            <ul className="footer-link-list">
              <li><Link to="/services" className="footer-link-item">ENTERPRISE WEB APPS</Link></li>
              <li><Link to="/services" className="footer-link-item">UI/UX DESIGN SYSTEMS</Link></li>
              <li><Link to="/services" className="footer-link-item">HEADLESS COMMERCE</Link></li>
              <li><Link to="/media" className="footer-link-item">CINEMATIC BRAND FILMS</Link></li>
              <li><Link to="/media" className="footer-link-item">3D MOTION & ANIMATION</Link></li>
              <li><Link to="/services" className="footer-link-item">TECHNICAL ADVISORY</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">STUDIOS</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
              <div>
                <strong style={{ color: 'var(--color-text-primary)', display: 'block', marginBottom: '4px' }}>LONDON HQ</strong>
                14 Soho Square, Soho<br />London W1D 3QG, UK
              </div>
              <div>
                <strong style={{ color: 'var(--color-text-primary)', display: 'block', marginBottom: '4px' }}>TOKYO CREATIVE LAB</strong>
                Shibuya Stream, 3-21-3 Shibuya<br />Tokyo 150-0002, Japan
              </div>
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">CONNECT</h4>
            <ul className="footer-link-list">
              <li><a href={`mailto:${data.studio.email}`} className="footer-link-item">{data.studio.email}</a></li>
              <li><a href={`tel:${data.studio.phone}`} className="footer-link-item">{data.studio.phone}</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-link-item">TWITTER / X ↗</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer-link-item">LINKEDIN ↗</a></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="footer-link-item">GITHUB ↗</a></li>
              <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-link-item">INSTAGRAM ↗</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Metadata Row */}
        <div className="footer-bottom-row">
          <div>
            {data.studio.copyright}
          </div>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <span>PRIVACY POLICY</span>
            <span>TERMS OF ENGAGEMENT</span>
            <button
              onClick={scrollToTop}
              className="link-arrow"
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              TOP <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
