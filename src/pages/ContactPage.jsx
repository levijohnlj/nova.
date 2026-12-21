import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, MapPin, Mail, Phone } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SectionHeader } from '../components/common/SectionHeader';

export const ContactPage = () => {
  const { data, addInquiry } = usePortfolio();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    services: [],
    budget: '$30,000 - $60,000',
    timeline: '1-2 Months',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const serviceOptions = [
    'Web Application / SaaS',
    'Design System & UI/UX',
    'Mobile Application',
    'Cinematic Media / Film',
    'Commercial Photography',
    'Technical Advisory'
  ];

  const budgetOptions = [
    '<$15,000',
    '$15,000 - $30,000',
    '$30,000 - $60,000',
    '$60,000 - $120,000',
    '$120,000+'
  ];

  const timelineOptions = [
    'ASAP (< 1 Month)',
    '1-2 Months',
    '3-6 Months',
    '6+ Months'
  ];

  const toggleService = (srv) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(srv)
        ? prev.services.filter((s) => s !== srv)
        : [...prev.services, srv]
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please provide your name, email, and a brief description of your project.');
      return;
    }

    addInquiry(formData);
    setSubmitted(true);
    setError('');
  };

  return (
    <main style={{ padding: 'var(--space-4xl) 0' }}>
      <div className="site-container">
        <SectionHeader
          marker="CLIENT INQUIRIES / NEW BUSINESS"
          title="START A PROJECT"
          description="Tell us about what you want to build. We review every inquiry with senior engineering and creative leads within 4 business hours."
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1.25fr 0.75fr', gap: 'var(--space-4xl)', alignItems: 'flex-start' }}>
          {/* Inquiry Form */}
          <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-3xl)' }}>
            {submitted ? (
              <div style={{ padding: 'var(--space-2xl) 0', textAlign: 'center' }}>
                <CheckCircle2 size={48} color="var(--color-accent)" style={{ margin: '0 auto 16px' }} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', marginBottom: '8px' }}>
                  INQUIRY RECEIVED
                </h3>
                <p style={{ color: 'var(--color-text-secondary)', maxWidth: '440px', margin: '0 auto 24px', lineHeight: 1.6 }}>
                  Thank you for reaching out, {formData.name}. Our partners have received your brief and will respond within 4 business hours to arrange an exploratory call.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      company: '',
                      phone: '',
                      services: [],
                      budget: '$30,000 - $60,000',
                      timeline: '1-2 Months',
                      message: ''
                    });
                  }}
                  className="btn-pill btn-pill-dark"
                >
                  SUBMIT ANOTHER BRIEF
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
                {error && (
                  <div style={{ padding: '12px 16px', backgroundColor: 'rgba(255, 77, 46, 0.1)', border: '1px solid var(--color-accent)', color: 'var(--color-accent)', borderRadius: '4px', fontSize: '0.875rem' }}>
                    {error}
                  </div>
                )}

                {/* Name & Email Row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{ width: '100%', padding: '12px 16px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontFamily: 'inherit', fontSize: '0.9375rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                      WORK EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={{ width: '100%', padding: '12px 16px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontFamily: 'inherit', fontSize: '0.9375rem' }}
                    />
                  </div>
                </div>

                {/* Company & Phone */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                      COMPANY / ORGANIZATION
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Horizon Labs"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      style={{ width: '100%', padding: '12px 16px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontFamily: 'inherit', fontSize: '0.9375rem' }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                      PHONE (OPTIONAL)
                    </label>
                    <input
                      type="tel"
                      placeholder="+44 20 7000 0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={{ width: '100%', padding: '12px 16px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontFamily: 'inherit', fontSize: '0.9375rem' }}
                    />
                  </div>
                </div>

                {/* Services Needed */}
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                    SERVICES REQUIRED (SELECT ALL THAT APPLY)
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {serviceOptions.map((srv) => {
                      const isSelected = formData.services.includes(srv);
                      return (
                        <button
                          type="button"
                          key={srv}
                          onClick={() => toggleService(srv)}
                          style={{
                            padding: '8px 14px',
                            borderRadius: 'var(--radius-pill)',
                            border: isSelected ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                            background: isSelected ? 'rgba(255, 77, 46, 0.08)' : 'transparent',
                            color: isSelected ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.75rem',
                            fontWeight: isSelected ? 600 : 500,
                            cursor: 'pointer'
                          }}
                        >
                          {isSelected ? '✓ ' : '+ '}{srv}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Estimated Budget */}
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                    ESTIMATED BUDGET
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {budgetOptions.map((b) => (
                      <button
                        type="button"
                        key={b}
                        onClick={() => setFormData({ ...formData, budget: b })}
                        style={{
                          padding: '8px 14px',
                          borderRadius: 'var(--radius-pill)',
                          border: formData.budget === b ? '1px solid var(--color-text-primary)' : '1px solid var(--color-border)',
                          background: formData.budget === b ? 'var(--color-bg-dark)' : 'transparent',
                          color: formData.budget === b ? '#FFFFFF' : 'var(--color-text-secondary)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          cursor: 'pointer'
                        }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Estimated Timeline */}
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                    TARGET TIMELINE
                  </label>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {timelineOptions.map((t) => (
                      <button
                        type="button"
                        key={t}
                        onClick={() => setFormData({ ...formData, timeline: t })}
                        style={{
                          padding: '8px 14px',
                          borderRadius: 'var(--radius-pill)',
                          border: formData.timeline === t ? '1px solid var(--color-text-primary)' : '1px solid var(--color-border)',
                          background: formData.timeline === t ? 'var(--color-bg-dark)' : 'transparent',
                          color: formData.timeline === t ? '#FFFFFF' : 'var(--color-text-secondary)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.75rem',
                          cursor: 'pointer'
                        }}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Project Brief */}
                <div>
                  <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>
                    PROJECT OVERVIEW & GOALS *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Describe what you are aiming to achieve, existing systems, key deadlines..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    style={{ width: '100%', padding: '12px 16px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontFamily: 'inherit', fontSize: '0.9375rem', resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-pill btn-pill-accent"
                  style={{ alignSelf: 'flex-start', padding: '14px 36px' }}
                >
                  TRANSMIT BRIEF <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact Details & SLA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2xl)' }}>
            <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-2xl)' }}>
              <span className="tag-meta accent" style={{ display: 'block', marginBottom: '12px' }}>
                DIRECT CONTACT
              </span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.875rem' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Mail size={16} color="var(--color-accent)" />
                  <a href={`mailto:${data.studio.email}`} style={{ fontWeight: 600 }}>{data.studio.email}</a>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Phone size={16} color="var(--color-accent)" />
                  <span>{data.studio.phone}</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <Clock size={16} color="var(--color-accent)" />
                  <span>Guaranteed response within 4 hours</span>
                </div>
              </div>
            </div>

            <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-2xl)' }}>
              <span className="tag-meta" style={{ display: 'block', marginBottom: '12px' }}>
                PHYSICAL LOCATIONS
              </span>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', fontSize: '0.8125rem', color: 'var(--color-text-secondary)' }}>
                <div>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center', color: 'var(--color-text-primary)', fontWeight: 700, marginBottom: '4px' }}>
                    <MapPin size={14} color="var(--color-accent)" /> LONDON STUDIO
                  </div>
                  14 Soho Square, Soho, London W1D 3QG
                </div>

                <div>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center', color: 'var(--color-text-primary)', fontWeight: 700, marginBottom: '4px' }}>
                    <MapPin size={14} color="var(--color-accent)" /> TOKYO CREATIVE LAB
                  </div>
                  Shibuya Stream, 3-21-3 Shibuya, Tokyo 150-0002
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
