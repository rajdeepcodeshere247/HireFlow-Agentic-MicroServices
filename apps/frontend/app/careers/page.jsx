'use client';
import { smartFetch } from '@/lib/mockData';
import { useState, useEffect } from 'react';
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle2, GitBranch, X } from 'lucide-react';
import Link from 'next/link';

export default function CareersPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  
  // Application Form State
  const [form, setForm] = useState({ name: '', email: '', github: '' });
  const [submitting, setSubmitting] = useState(false);
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    smartFetch(`/api/jobs`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : r)) // smartFetch handles both real fetch and mock fallback
      .then((d) => setJobs(Array.isArray(d) ? d : d.jobs || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitting(true);
    
    try {
      // Post to the candidates API to add them to the recruiter's CRM automatically!
      const res = await smartFetch(`/api/candidates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          targetRole: selectedJob.title,
          github: form.github,
          stage: 'New'
        }),
      });
      
      setApplied(true);
      setTimeout(() => {
        setSelectedJob(null);
        setApplied(false);
        setForm({ name: '', email: '', github: '' });
      }, 3000);
    } catch (err) {
      console.error(err);
      alert('Error submitting application. Please try again.');
    }
    setSubmitting(false);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)' }}>
      {/* HEADER SECTION */}
      <div style={{ background: 'linear-gradient(135deg, var(--accent) 0%, color-mix(in srgb, var(--accent) 50%, #000) 100%)', color: 'white', padding: '80px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: 16, letterSpacing: '-0.03em' }}>Join Our Team</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9, maxWidth: 600, margin: '0 auto' }}>
          We are looking for passionate individuals to build the future of technology. Explore our open roles below.
        </p>
      </div>

      {/* JOBS LIST */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '60px 20px' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: 32 }}>Open Positions</h2>
        
        {loading ? (
          <div style={{ textAlign: 'center', padding: 60 }}>
            <div className="spinner" />
            <p className="muted" style={{ marginTop: 16 }}>Loading open positions...</p>
          </div>
        ) : jobs.length === 0 ? (
          <div className="panel-card" style={{ textAlign: 'center', padding: 60 }}>
            <Briefcase size={48} className="muted" style={{ marginBottom: 16 }} />
            <p style={{ fontSize: '1.2rem', fontWeight: 600 }}>No open roles right now</p>
            <p className="muted">Check back later!</p>
          </div>
        ) : (
          <div className="stack" style={{ gap: 20 }}>
            {jobs.map((job) => (
              <div key={job.id} className="panel-card" style={{ padding: 28, transition: 'transform 0.2s, box-shadow 0.2s', cursor: 'pointer' }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.2)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div className="row-between" style={{ alignItems: 'flex-start' }}>
                  <div>
                    <h3 style={{ fontSize: '1.4rem', fontWeight: 700, marginBottom: 8 }}>{job.title}</h3>
                    <div className="row-sm muted" style={{ fontSize: '0.9rem', marginBottom: 16, gap: 16 }}>
                      <span className="row-sm"><Briefcase size={14} /> {job.department}</span>
                      <span className="row-sm"><MapPin size={14} /> Remote</span>
                      <span className="row-sm"><Clock size={14} /> Full-time</span>
                    </div>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginBottom: 20 }}>{job.description}</p>
                    <div className="row-sm" style={{ gap: 8 }}>
                      {(job.requiredSkills || []).map((skill) => (
                        <span key={skill} style={{ padding: '4px 10px', borderRadius: 100, background: 'var(--elevated)', fontSize: '0.8rem', fontWeight: 500 }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button className="btn btn-primary" onClick={() => setSelectedJob(job)} style={{ padding: '10px 24px' }}>
                    Apply <ArrowRight size={16} style={{ marginLeft: 6 }} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* APPLICATION MODAL */}
      {selectedJob && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', display: 'grid', placeItems: 'center', zIndex: 1000 }}
          onClick={() => setSelectedJob(null)}>
          <form className="panel-card stack" style={{ width: '100%', maxWidth: 500, padding: 32, position: 'relative' }} 
            onClick={(e) => e.stopPropagation()} onSubmit={handleApply}>
            
            <button type="button" className="btn-icon" style={{ position: 'absolute', top: 20, right: 20 }} onClick={() => setSelectedJob(null)}>
              <X size={20} />
            </button>

            {applied ? (
              <div style={{ textAlign: 'center', padding: '40px 20px' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'color-mix(in srgb, #2F9D94 15%, transparent)', color: '#2F9D94', display: 'grid', placeItems: 'center', margin: '0 auto 20px' }}>
                  <CheckCircle2 size={32} />
                </div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 8 }}>Application Submitted!</h2>
                <p className="muted" style={{ fontSize: '0.95rem' }}>The recruiting team will review your profile and reach out shortly.</p>
              </div>
            ) : (
              <>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 4 }}>Apply for {selectedJob.title}</h2>
                  <p className="muted" style={{ fontSize: '0.9rem' }}>Fill out your details below to submit your application.</p>
                </div>
                
                <div className="stack" style={{ gap: 16, marginTop: 12 }}>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 6, display: 'block' }}>Full Name *</label>
                    <input className="input-field" placeholder="e.g. Ada Lovelace" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 6, display: 'block' }}>Email Address *</label>
                    <input className="input-field" type="email" placeholder="ada@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <GitBranch size={14} /> GitHub Profile Link
                    </label>
                    <input className="input-field" type="url" placeholder="https://github.com/username" value={form.github} onChange={(e) => setForm({ ...form, github: e.target.value })} />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 600, marginBottom: 6, display: 'block' }}>Resume Link (Optional)</label>
                    <input className="input-field" type="url" placeholder="Link to your portfolio or Google Drive PDF" />
                  </div>
                </div>

                <div style={{ marginTop: 24 }}>
                  <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: '100%', padding: '12px', justifyContent: 'center', fontSize: '1rem' }}>
                    {submitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                  <p className="muted" style={{ fontSize: '0.75rem', textAlign: 'center', marginTop: 12 }}>
                    By applying, your profile will be sent directly to the Hiring Manager's Candidate Pipeline.
                  </p>
                </div>
              </>
            )}
          </form>
        </div>
      )}
    </div>
  );
}
