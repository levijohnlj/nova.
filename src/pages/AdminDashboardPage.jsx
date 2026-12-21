import React, { useState } from 'react';
import { Shield, Key, Database, Plus, Trash2, Pencil, Check, Lock, ArrowUpRight, LogOut, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { getSupabaseConfig } from '../services/supabaseClient';

const MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024;
const CURRENT_YEAR = String(new Date().getFullYear());

const createEmptyProjectForm = () => ({
  title: '',
  category: 'FINTECH / SAAS PLATFORM',
  client: '',
  year: CURRENT_YEAR,
  description: '',
  tags: 'REACT, TYPESCRIPT, SUPABASE',
  image: '/project-placeholder.svg'
});

export const AdminDashboardPage = () => {
  const {
    data,
    inquiries,
    isAdminAuthenticated,
    adminUser,
    loginAdmin,
    logoutAdmin,
    addProject,
    updateProject,
    deleteProject,
    updateInquiryStatus,
    deleteInquiry
  } = usePortfolio();

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('inquiries');

  const [projectForm, setProjectForm] = useState(createEmptyProjectForm);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectImageName, setProjectImageName] = useState('');
  const [projectFeedback, setProjectFeedback] = useState({ type: '', text: '' });

  const supabaseConfig = getSupabaseConfig();

  const showFeedback = (type, text) => {
    setProjectFeedback({ type, text });
    setTimeout(() => setProjectFeedback({ type: '', text: '' }), 3500);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const res = loginAdmin(loginForm);
    if (!res.success) {
      setAuthError(res.error);
    } else {
      setAuthError('');
      setLoginForm({ username: '', password: '' });
    }
  };

  const handleProjectImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showFeedback('error', 'Please upload a valid image file.');
      return;
    }

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      showFeedback('error', 'Image must be 2 MB or smaller in local demo mode.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setProjectForm((prev) => ({
        ...prev,
        image: reader.result
      }));
      setProjectImageName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const resetProjectForm = () => {
    setProjectForm(createEmptyProjectForm());
    setEditingProjectId(null);
    setProjectImageName('');
  };

  const handleStartEdit = (project) => {
    setEditingProjectId(project.id);
    setProjectForm({
      title: project.title || '',
      category: project.category || '',
      client: project.client || '',
      year: project.year || CURRENT_YEAR,
      description: project.description || '',
      tags: Array.isArray(project.tags) ? project.tags.join(', ') : '',
      image: project.image || '/project-placeholder.svg'
    });
    setProjectImageName('');
  };

  const handleSubmitProject = (e) => {
    e.preventDefault();
    if (!projectForm.title.trim() || !projectForm.description.trim()) return;

    const safeProject = {
      ...projectForm,
      title: projectForm.title.trim(),
      category: projectForm.category.trim() || 'GENERAL',
      client: projectForm.client.trim(),
      year: projectForm.year.trim() || CURRENT_YEAR,
      description: projectForm.description.trim(),
      image: projectForm.image && projectForm.image.trim() ? projectForm.image.trim() : '/project-placeholder.svg',
      tags: projectForm.tags
        .split(',')
        .map((t) => t.trim().toUpperCase())
        .filter(Boolean)
    };

    if (editingProjectId) {
      updateProject(editingProjectId, safeProject);
      showFeedback('success', 'Project updated successfully.');
    } else {
      addProject(safeProject);
      showFeedback('success', 'Project added to portfolio successfully.');
    }

    resetProjectForm();
  };

  if (!isAdminAuthenticated) {
    return (
      <main style={{ padding: 'var(--space-5xl) 0' }}>
        <div className="site-container" style={{ maxWidth: '560px' }}>
          <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-3xl)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-accent)', marginBottom: '16px' }}>
              <Lock size={20} />
              <span className="tag-meta accent">DEMO ADMIN GATEWAY</span>
            </div>

            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', textTransform: 'uppercase', marginBottom: '8px' }}>
              NOVA ADMIN PORTAL
            </h2>

            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '24px', lineHeight: 1.5 }}>
              Manage portfolio case studies and review inquiries. Connect Supabase Auth before deploying this portal for production use.
            </p>

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {authError && (
                <div style={{ padding: '10px 14px', background: 'rgba(255, 77, 46, 0.1)', border: '1px solid var(--color-accent)', color: 'var(--color-accent)', borderRadius: '4px', fontSize: '0.8125rem' }}>
                  {authError}
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '6px' }}>
                  ADMIN ID
                </label>
                <input
                  type="text"
                  placeholder="admin@novastudio.agency"
                  value={loginForm.username}
                  onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
                  style={{ width: '100%', padding: '12px 16px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontFamily: 'inherit', fontSize: '0.9375rem' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '6px' }}>
                  PASSWORD
                </label>
                <input
                  type="password"
                  placeholder="Enter admin password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  style={{ width: '100%', padding: '12px 16px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontFamily: 'inherit', fontSize: '0.9375rem' }}
                />
              </div>

              <button type="submit" className="btn-pill btn-pill-dark" style={{ width: '100%', marginTop: '8px' }}>
                ENTER ADMIN CONSOLE <ArrowUpRight size={14} />
              </button>
            </form>

            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: 'var(--border-light)', fontSize: '0.75rem', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
              <strong>Demo Access (localStorage mode):</strong> admin@novastudio.agency / nova2024
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={{ padding: 'var(--space-4xl) 0' }}>
      <div className="site-container">
        {/* Header with Logout */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px', marginBottom: 'var(--space-2xl)', paddingBottom: 'var(--space-lg)', borderBottom: 'var(--border-light)' }}>
          <div>
            <span className="tag-meta accent">INTERNAL MANAGEMENT</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2.25rem', textTransform: 'uppercase' }}>
              ADMIN CONSOLE
            </h1>
            {adminUser && (
              <div style={{ marginTop: '8px', fontSize: '0.75rem', color: 'var(--color-text-secondary)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Logged in as {adminUser}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={logoutAdmin}
            className="btn-pill btn-pill-outline"
            style={{ padding: '8px 18px', fontSize: '0.75rem' }}
          >
            LOGOUT <LogOut size={13} />
          </button>
        </div>

        {/* Backend Status Card */}
        <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-xl)', marginBottom: 'var(--space-3xl)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-lg)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Shield size={16} color="var(--color-accent)" />
              <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8125rem', textTransform: 'uppercase' }}>DATA PERSISTENCE</strong>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              {supabaseConfig.configured
                ? 'Supabase environment variables are set, but client queries and RLS policies are not wired into this build yet. Changes persist in browser localStorage.'
                : 'Demo mode active: projects and inquiries are stored locally in this browser (localStorage).'}
            </p>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Database size={16} color="var(--color-accent)" />
              <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8125rem', textTransform: 'uppercase' }}>BACKEND CONNECTION</strong>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              Status: <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)' }}>{supabaseConfig.url}</span>
            </p>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Key size={16} color="var(--color-accent)" />
              <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8125rem', textTransform: 'uppercase' }}>AUTH & STORAGE</strong>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              Client-side demo login is active. Replace with Supabase Auth and Storage bucket policies before production use.
            </p>
          </div>
        </div>

        {/* Tabs Bar */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: 'var(--space-2xl)' }}>
          <button
            type="button"
            onClick={() => setActiveTab('inquiries')}
            className={`tech-pill ${activeTab === 'inquiries' ? 'active' : ''}`}
            style={{
              cursor: 'pointer',
              backgroundColor: activeTab === 'inquiries' ? 'var(--color-bg-dark)' : 'transparent',
              color: activeTab === 'inquiries' ? '#FFFFFF' : 'var(--color-text-secondary)',
              padding: '10px 20px',
              fontSize: '0.75rem',
              borderRadius: 'var(--radius-pill)'
            }}
          >
            INQUIRIES INBOX ({inquiries.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`tech-pill ${activeTab === 'projects' ? 'active' : ''}`}
            style={{
              cursor: 'pointer',
              backgroundColor: activeTab === 'projects' ? 'var(--color-bg-dark)' : 'transparent',
              color: activeTab === 'projects' ? '#FFFFFF' : 'var(--color-text-secondary)',
              padding: '10px 20px',
              fontSize: '0.75rem',
              borderRadius: 'var(--radius-pill)'
            }}
          >
            PORTFOLIO PROJECTS ({data.projects.length})
          </button>
        </div>

        {/* Tab 1: Inquiries */}
        {activeTab === 'inquiries' && (
          <div>
            {inquiries.length === 0 ? (
              <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', padding: 'var(--space-3xl)', textAlign: 'center', borderRadius: 'var(--radius-sm)' }}>
                <p style={{ color: 'var(--color-text-secondary)' }}>No new client inquiries yet. Form submissions via the Contact page will appear here immediately.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                {inquiries.map((inq) => (
                  <div key={inq.id} style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-xl)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
                      <div>
                        <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem' }}>{inq.name}</strong>
                        <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginLeft: '12px' }}>{inq.email}</span>
                        {inq.company && <span style={{ color: 'var(--color-accent)', fontSize: '0.875rem', marginLeft: '8px' }}>({inq.company})</span>}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span
                          className="tech-pill"
                          style={{
                            color: inq.status === 'reviewed' ? '#059669' : 'var(--color-accent)',
                            borderColor: inq.status === 'reviewed' ? '#059669' : 'var(--color-accent)'
                          }}
                        >
                          {(inq.status || 'new').toUpperCase()}
                        </span>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-text-muted)' }}>
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateInquiryStatus(inq.id, inq.status === 'reviewed' ? 'new' : 'reviewed')}
                          title={inq.status === 'reviewed' ? 'Mark as new' : 'Mark as reviewed'}
                          style={{ color: '#059669', padding: '6px', cursor: 'pointer', background: 'none', border: 'none' }}
                        >
                          <Check size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteInquiry(inq.id)}
                          title="Delete inquiry"
                          style={{ color: '#E63E20', padding: '6px', cursor: 'pointer', background: 'none', border: 'none' }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    <p style={{ fontSize: '0.9375rem', color: 'var(--color-text-primary)', lineHeight: 1.6, marginBottom: '16px' }}>
                      &ldquo;{inq.message}&rdquo;
                    </p>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <span className="tech-pill" style={{ color: 'var(--color-accent)' }}>BUDGET: {inq.budget}</span>
                      {inq.timeline && <span className="tech-pill">TIMELINE: {inq.timeline}</span>}
                      {inq.services && inq.services.map((s) => (
                        <span key={s} className="tech-pill">{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Projects */}
        {activeTab === 'projects' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))', gap: 'var(--space-3xl)', alignItems: 'flex-start' }}>
            {/* Existing Projects List */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem', textTransform: 'uppercase', marginBottom: '16px' }}>
                CURRENT LIVE PROJECTS ({data.projects.length})
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {data.projects.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      background: 'var(--color-bg-card)',
                      border: editingProjectId === p.id ? '1px solid var(--color-accent)' : 'var(--border-light)',
                      borderRadius: 'var(--radius-sm)',
                      padding: 'var(--space-lg)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-accent)' }}>{p.category}</span>
                      <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', textTransform: 'uppercase' }}>{p.title}</h4>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{p.client || 'Nova Client'} • {p.year}</div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <button
                        type="button"
                        onClick={() => handleStartEdit(p)}
                        style={{ color: 'var(--color-text-primary)', padding: '8px', cursor: 'pointer', background: 'none', border: 'none' }}
                        title="Edit Project"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (editingProjectId === p.id) resetProjectForm();
                          deleteProject(p.id);
                        }}
                        style={{ color: '#E63E20', padding: '8px', cursor: 'pointer', background: 'none', border: 'none' }}
                        title="Delete Project"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Create / Edit Project Form */}
            <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-2xl)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem', textTransform: 'uppercase' }}>
                  {editingProjectId ? 'EDIT CASE STUDY' : 'ADD NEW CASE STUDY'}
                </h3>
                {editingProjectId && (
                  <button
                    type="button"
                    onClick={resetProjectForm}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--color-text-secondary)', cursor: 'pointer', background: 'none', border: 'none' }}
                  >
                    <X size={14} /> Cancel
                  </button>
                )}
              </div>

              {projectFeedback.text && (
                <div
                  style={{
                    padding: '10px 14px',
                    background: projectFeedback.type === 'error' ? 'rgba(255, 77, 46, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                    color: projectFeedback.type === 'error' ? 'var(--color-accent)' : '#059669',
                    border: `1px solid ${projectFeedback.type === 'error' ? 'var(--color-accent)' : '#059669'}`,
                    borderRadius: '4px',
                    fontSize: '0.8125rem',
                    marginBottom: '16px'
                  }}
                >
                  {projectFeedback.text}
                </div>
              )}

              <form onSubmit={handleSubmitProject} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    PROJECT TITLE *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. QUANTUM LEDGER"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontSize: '0.875rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    CATEGORY *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. FINTECH / SAAS PLATFORM"
                    value={projectForm.category}
                    onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontSize: '0.875rem' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', gap: '12px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '4px' }}>
                      CLIENT
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Aethel Capital"
                      value={projectForm.client}
                      onChange={(e) => setProjectForm({ ...projectForm, client: e.target.value })}
                      style={{ width: '100%', padding: '10px 14px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontSize: '0.875rem' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '4px' }}>
                      YEAR
                    </label>
                    <input
                      type="text"
                      placeholder="2026"
                      value={projectForm.year}
                      onChange={(e) => setProjectForm({ ...projectForm, year: e.target.value })}
                      style={{ width: '100%', padding: '10px 14px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontSize: '0.875rem' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    DESCRIPTION *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Summary of engineering and design scope..."
                    value={projectForm.description}
                    onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontSize: '0.875rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    TECH TAGS (COMMA SEPARATED)
                  </label>
                  <input
                    type="text"
                    placeholder="REACT, TYPESCRIPT, SUPABASE"
                    value={projectForm.tags}
                    onChange={(e) => setProjectForm({ ...projectForm, tags: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontSize: '0.875rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    IMAGE URL OR UPLOAD (MAX 2 MB)
                  </label>
                  <input
                    type="url"
                    value={projectForm.image.startsWith('data:') ? '' : projectForm.image}
                    onChange={(e) => setProjectForm({ ...projectForm, image: e.target.value })}
                    placeholder="https://example.com/project-image.jpg"
                    style={{ width: '100%', padding: '10px 14px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontSize: '0.875rem', marginBottom: '8px' }}
                  />

                  <label style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '10px 14px',
                    border: 'var(--border-light)',
                    borderRadius: '4px',
                    background: 'var(--color-bg)',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-heading)',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    width: '100%'
                  }}>
                    <input type="file" accept="image/*" onChange={handleProjectImageUpload} style={{ display: 'none' }} />
                    {projectImageName ? `UPLOAD SELECTED: ${projectImageName}` : 'UPLOAD IMAGE FILE'}
                  </label>
                </div>

                <button type="submit" className="btn-pill btn-pill-accent" style={{ marginTop: '8px' }}>
                  {editingProjectId ? (
                    <>SAVE CHANGES <Check size={14} /></>
                  ) : (
                    <>PUBLISH TO PORTFOLIO <Plus size={14} /></>
                  )}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
