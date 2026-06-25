'use client';
import { smartFetch } from '@/lib/mockData';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Users, Video, Briefcase, FileText, TrendingUp, Clock, CheckCircle2, ArrowUpRight, Calendar, Brain } from 'lucide-react';

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    smartFetch(`/api/dashboard`, { cache: 'no-store' })
      .then(setData)
      .catch((e) => console.error('Dashboard fetch failed:', e))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '40vh' }}>
        <div className="stack" style={{ alignItems: 'center', gap: 12 }}>
          <div className="spinner" />
          <span className="muted">Loading dashboard...</span>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="panel-card" style={{ textAlign: 'center', padding: 48 }}>
        <p style={{ fontSize: '1.1rem', marginBottom: 8, color: 'var(--accent)', fontWeight: 600 }}>System Status: Online</p>
        <p className="muted">Connected to HireFlow Mock Services</p>
      </div>
    );
  }

  const {
    candidateCount = 0, interviewsThisWeek = 0, openJobs = 0, resumeCount = 0,
    completedInterviews = 0, hireRate = 0, mockSessionCount = 0, applicationCount = 0,
    upcomingInterviews = [], recentCompletedInterviews = [],
  } = data;

  return (
    <div className="stack" style={{ gap: 28 }}>
      {/* STAT CARDS */}
      <section className="grid-4">
        <StatCard title="Active Candidates" value={candidateCount} sub="In pipeline" icon={Users} color="var(--accent)" />
        <StatCard title="Interviews This Week" value={interviewsThisWeek} sub={`${completedInterviews} completed total`} icon={Video} color="var(--highlight)" />
        <StatCard title="Open Positions" value={openJobs} sub={`${applicationCount} applications`} icon={Briefcase} color="#2F9D94" />
        <div className="panel-card" style={{ background: 'linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent) 70%, #000))', color: 'white' }}>
          <div className="row-between" style={{ marginBottom: 12 }}>
            <span style={{ fontWeight: 600, fontSize: '0.9rem', opacity: 0.9 }}>Hire Rate</span>
            <TrendingUp size={20} style={{ opacity: 0.8 }} />
          </div>
          <div style={{ fontSize: '2.5rem', fontWeight: 700, letterSpacing: '-0.02em' }}>{hireRate}%</div>
          <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>Positive verdict rate</p>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="grid-3">
        <Link href="/candidates" className="panel-card" style={{ textDecoration: 'none', cursor: 'pointer' }}>
          <div className="row" style={{ gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'color-mix(in srgb, var(--accent) 15%, transparent)', display: 'grid', placeItems: 'center', color: 'var(--accent)' }}><Users size={18} /></div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>Manage Candidates</div>
              <div className="muted" style={{ fontSize: '0.8rem' }}>View & add candidates</div>
            </div>
            <ArrowUpRight size={16} className="muted" style={{ marginLeft: 'auto' }} />
          </div>
        </Link>
        <Link href="/jobs" className="panel-card" style={{ textDecoration: 'none', cursor: 'pointer' }}>
          <div className="row" style={{ gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'color-mix(in srgb, #2F9D94 15%, transparent)', display: 'grid', placeItems: 'center', color: '#2F9D94' }}><Briefcase size={18} /></div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>Job Board</div>
              <div className="muted" style={{ fontSize: '0.8rem' }}>Post & manage jobs</div>
            </div>
            <ArrowUpRight size={16} className="muted" style={{ marginLeft: 'auto' }} />
          </div>
        </Link>
        <Link href="/mock-interview" className="panel-card" style={{ textDecoration: 'none', cursor: 'pointer' }}>
          <div className="row" style={{ gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: 10, background: 'color-mix(in srgb, var(--highlight) 15%, transparent)', display: 'grid', placeItems: 'center', color: 'var(--highlight)' }}><Brain size={18} /></div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>AI Mock Interview</div>
              <div className="muted" style={{ fontSize: '0.8rem' }}>{mockSessionCount} sessions completed</div>
            </div>
            <ArrowUpRight size={16} className="muted" style={{ marginLeft: 'auto' }} />
          </div>
        </Link>
      </section>

      <div className="grid-2">
        {/* UPCOMING INTERVIEWS */}
        <section className="panel-card stack">
          <div className="row-between">
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Upcoming Interviews</h3>
            <Link href="/interviews" className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>View All</Link>
          </div>
          <div className="stack-sm" style={{ marginTop: 4 }}>
            {upcomingInterviews.length > 0 ? upcomingInterviews.map((iv) => (
              <div key={iv.id} className="soft-panel row-between" style={{ padding: '12px 16px' }}>
                <div className="row" style={{ gap: 12 }}>
                  <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--elevated)', display: 'grid', placeItems: 'center', fontWeight: 'bold', fontSize: '0.85rem', color: 'var(--accent)' }}>
                    {iv.candidate?.name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{iv.candidate?.name || 'Unknown'}</div>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>{iv.title}</div>
                  </div>
                </div>
                <div className="row-sm">
                  <Calendar size={14} className="muted" />
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {new Date(iv.scheduledAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {new Date(iv.scheduledAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            )) : (
              <p className="muted" style={{ fontSize: '0.9rem', padding: 16, textAlign: 'center' }}>No upcoming interviews scheduled</p>
            )}
          </div>
        </section>

        {/* RECENT COMPLETED */}
        <section className="panel-card stack">
          <div className="row-between">
            <h3 style={{ fontSize: '1.05rem', fontWeight: 600 }}>Recent Evaluations</h3>
            <span className="muted" style={{ fontSize: '0.8rem' }}>{completedInterviews} total</span>
          </div>
          <div className="stack-sm" style={{ marginTop: 4 }}>
            {recentCompletedInterviews.length > 0 ? recentCompletedInterviews.map((iv) => (
              <div key={iv.id} className="soft-panel row-between" style={{ padding: '12px 16px' }}>
                <div className="row" style={{ gap: 12 }}>
                  <CheckCircle2 size={18} style={{ color: iv.feedback?.verdict?.includes('Yes') ? 'var(--accent)' : 'var(--danger)' }} />
                  <div>
                    <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{iv.candidate?.name || 'Unknown'}</div>
                    <div className="muted" style={{ fontSize: '0.8rem' }}>{iv.feedback?.verdict || 'Pending'}</div>
                  </div>
                </div>
                {iv.feedback && (
                  <span style={{ fontSize: '0.8rem', padding: '2px 8px', borderRadius: 100, background: iv.feedback.verdict?.includes('Yes') ? 'color-mix(in srgb, var(--accent) 15%, transparent)' : 'color-mix(in srgb, var(--danger) 15%, transparent)', color: iv.feedback.verdict?.includes('Yes') ? 'var(--accent)' : 'var(--danger)', fontWeight: 500 }}>
                    {iv.feedback.rating}/5
                  </span>
                )}
              </div>
            )) : (
              <p className="muted" style={{ fontSize: '0.9rem', padding: 16, textAlign: 'center' }}>No completed evaluations yet</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ title, value, sub, icon: Icon, color }) {
  return (
    <div className="panel-card">
      <div className="row-between" style={{ marginBottom: 16 }}>
        <h4 className="muted" style={{ fontSize: '0.85rem', fontWeight: 500 }}>{title}</h4>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--elevated)', display: 'grid', placeItems: 'center', color }}><Icon size={18} /></div>
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 700, marginBottom: 4, letterSpacing: '-0.02em' }}>{value}</div>
      <div className="muted" style={{ fontSize: '0.8rem' }}>{sub}</div>
    </div>
  );
}
