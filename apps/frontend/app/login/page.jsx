'use client';
import { signIn } from 'next-auth/react';
import Link from 'next/link';
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailSignIn = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await signIn('credentials', { email, password, redirect: false });
    if (res?.error) {
      setError('Invalid email or password');
    } else {
      window.location.href = '/dashboard';
    }
    setLoading(false);
  };
  
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      {/* LEFT SIDE - AUTH FORM */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '40px' }}>
        <div style={{ marginBottom: 'auto' }}>
          <Link href="/" style={{ fontSize: '1.25rem', fontWeight: 700, textDecoration: 'none', color: 'var(--text-primary)' }}>HireFlow</Link>
        </div>

        <div style={{ maxWidth: 400, width: '100%', margin: 'auto', display: 'flex', flexDirection: 'column', gap: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: -16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="HireFlow Logo" style={{ height: '100px', objectFit: 'contain' }} />
          </div>
          <div style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 8 }}>Welcome back</h1>
            <p className="muted" style={{ fontSize: '1.1rem' }}>Enter your details to access your workspace.</p>
          </div>

          <div className="stack" style={{ gap: 16 }}>
            <button 
              onClick={() => signIn('google', { callbackUrl: '/dashboard' })} 
              className="btn btn-secondary" 
              style={{ width: '100%', padding: '14px', fontSize: '1rem', display: 'flex', justifyContent: 'center', gap: 12, border: '1px solid var(--border)', background: 'var(--surface)' }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              Continue with Google
            </button>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, margin: '8px 0' }}>
              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
              <span className="muted" style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Or continue with email</span>
              <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            </div>

            <form onSubmit={handleEmailSignIn} className="stack-sm">
              <input type="email" placeholder="name@company.com" className="input-field" value={email} onChange={e => setEmail(e.target.value)} required />
              <input type="password" placeholder="Password" className="input-field" value={password} onChange={e => setPassword(e.target.value)} required />
              {error && <div style={{ color: 'var(--danger)', fontSize: '0.85rem' }}>{error}</div>}
              <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px', justifyContent: 'center' }} disabled={loading}>
                {loading ? 'Signing in...' : 'Sign in with Email'}
              </button>
            </form>
          </div>

          <p style={{ textAlign: 'center', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
            Don't have an account? <Link href="/signup" style={{ color: 'var(--accent)', fontWeight: 600 }}>Sign up</Link>
          </p>
        </div>
        <div style={{ marginTop: 'auto', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>© 2026 HireFlow OS. All rights reserved.</div>
      </div>

      {/* RIGHT SIDE - VISUAL BANNER */}
      <div style={{ 
        display: 'none', 
        '@media (min-width: 1024px)': { display: 'flex' },
        flex: 1.2, 
        padding: 24,
        background: 'var(--bg)'
      }}>
        <div style={{
          width: '100%',
          height: '100%',
          borderRadius: 32,
          background: 'linear-gradient(135deg, #090B0F, #121A2F)',
          border: '1px solid rgba(255,255,255,0.05)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Abstract glowing orbs */}
          <div style={{ position: 'absolute', top: '10%', right: '10%', width: 400, height: 400, background: 'var(--accent)', filter: 'blur(120px)', opacity: 0.3, borderRadius: '50%' }} />
          <div style={{ position: 'absolute', bottom: '10%', left: '10%', width: 300, height: 300, background: 'var(--highlight)', filter: 'blur(100px)', opacity: 0.2, borderRadius: '50%' }} />
          
          <div style={{ zIndex: 1, textAlign: 'center', maxWidth: 480 }}>
            <h2 style={{ fontSize: '3rem', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: 24 }}>
              The operating system for modern hiring.
            </h2>
            <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
              Run technical interviews, track ATS scores, and generate beautiful resumes in one seamless platform.
            </p>
          </div>

          {/* Floating UI element */}
          <div style={{
            position: 'absolute',
            bottom: -80,
            right: -40,
            width: 400,
            height: 250,
            background: 'rgba(20, 24, 32, 0.8)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 24,
            transform: 'rotate(-5deg) translateY(20px)',
            boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
            padding: 20
          }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF5F56' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FFBD2E' }} />
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27C93F' }} />
            </div>
            <div style={{ width: '100%', height: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 6, marginBottom: 12 }} />
            <div style={{ width: '80%', height: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 6, marginBottom: 12 }} />
            <div style={{ width: '90%', height: 24, background: 'rgba(255,255,255,0.05)', borderRadius: 6 }} />
          </div>
        </div>
      </div>
    </div>
  );
}
