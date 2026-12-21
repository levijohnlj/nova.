import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export const NotFoundPage = () => {
  return (
    <main style={{ padding: 'var(--space-5xl) 0' }}>
      <div className="site-container" style={{ maxWidth: '640px', textAlign: 'center' }}>
        <span className="tag-meta accent" style={{ display: 'inline-block', marginBottom: '16px' }}>
          ERROR / 404
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
            lineHeight: 0.95,
            textTransform: 'uppercase',
            marginBottom: '16px'
          }}
        >
          PAGE NOT FOUND
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.6, marginBottom: '32px' }}>
          The page you are looking for does not exist or has been moved.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <Link to="/" className="btn-pill btn-pill-dark">
            <ArrowLeft size={15} /> BACK TO HOME
          </Link>
          <Link to="/contact" className="btn-pill btn-pill-accent">
            CONTACT US <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </main>
  );
};
