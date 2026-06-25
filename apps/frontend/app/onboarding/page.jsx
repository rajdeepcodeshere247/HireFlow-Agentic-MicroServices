'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Users, Briefcase, ArrowRight, Code2 } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const { data: session, update } = useSession();
  const [role, setRole] = useState(null);
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [greeting, setGreeting] = useState('Welcome');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning');
    else if (hour < 18) setGreeting('Good Afternoon');
    else setGreeting('Good Evening');
    
    if (session?.user?.name) {
      setName(session.user.name);
    }
  }, [session]);

  const handleRoleSelection = async () => {
    if (!role) return;
    setLoading(true);
    try {
      const res = await fetch('/api/user/role', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });
      if (res.ok) {
        await update({ role });
        window.location.href = '/dashboard';
      } else {
        alert('Failed to update role');
      }
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)', padding: 24, position: 'relative', overflow: 'hidden' }}>
      {/* Background Orbs */}
      <div style={{ position: 'absolute', top: '10%', left: '20%', width: '30vw', height: '30vw', background: 'var(--accent)', filter: 'blur(120px)', borderRadius: '50%', opacity: 0.1, animation: 'float 20s infinite ease-in-out alternate' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '20%', width: '25vw', height: '25vw', background: 'var(--highlight)', filter: 'blur(100px)', borderRadius: '50%', opacity: 0.1, animation: 'float 15s infinite ease-in-out alternate-reverse' }} />
      
      <div className="panel-card animate-slide-up" style={{ maxWidth: 540, width: '100%', padding: '48px 40px', textAlign: 'center', position: 'relative', zIndex: 1, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
        
        {/* Animated Logo */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <img src="/logo.png" alt="HireFlow Logo" style={{ height: 64, width: 'auto', objectFit: 'contain' }} />
          </div>

        <h1 className="animate-slide-up delay-100" style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 8 }}>
          {greeting}{session?.user?.name ? `, ${session.user.name.split(' ')[0]}` : ''}!
        </h1>

        <p className="muted animate-slide-up delay-100" style={{ marginBottom: 40, fontSize: '1.05rem' }}>How do you plan to use HireFlow?</p>

        <div className="animate-slide-up delay-200" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 40 }}>
          <button 
            onClick={() => setRole('CANDIDATE')}
            className="hover-lift"
            style={{ 
              padding: '32px 20px', borderRadius: 20, border: `2px solid ${role === 'CANDIDATE' ? 'var(--accent)' : 'var(--border)'}`, 
              background: role === 'CANDIDATE' ? 'color-mix(in srgb, var(--accent) 8%, transparent)' : 'var(--surface)',
              cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
              boxShadow: role === 'CANDIDATE' ? '0 8px 24px var(--accent-glow)' : 'none'
            }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: role === 'CANDIDATE' ? 'var(--accent)' : 'var(--elevated)', display: 'grid', placeItems: 'center', color: role === 'CANDIDATE' ? 'white' : 'var(--text-primary)', transition: 'all 0.3s' }}>
              <Users size={28} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 4, color: role === 'CANDIDATE' ? 'var(--accent)' : 'var(--text-primary)' }}>Candidate</div>
              <div className="muted" style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>Build resume, practice interviews, learn DSA</div>
            </div>
          </button>

          <button 
            onClick={() => setRole('RECRUITER')}
            className="hover-lift"
            style={{ 
              padding: '32px 20px', borderRadius: 20, border: `2px solid ${role === 'RECRUITER' ? 'var(--highlight)' : 'var(--border)'}`, 
              background: role === 'RECRUITER' ? 'color-mix(in srgb, var(--highlight) 8%, transparent)' : 'var(--surface)',
              cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16,
              boxShadow: role === 'RECRUITER' ? '0 8px 24px color-mix(in srgb, var(--highlight) 30%, transparent)' : 'none'
            }}>
            <div style={{ width: 56, height: 56, borderRadius: 14, background: role === 'RECRUITER' ? 'var(--highlight)' : 'var(--elevated)', display: 'grid', placeItems: 'center', color: role === 'RECRUITER' ? 'white' : 'var(--text-primary)', transition: 'all 0.3s' }}>
              <Briefcase size={28} />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: 4, color: role === 'RECRUITER' ? 'var(--highlight)' : 'var(--text-primary)' }}>Recruiter</div>
              <div className="muted" style={{ fontSize: '0.8rem', lineHeight: 1.4 }}>Find talent, run video interviews, code tests</div>
            </div>
          </button>
        </div>

        <button 
          className="btn btn-primary animate-slide-up delay-300 hover-lift" 
          onClick={handleRoleSelection} 
          disabled={!role || loading}
          style={{ width: '100%', padding: '16px', fontSize: '1.1rem', justifyContent: 'center', borderRadius: 100, gap: 8, opacity: !role ? 0.5 : 1 }}>
          {loading ? 'Entering Workspace...' : (
            <>Continue to Dashboard <ArrowRight size={18} /></>
          )}
        </button>
      </div>
    </div>
  );
}
