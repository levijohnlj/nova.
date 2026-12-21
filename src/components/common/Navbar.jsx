import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { data } = usePortfolio();

  const navLinks = [
    { label: 'WORK', path: '/#work', isHash: true },
    { label: 'SERVICES', path: '/#services', isHash: true },
    { label: 'ABOUT', path: '/about', isHash: false },
    { label: 'MEDIA', path: '/#media', isHash: true },
    { label: 'TEAM', path: '/#team', isHash: true },
    { label: 'CONTACT', path: '/contact', isHash: false }
  ];

  const isLinkActive = (link) => {
    if (link.isHash) {
      return location.pathname === '/' && location.hash === link.path.slice(1);
    }
    return location.pathname === link.path;
  };

  const handleNavClick = (link) => {
    setMobileMenuOpen(false);
    if (link.isHash && location.pathname === '/') {
      const targetId = link.path.replace('/#', '');
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <header className="site-header" id="main-header">
        <div className="site-container header-inner">
          <Link to="/" className="brand-logo" id="brand-logo">
            {data.studio.name}
            <span className="brand-logo-dot">.</span>
          </Link>

          <nav className="nav-desktop">
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className={`nav-link ${isLinkActive(link) ? 'active' : ''}`}
                    onClick={() => handleNavClick(link)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <Link to="/contact" className="btn-pill btn-pill-dark" id="nav-cta-btn">
              START PROJECT <ArrowUpRight size={15} />
            </Link>

            <button
              className="mobile-menu-toggle"
              id="mobile-menu-toggle"
              aria-label="Toggle Navigation Menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-drawer" onClick={(e) => e.stopPropagation()}>
            <div>
              <div className="mobile-drawer-header">
                <span className="brand-logo">{data.studio.name}<span className="brand-logo-dot">.</span></span>
                <button
                  className="mobile-menu-toggle"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>

              <ul className="mobile-nav-links">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="mobile-nav-link"
                      onClick={() => handleNavClick(link)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/admin"
                    className="mobile-nav-link"
                    style={{ fontSize: '1rem', color: 'var(--color-accent)' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    ADMIN PORTAL
                  </Link>
                </li>
              </ul>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <Link
                to="/contact"
                className="btn-pill btn-pill-accent"
                style={{ width: '100%' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                START PROJECT <ArrowUpRight size={15} />
              </Link>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-text-muted)' }}>
                {data.studio.email}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
