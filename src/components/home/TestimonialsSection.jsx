import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../common/SectionHeader';

export const TestimonialsSection = () => {
  const { data } = usePortfolio();
  const { testimonials } = data;

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="site-container">
        <SectionHeader
          marker="05 / REVIEWS"
          title="VOICES OF ALLIES"
          description="Direct feedback from founders, product heads, and executives who partnered with Nova."
        />

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <blockquote className="testimonial-quote">
                "{t.quote}"
              </blockquote>

              <div className="testimonial-author-meta">
                <div className="testimonial-author-name">{t.author}</div>
                <div className="testimonial-author-title">{t.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
