'use client';
import { smartFetch } from '@/lib/mockData';
import { useState, useEffect } from 'react';
import { Users, Plus, Search, Mail, Briefcase, X, Video, GitBranch } from 'lucide-react';
import Link from 'next/link';

const API = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', email: '', targetRole: '' });
  const [submitting, setSubmitting] = useState(false);

  const fetchCandidates = () => {
    smartFetch(`/api/candidates`, { cache: 'no-store' })
      .then((r) => r.json ? r.json() : r) // Handle real fetch vs mock object directly
      .then((d) => setCandidates(d.candidates || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCandidates(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitting(true);
    try {
      const res = await smartFetch(`/api/candidates`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      setForm({ name: '', email: '', targetRole: '' });
      setShowForm(false);
      fetchCandidates();
    } catch (e) { console.error(e); }
    setSubmitting(false);
  };

  const filtered = candidates.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase()) ||
    (c.targetRole || '').toLowerCase().includes(search.toLowerCase())
  );

  const stageColor = (stage) => {
    const colors = { SCHEDULED: 'var(--accent)', COMPLETED: '#2F9D94', IN_PROGRESS: 'var(--highlight)', New: 'var(--text-secondary)' };
    return colors[stage] || 'var(--text-secondary)';
  };

  return (
    <div className="stack" style={{ gap: 24 }}>
      {/* HEADER */}
      <div className="row-between">
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Candidates</h2>
          <p className="muted" style={{ fontSize: '0.85rem' }}>{candidates.length} total candidates in pipeline</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} /> Add Candidate
        </button>
      </div>

      {/* SEARCH */}
      <div style={{ position: 'relative', maxWidth: 400 }}>
        <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
        <input className="input-field" placeholder="Search by name, email, or role..." value={search} onChange={(e) => setSearch(e.target.value)}
          style={{ paddingLeft: 40, borderRadius: 100 }} />
      </div>

      {/* ADD FORM MODAL */}
      {showForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', display: 'grid', placeItems: 'center', zIndex: 1000 }}
          onClick={() => setShowForm(false)}>
          <form className="panel-card stack" style={{ width: 420, padding: 28 }} onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
            <div className="row-between">
              <h3 style={{ fontWeight: 600 }}>Add New Candidate</h3>
              <button type="button" className="btn-icon" onClick={() => setShowForm(false)}><X size={18} /></button>
            </div>
            <div className="stack" style={{ gap: 12 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 500 }}>Full Name *</label>
              <input className="input-field" placeholder="e.g. John Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <label style={{ fontSize: '0.85rem', fontWeight: 500 }}>Email *</label>
              <input className="input-field" type="email" placeholder="john@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              <label style={{ fontSize: '0.85rem', fontWeight: 500 }}>Target Role</label>
              <input className="input-field" placeholder="e.g. Frontend Engineer" value={form.targetRole} onChange={(e) => setForm({ ...form, targetRole: e.target.value })} />
            </div>
            <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
              {submitting ? 'Adding...' : 'Add Candidate'}
            </button>
          </form>
        </div>
      )}

      {/* TABLE */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}><div className="spinner" /><p className="muted" style={{ marginTop: 12 }}>Loading candidates...</p></div>
      ) : filtered.length === 0 ? (
        <div className="panel-card" style={{ textAlign: 'center', padding: 48 }}>
          <Users size={40} className="muted" style={{ marginBottom: 12 }} />
          <p style={{ fontWeight: 600, marginBottom: 4 }}>{search ? 'No matching candidates' : 'No candidates yet'}</p>
          <p className="muted" style={{ fontSize: '0.9rem' }}>{search ? 'Try a different search term' : 'Add your first candidate to get started'}</p>
        </div>
      ) : (
        <div className="panel-card" style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--elevated)' }}>
                <th style={{ padding: '12px 20px', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Candidate</th>
                <th style={{ padding: '12px 20px', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Target Role</th>
                <th style={{ padding: '12px 20px', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Stage</th>
                <th style={{ padding: '12px 20px', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Details</th>
                <th style={{ padding: '12px 20px', textAlign: 'left', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id} style={{ borderBottom: '1px solid var(--border)', transition: 'background 0.15s' }}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'var(--elevated)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <td style={{ padding: '14px 20px' }}>
                    <div className="row" style={{ gap: 12 }}>
                      <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'color-mix(in srgb, var(--accent) 15%, transparent)', display: 'grid', placeItems: 'center', fontWeight: 600, fontSize: '0.85rem', color: 'var(--accent)', flexShrink: 0 }}>
                        {c.name.charAt(0)}
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{c.name}</div>
                        <div className="muted" style={{ fontSize: '0.8rem' }}>{c.email}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '14px 20px' }}>
                    <span style={{ fontSize: '0.9rem' }}>{c.targetRole}</span>
                  </td>
                  <td style={{ padding: '14px 20px' }}>
                    <span style={{ fontSize: '0.8rem', padding: '4px 10px', borderRadius: 100, background: `color-mix(in srgb, ${stageColor(c.stage)} 15%, transparent)`, color: stageColor(c.stage), fontWeight: 500 }}>
                      {c.stage}
                    </span>
                  </td>
                  <td style={{ padding: '14px 20px' }}>
                    <div className="row-sm" style={{ gap: 12 }}>
                      {c.hasResume ? (
                        <span style={{ fontSize: '0.8rem', color: '#2F9D94' }}>✓ Uploaded</span>
                      ) : (
                        <span className="muted" style={{ fontSize: '0.8rem' }}>—</span>
                      )}
                      {c.github && (
                        <a href={c.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-primary)', display: 'flex', alignItems: 'center' }}>
                          <GitBranch size={16} />
                        </a>
                      )}
                    </div>
                  </td>
                  <td style={{ padding: '14px 20px' }}>
                    <Link href="/interviews" className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                      <Video size={14} style={{ marginRight: 6 }} /> Schedule
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
