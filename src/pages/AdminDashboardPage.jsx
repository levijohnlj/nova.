import React, { useState } from 'react';
import { Shield, Key, Database, Plus, Trash2, CheckCircle2, Lock, ArrowUpRight, LogOut } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { getSupabaseConfig } from '../services/supabaseClient';
import { SectionHeader } from '../components/common/SectionHeader';

export const AdminDashboardPage = () => {
  const {
    data,
    inquiries,
    isAdminAuthenticated,
    adminUser,
    loginAdmin,
    logoutAdmin,
    addProject,
    deleteProject
  } = usePortfolio();

  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('inquiries');

  // New project state
  const [newProject, setNewProject] = useState({
    title: '',
    category: 'FINTECH / SAAS PLATFORM',
    description: '',
    tags: 'REACT, TYPESCRIPT, SUPABASE',
    image: '/project-placeholder.svg',
    year: '2024'
  });

  const [projectImageName, setProjectImageName] = useState('');
  const [projectCreatedMsg, setProjectCreatedMsg] = useState('');

  const supabaseConfig = getSupabaseConfig();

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
      setProjectCreatedMsg('Please upload a valid image file.');
      setTimeout(() => setProjectCreatedMsg(''), 3000);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setNewProject((prev) => ({
        ...prev,
        image: reader.result
      }));
      setProjectImageName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateProject = (e) => {
    e.preventDefault();
    if (!newProject.title || !newProject.description) return;

    const safeProject = {
      ...newProject,
      image: newProject.image && newProject.image.trim() ? newProject.image.trim() : '/project-placeholder.svg',
      tags: newProject.tags.split(',').map((t) => t.trim().toUpperCase())
    };

    addProject(safeProject);

    setProjectCreatedMsg('Project added to live portfolio successfully.');
    setTimeout(() => setProjectCreatedMsg(''), 3000);

    setNewProject({
      title: '',
      category: 'FINTECH / SAAS PLATFORM',
      description: '',
      tags: 'REACT, TYPESCRIPT, SUPABASE',
      image: '/project-placeholder.svg',
      year: '2024'
    });
    setProjectImageName('');
  };

  // If unauthenticated, show security gateway login
  if (!isAdminAuthenticated) {
    return (
      <main style={{ padding: 'var(--space-5xl) 0' }}>
        <div className="site-container" style={{ maxWidth: '560px' }}>
          <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-3xl)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--color-accent)', marginBottom: '16px' }}>
              <Lock size={20} />
              <span className="tag-meta accent">SECURED ADMIN GATEWAY</span>
            </div>

            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', textTransform: 'uppercase', marginBottom: '8px' }}>
              NOVA ADMIN PORTAL
            </h2>

            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '24px', lineHeight: 1.5 }}>
              This dedicated portal is separate from the public site and uses a distinct admin identity for portfolio management and inquiry review.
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
              <strong>Demo Access:</strong> admin@novastudio.agency / nova2024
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
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-2xl)', paddingBottom: 'var(--space-lg)', borderBottom: 'var(--border-light)' }}>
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
            onClick={logoutAdmin}
            className="btn-pill btn-pill-outline"
            style={{ padding: '8px 18px', fontSize: '0.75rem' }}
          >
            LOGOUT <LogOut size={13} />
          </button>
        </div>

        {/* Supabase Security Status Card */}
        <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-xl)', marginBottom: 'var(--space-3xl)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-lg)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <Shield size={16} color="var(--color-accent)" />
              <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8125rem', textTransform: 'uppercase' }}>ROW-LEVEL SECURITY (RLS)</strong>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              Strict RLS policy enabled: Anonymous public users possess SELECT-only permissions on public collections and INSERT on inquiries.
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
              <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '0.8125rem', textTransform: 'uppercase' }}>CREDENTIAL HYGIENE</strong>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>
              Zero service-role keys exposed. Media bucket write access secured via authenticated JWT.
            </p>
          </div>
        </div>

        {/* Tabs Bar */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: 'var(--space-2xl)' }}>
          <button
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
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '12px' }}>
                      <div>
                        <strong style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem' }}>{inq.name}</strong>
                        <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginLeft: '12px' }}>{inq.email}</span>
                        {inq.company && <span style={{ color: 'var(--color-accent)', fontSize: '0.875rem', marginLeft: '8px' }}>({inq.company})</span>}
                      </div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-text-muted)' }}>
                        {new Date(inq.createdAt).toLocaleDateString()}
                      </span>
                    </div>

                    <p style={{ fontSize: '0.9375rem', color: 'var(--color-text-primary)', lineHeight: 1.6, marginBottom: '16px' }}>
                      "{inq.message}"
                    </p>

                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <span className="tech-pill" style={{ color: 'var(--color-accent)' }}>BUDGET: {inq.budget}</span>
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
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: 'var(--space-3xl)', alignItems: 'flex-start' }}>
            {/* Existing Projects List */}
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem', textTransform: 'uppercase', marginBottom: '16px' }}>
                CURRENT LIVE PROJECTS ({data.projects.length})
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {data.projects.map((p) => (
                  <div key={p.id} style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6875rem', color: 'var(--color-accent)' }}>{p.category}</span>
                      <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', textTransform: 'uppercase' }}>{p.title}</h4>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>{p.client || 'Nova Client'} • {p.year}</div>
                    </div>

                    <button
                      onClick={() => deleteProject(p.id)}
                      style={{ color: '#E63E20', padding: '8px', cursor: 'pointer' }}
                      title="Delete Project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Create Project Form */}
            <div style={{ background: 'var(--color-bg-card)', border: 'var(--border-light)', borderRadius: 'var(--radius-sm)', padding: 'var(--space-2xl)' }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem', textTransform: 'uppercase', marginBottom: '16px' }}>
                ADD NEW CASE STUDY
              </h3>

              {projectCreatedMsg && (
                <div style={{ padding: '10px 14px', background: 'rgba(16, 185, 129, 0.1)', color: '#059669', border: '1px solid #059669', borderRadius: '4px', fontSize: '0.8125rem', marginBottom: '16px' }}>
                  {projectCreatedMsg}
                </div>
              )}

              <form onSubmit={handleCreateProject} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    PROJECT TITLE *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. QUANTUM LEDGER"
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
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
                    value={newProject.category}
                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontSize: '0.875rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    DESCRIPTION *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Summary of engineering and design scope..."
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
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
                    value={newProject.tags}
                    onChange={(e) => setNewProject({ ...newProject, tags: e.target.value })}
                    style={{ width: '100%', padding: '10px 14px', border: 'var(--border-light)', borderRadius: '4px', background: 'var(--color-bg)', fontSize: '0.875rem' }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontFamily: 'var(--font-heading)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    IMAGE URL OR UPLOAD
                  </label>
                  <input
                    type="url"
                    value={newProject.image.startsWith('data:') ? '' : newProject.image}
                    onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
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
                  PUBLISH TO PORTFOLIO <Plus size={14} />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
