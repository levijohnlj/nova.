import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { SectionHeader } from '../common/SectionHeader';

export const ServicesAccordion = () => {
  const { data } = usePortfolio();
  const { services } = data;
  const [activeId, setActiveId] = useState('digital-products');

  const toggleItem = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="services-section" id="services">
      <div className="site-container">
        <SectionHeader
          marker="03 / SERVICES"
          title="WHAT WE DO"
          description="End-to-end capabilities spanning modern software engineering, product design, and cinematic media."
        />

        <div className="services-accordion-list">
          {services.map((item) => {
            const isOpen = activeId === item.id;

            return (
              <div key={item.id} className="accordion-item">
                <button
                  type="button"
                  className="accordion-header"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                >
                  <span className="accordion-num">{item.number}</span>
                  <span className="accordion-title">{item.title}</span>
                  <span className="accordion-summary">{item.summary}</span>
                  <span className="accordion-toggle-icon">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="accordion-body">
                    <div>
                      <p style={{ fontSize: '0.9375rem', color: 'var(--color-text-secondary)', marginBottom: '16px', lineHeight: 1.6 }}>
                        {item.description}
                      </p>
                      <div className="accordion-deliverables">
                        {item.deliverables.map((deliv) => (
                          <span key={deliv} className="tech-pill">
                            {deliv}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end' }}>
                      <Link to="/contact" className="link-arrow accent">
                        DISCUSS {item.title} <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
