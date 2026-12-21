import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Film, Camera, Box, X } from 'lucide-react';
import { SectionHeader } from '../components/common/SectionHeader';

export const MediaPage = () => {
  const [selectedMedia, setSelectedMedia] = useState(null);

  useEffect(() => {
    if (!selectedMedia) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedMedia(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedMedia]);

  const mediaItems = [
    {
      id: 'm1',
      title: 'Architectural Minimalism — Brand Film',
      client: 'Kanso Spatial Studio',
      type: 'CINEMATOGRAPHY',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
      duration: '02:45',
      aspect: '16/9'
    },
    {
      id: 'm2',
      title: 'Aura Luxury Essentials — Commercial Product Reel',
      client: 'Aura Paris',
      type: 'PRODUCT PHOTOGRAPHY',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
      duration: '01:15',
      aspect: '4/5'
    },
    {
      id: 'm3',
      title: 'Studio Lighting & Set Direction',
      client: 'Nova Studio Originals',
      type: 'STUDIO PRODUCTION',
      image: 'https://images.unsplash.com/photo-1579208575657-c595a053b977?auto=format&fit=crop&w=1000&q=80',
      duration: 'PHOTO SET',
      aspect: '16/10'
    },
    {
      id: 'm4',
      title: 'Procedural Glass & Refraction Study',
      client: 'Valkyrie Visuals',
      type: '3D MOTION & CGI',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
      duration: '00:45',
      aspect: '16/9'
    }
  ];

  return (
    <main style={{ padding: 'var(--space-4xl) 0' }}>
      <div className="site-container">
        <SectionHeader
          marker="IN-HOUSE STUDIO / PRODUCTION"
          title="MEDIA & CONTENT PORTFOLIO"
          description="Cinematic motion, high-definition commercial photography, and 3D visual storytelling that command attention."
        />

        {/* Media Pillars */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-lg)', marginBottom: 'var(--space-3xl)' }}>
          <div style={{ padding: 'var(--space-xl)', background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
            <Film size={24} color="var(--color-accent)" style={{ marginBottom: '12px' }} />
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9375rem', textTransform: 'uppercase', marginBottom: '8px' }}>
              COMMERCIAL CINEMATOGRAPHY
            </h4>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              4K/6K cinema pipeline, RED & ARRI packages, lighting design, and documentary-grade storytelling.
            </p>
          </div>

          <div style={{ padding: 'var(--space-xl)', background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
            <Camera size={24} color="var(--color-accent)" style={{ marginBottom: '12px' }} />
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9375rem', textTransform: 'uppercase', marginBottom: '8px' }}>
              PRODUCT & LIFESTYLE PHOTOGRAPHY
            </h4>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              Precision e-commerce flatlays, editorial lifestyle campaigns, and high-resolution lookbooks.
            </p>
          </div>

          <div style={{ padding: 'var(--space-xl)', background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)' }}>
            <Box size={24} color="var(--color-accent)" style={{ marginBottom: '12px' }} />
            <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '0.9375rem', textTransform: 'uppercase', marginBottom: '8px' }}>
              3D & MOTION GRAPHICS
            </h4>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              Houdini & Blender procedural simulations, UI motion choreography, and brand hero animations.
            </p>
          </div>
        </div>

        {/* Media Showcase Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 360px), 1fr))', gap: 'var(--space-2xl)' }}>
          {mediaItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedMedia(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedMedia(item);
                }
              }}
              style={{
                cursor: 'pointer',
                backgroundColor: 'var(--color-bg-card)',
                border: 'var(--border-light)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
                transition: 'transform var(--transition-fast)'
              }}
            >
              <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden', background: '#000' }}>
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }}
                />
                {item.duration !== 'PHOTO SET' && (
                  <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div
                      style={{
                        width: '54px',
                        height: '54px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(255, 77, 46, 0.9)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#FFFFFF',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.3)'
                      }}
                    >
                      <Play size={22} style={{ marginLeft: '3px' }} />
                    </div>
                  </div>
                )}
                <div style={{ position: 'absolute', bottom: '12px', right: '12px', background: 'rgba(0,0,0,0.7)', color: '#fff', padding: '4px 8px', borderRadius: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.6875rem' }}>
                  {item.duration}
                </div>
              </div>

              <div style={{ padding: 'var(--space-lg)' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-accent)', textTransform: 'uppercase', marginBottom: '4px' }}>
                  {item.type} — {item.client}
                </div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.125rem', textTransform: 'uppercase' }}>
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Media Lightbox Modal */}
        {selectedMedia && (
          <div
            role="dialog"
            aria-modal="true"
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.85)',
              backdropFilter: 'blur(8px)',
              zIndex: 300,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 'var(--space-xl)'
            }}
            onClick={() => setSelectedMedia(null)}
          >
            <div
              style={{
                maxWidth: '900px',
                width: '100%',
                backgroundColor: 'var(--color-bg-dark)',
                border: 'var(--border-dark)',
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ position: 'relative', aspectRatio: '16/9', background: '#000' }}>
                {selectedMedia.videoUrl ? (
                  <video
                    src={selectedMedia.videoUrl}
                    poster={selectedMedia.image}
                    controls
                    autoPlay
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                ) : (
                  <>
                    <img
                      src={selectedMedia.image}
                      alt={selectedMedia.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', background: 'rgba(0,0,0,0.45)', padding: '24px', textAlign: 'center' }}>
                      <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', letterSpacing: '0.08em', color: 'var(--color-accent)', marginBottom: '8px' }}>
                        {selectedMedia.duration === 'PHOTO SET' ? 'STILL PREVIEW' : 'VIDEO REEL NOT YET ATTACHED'}
                      </p>
                      <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', textTransform: 'uppercase', marginBottom: '12px' }}>{selectedMedia.title}</p>
                      {selectedMedia.duration !== 'PHOTO SET' && (
                        <Link to="/contact" className="btn-pill btn-pill-accent" onClick={() => setSelectedMedia(null)}>
                          REQUEST FULL REEL
                        </Link>
                      )}
                    </div>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedMedia(null)}
                  aria-label="Close preview"
                  style={{
                    position: 'absolute',
                    top: '14px',
                    right: '14px',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: 'rgba(0,0,0,0.75)',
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

              <div style={{ padding: 'var(--space-xl)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                <div>
                  <h3 style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: '1.125rem', textTransform: 'uppercase' }}>{selectedMedia.title}</h3>
                  <p style={{ color: 'var(--color-text-light-secondary)', fontSize: '0.8125rem' }}>Client: {selectedMedia.client}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMedia(null)}
                  className="btn-pill btn-pill-outline-dark"
                >
                  CLOSE PREVIEW
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
