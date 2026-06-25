'use client';
import { smartFetch } from '@/lib/mockData';
import { useState, useEffect, useCallback } from 'react';
import { useSession, signIn } from 'next-auth/react';
import { createPortal } from 'react-dom'; // 1. Import createPortal
import { 
  Briefcase, Plus, MapPin, DollarSign, IndianRupee, X, 
  Users, Search, Type, Building2, AlignLeft, Code, Banknote 
} from 'lucide-react';

export default function JobsPage() {
  const { data: session } = useSession();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [applying, setApplying] = useState(null);
  const [form, setForm] = useState({ title: '', department: '', description: '', requiredSkills: '', location: '', salaryRange: '', salaryCurrency: 'USD' });
  const [submitting, setSubmitting] = useState(false);
  
  // 2. Add mounted state for Next.js SSR compatibility
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const fetchJobs = useCallback(() => {
    return smartFetch(`/api/jobs`, { cache: 'no-store' })
      .then((d) => setJobs(Array.isArray(d) ? d : d.jobs || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const body = { ...form, requiredSkills: form.requiredSkills.split(',').map((s) => s.trim()).filter(Boolean) };
      const result = await smartFetch(`/api/jobs`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const newJob = result.job || result;
      setJobs((currentJobs) => [newJob, ...currentJobs]);
      setShowForm(false); 
      setForm({ title: '', department: '', description: '', requiredSkills: '', location: '', salaryRange: '', salaryCurrency: 'USD' }); 
      await fetchJobs();
      alert('Job posted successfully!');
    } catch (e) { 
      console.error(e); 
      alert('Failed to post job. Please try again.'); 
    }
    setSubmitting(false);
  };

  const handleApply = async (jobId) => {
    if (!session?.user) {
      alert('Please sign in to apply for this job.');
      signIn();
      return;
    }
    setApplying(jobId);
    try {
      const result = await smartFetch(`/api/jobs/${jobId}/apply`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: session.user.id, email: session.user.email }),
      });
      const application = result.application || result;
      alert('Application submitted successfully!'); 
      setJobs((currentJobs) => currentJobs.map((job) => (
        job.id === jobId
          ? { ...job, applications: [...(job.applications || []), application] }
          : job
      )));
      await fetchJobs();
    } catch (e) { 
      console.error(e);
      if (e.status === 409) {
        alert('Already applied to this position!');
      } else {
        alert('Failed to apply. ' + e.message);
      }
    }
    setApplying(null);
  };

  const filtered = jobs.filter((j) =>
    j.title.toLowerCase().includes(search.toLowerCase()) ||
    j.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="stack" style={{ gap: 24 }}>
      <div className="row-between">
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700 }}>Job Board</h2>
          <p className="muted" style={{ fontSize: '0.85rem' }}>{jobs.length} positions posted</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} /> Post New Job
        </button>
      </div>

      <div style={{ position: 'relative', maxWidth: 400 }}>
        <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
        <input className="input-field" placeholder="Search jobs..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ paddingLeft: 40, borderRadius: 100 }} />
      </div>

      {/* 3. Wrap the drawer in a React Portal */}
      {showForm && mounted && createPortal(
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: 9999, display: 'flex', justifyContent: 'flex-end' }}>
          {/* Blurred Backdrop */}
          <div 
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', animation: 'fadeIn 0.3s ease-out forwards' }} 
            onClick={() => setShowForm(false)}
          ></div>
          
          <form 
            style={{ 
              position: 'relative', width: '100%', maxWidth: 540, height: '100vh', 
              background: 'var(--bg)', borderLeft: '1px solid var(--border)', 
              boxShadow: '-10px 0 40px rgba(0,0,0,0.4)', 
              animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              display: 'flex', flexDirection: 'column'
            }} 
            onClick={(e) => e.stopPropagation()} 
            onSubmit={handleCreate}
          >
            {/* Sticky Header */}
            <div className="row-between" style={{ padding: '24px 32px', borderBottom: '1px solid var(--border)', background: 'var(--bg)', zIndex: 10 }}>
              <div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)' }}>Create New Position</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4 }}>Publish an opening to your workspace job board.</p>
              </div>
              <button type="button" className="btn-icon" onClick={() => setShowForm(false)} style={{ background: 'var(--elevated)', border: '1px solid var(--border)', borderRadius: '50%', padding: '8px' }}>
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="stack" style={{ gap: 32, padding: '32px', overflowY: 'auto', flex: 1 }}>
              
              {/* Section 1: Basic Info */}
              <div className="stack" style={{ gap: 20 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Role Details</h4>
                
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Type size={14} /> Job Title <span style={{ color: 'var(--danger)' }}>*</span>
                  </label>
                  <input className="input-field" placeholder="e.g. Senior Frontend Engineer" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required style={{ width: '100%', padding: '12px 16px' }} />
                </div>

                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Building2 size={14} /> Department <span style={{ color: 'var(--danger)' }}>*</span>
                  </label>
                  <input className="input-field" placeholder="e.g. Engineering" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} required style={{ width: '100%', padding: '12px 16px' }} />
                </div>
              </div>

              {/* Section 2: Description & Skills */}
              <div className="stack" style={{ gap: 20 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Requirements</h4>
                
                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <AlignLeft size={14} /> Description <span style={{ color: 'var(--danger)' }}>*</span>
                  </label>
                  <textarea className="textarea" placeholder="Outline the responsibilities and expectations..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={5} required style={{ width: '100%', padding: '12px 16px', resize: 'vertical' }} />
                </div>

                <div>
                  <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Code size={14} /> Required Skills
                  </label>
                  <input className="input-field" placeholder="React, TypeScript, Node.js..." value={form.requiredSkills} onChange={(e) => setForm({ ...form, requiredSkills: e.target.value })} style={{ width: '100%', padding: '12px 16px' }} />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 6 }}>Separate multiple skills with commas.</p>
                </div>
              </div>

              {/* Section 3: Logistics */}
              <div className="stack" style={{ gap: 20 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Logistics & Compensation</h4>
                
                <div className="grid-2" style={{ gap: 16 }}>
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={14} /> Location
                    </label>
                    <input className="input-field" placeholder="e.g. Remote" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} style={{ width: '100%', padding: '12px 16px' }} />
                  </div>
                  
                  <div>
                    <label style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-secondary)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                      <Banknote size={14} /> Salary Range
                    </label>
                    <div style={{ display: 'flex', background: 'var(--elevated)', border: '1px solid var(--border)', borderRadius: '8px', overflow: 'hidden' }}>
                      <select 
                        style={{ background: 'transparent', color: 'var(--text-primary)', border: 'none', borderRight: '1px solid var(--border)', padding: '0 12px', outline: 'none', cursor: 'pointer' }} 
                        value={form.salaryCurrency} 
                        onChange={(e) => setForm({ ...form, salaryCurrency: e.target.value })}
                      >
                        <option value="USD">USD</option>
                        <option value="INR">INR</option>
                      </select>
                      <input 
                        placeholder="120k - 160k" 
                        value={form.salaryRange} 
                        onChange={(e) => setForm({ ...form, salaryRange: e.target.value })} 
                        style={{ flex: 1, background: 'transparent', color: 'var(--text-primary)', border: 'none', padding: '12px', outline: 'none' }} 
                      />
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Sticky Footer */}
            <div style={{ padding: '24px 32px', borderTop: '1px solid var(--border)', background: 'var(--bg)', zIndex: 10 }}>
              <button className="btn btn-primary" type="submit" disabled={submitting} style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: '1rem', fontWeight: 600, borderRadius: '8px' }}>
                {submitting ? 'Publishing...' : 'Publish New Job'}
              </button>
            </div>
          </form>
        </div>,
        document.body
      )}

      {/* JOB CARDS */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: 40 }}><div className="spinner" /><p className="muted" style={{ marginTop: 12 }}>Loading jobs...</p></div>
      ) : filtered.length === 0 ? (
        <div className="panel-card" style={{ textAlign: 'center', padding: 48 }}>
          <Briefcase size={40} className="muted" style={{ marginBottom: 12 }} />
          <p style={{ fontWeight: 600, marginBottom: 4 }}>{search ? 'No matching jobs' : 'No jobs posted yet'}</p>
          <p className="muted" style={{ fontSize: '0.9rem' }}>Post your first job to start receiving applications</p>
        </div>
      ) : (
        <div className="grid-2">
          {filtered.map((job) => (
            <div key={job.id} className="panel-card stack" style={{ gap: 16 }}>
              <div className="row-between">
                <div>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 600, marginBottom: 4 }}>{job.title}</h3>
                  <div className="row-sm muted" style={{ fontSize: '0.85rem' }}>
                    <span>{job.department}</span>
                    {job.location && <><span>•</span><MapPin size={13} /><span>{job.location}</span></>}
                  </div>
                </div>
                <span style={{ fontSize: '0.75rem', padding: '4px 10px', borderRadius: 100, background: job.status === 'OPEN' ? 'color-mix(in srgb, #2F9D94 15%, transparent)' : 'var(--elevated)', color: job.status === 'OPEN' ? '#2F9D94' : 'var(--text-secondary)', fontWeight: 600 }}>
                  {job.status}
                </span>
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {job.description}
              </p>

              {job.salaryRange && (
                <div className="row-sm muted" style={{ fontSize: '0.85rem' }}>
                  {job.salaryCurrency === 'INR' ? <IndianRupee size={14} /> : <DollarSign size={14} />} {job.salaryRange}
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(job.requiredSkills || []).map((skill) => (
                  <span key={skill} style={{ fontSize: '0.75rem', padding: '3px 10px', borderRadius: 100, background: 'color-mix(in srgb, var(--accent) 12%, transparent)', color: 'var(--accent)', fontWeight: 500 }}>
                    {skill}
                  </span>
                ))}
              </div>

              <div className="row-between" style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
                <div className="row-sm muted" style={{ fontSize: '0.8rem' }}>
                  <Users size={14} /> {job.applications?.length || 0} applicants
                </div>
                <button className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.85rem' }} onClick={() => handleApply(job.id)} disabled={applying === job.id}>
                  {applying === job.id ? 'Applying...' : 'Apply Now'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
