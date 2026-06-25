import Link from 'next/link';
import { ArrowRight, Video, Code2, Sparkles, Terminal, FileText, Target, Mic, Briefcase, Users, Layout, PlayCircle, Rocket } from 'lucide-react';
import { Space_Grotesk } from 'next/font/google';

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], weight: ['400', '600', '700'] });

export default function HomePage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: '100vh', position: 'relative', overflowX: 'hidden' }}>
      
      {/* Dynamic Background */}
      <div style={{ position: 'fixed', inset: 0, zIndex: -1, background: 'var(--bg, #0f172a)', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-10%', left: '0%', width: '50vw', height: '50vw', background: 'var(--accent, #2dd4bf)', filter: 'blur(150px)', borderRadius: '50%', opacity: 0.15, animation: 'float 20s infinite ease-in-out alternate' }} />
        <div style={{ position: 'absolute', bottom: '-10%', right: '0%', width: '40vw', height: '40vw', background: 'var(--highlight, #0ea5e9)', filter: 'blur(120px)', borderRadius: '50%', opacity: 0.1, animation: 'float 15s infinite ease-in-out alternate-reverse' }} />
      </div>

      {/* Hero Section */}
      <section style={{ width: '100%', maxWidth: 1200, padding: '120px 24px 80px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        
        {/* Creative Playful Badge */}
        <div className="animate-slide-up hover-tilt" style={{ 
          display: 'inline-flex', alignItems: 'center', gap: 10, padding: '10px 24px', 
          background: 'linear-gradient(90deg, color-mix(in srgb, var(--brand, #2dd4bf) 15%, transparent), color-mix(in srgb, var(--accent, #2dd4bf) 15%, transparent))', 
          borderRadius: '100px', border: '2px solid color-mix(in srgb, var(--brand, #2dd4bf) 30%, transparent)', 
          fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary, #f8fafc)', marginBottom: 32, 
          boxShadow: '0 8px 32px color-mix(in srgb, var(--brand, #2dd4bf) 20%, transparent)',
          transform: 'rotate(-2deg)', transition: 'all 0.3s ease', cursor: 'default'
        }}>
          <div style={{ background: 'var(--brand, #2dd4bf)', borderRadius: '50%', padding: '4px', display: 'flex', color: '#1e293b' }}>
            <Rocket size={14} />
          </div>
          The One-Stop Solution for Tech Hiring
        </div>
        
        {/* Aesthetic Unique Hero Title - FIXED MISSING WORD */}
        <h1 className={`animate-slide-up delay-100 ${spaceGrotesk.className}`} style={{ 
          fontSize: 'clamp(3.5rem, 8vw, 5.5rem)', fontWeight: 700, letterSpacing: '-0.05em', 
          lineHeight: 1.05, marginBottom: 32, maxWidth: 1000 
        }}>
          Where Great <span style={{ color: 'var(--accent, #2dd4bf)', textShadow: '0 4px 20px rgba(45, 212, 191, 0.3)' }}>Candidates</span> Meet Great <span style={{ 
            background: 'linear-gradient(135deg, var(--brand, #2dd4bf) 0%, var(--highlight, #0ea5e9) 100%)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            color: 'transparent' /* Fallback for older browsers */
          }}>Companies.</span>
        </h1>
        
        {/* Formatted Paragraph Block */}
        <div className="animate-slide-up delay-200" style={{ width: '100%', maxWidth: 800, marginBottom: 48 }}>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary, #94a3b8)', marginBottom: 24, fontWeight: 500 }}>
            HireFlow bridges the gap.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16, textAlign: 'left' }}>
            <div style={{ background: 'color-mix(in srgb, var(--surface, #1e293b) 50%, transparent)', padding: '20px 24px', borderRadius: '16px', border: '1px solid var(--border, #334155)', backdropFilter: 'blur(10px)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Users size={18} color="var(--accent, #2dd4bf)" />
                <strong style={{ color: 'var(--text-primary, #f8fafc)', fontSize: '1.05rem' }}>For candidates</strong>
              </div>
              <p style={{ color: 'var(--text-secondary, #94a3b8)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                Master DSA, practice AI mock interviews, and build ATS-crushing resumes.
              </p>
            </div>
            
            <div style={{ background: 'color-mix(in srgb, var(--surface, #1e293b) 50%, transparent)', padding: '20px 24px', borderRadius: '16px', border: '1px solid var(--border, #334155)', backdropFilter: 'blur(10px)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                <Briefcase size={18} color="var(--highlight, #0ea5e9)" />
                <strong style={{ color: 'var(--text-primary, #f8fafc)', fontSize: '1.05rem' }}>For recruiters</strong>
              </div>
              <p style={{ color: 'var(--text-secondary, #94a3b8)', fontSize: '0.95rem', lineHeight: 1.6, margin: 0 }}>
                Discover top talent, conduct live video coding rounds, and hire with confidence.
              </p>
            </div>
          </div>
        </div>
        
        {/* Call to Actions */}
        <div className="animate-slide-up delay-300" style={{ display: 'flex', gap: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
          <Link href="/signup" className="btn btn-primary hover-lift" style={{ padding: '16px 36px', fontSize: '1.1rem', borderRadius: '100px', gap: 12, display: 'flex', alignItems: 'center', background: 'var(--brand, #2dd4bf)', color: '#0f172a', fontWeight: 600 }}>
            Get Started <ArrowRight size={20} />
          </Link>
          <Link href="/login" className="btn btn-secondary soft-panel hover-lift" style={{ padding: '16px 36px', fontSize: '1.1rem', borderRadius: '100px', border: '1px solid var(--border, #334155)', color: 'var(--text-primary, #f8fafc)', display: 'flex', alignItems: 'center' }}>
            Log in to Workspace
          </Link>
        </div>
      </section>

      {/* Narrative Section - Candidates */}
      <section style={{ width: '100%', maxWidth: 1200, padding: '80px 24px', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40 }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'color-mix(in srgb, var(--accent, #2dd4bf) 15%, transparent)', display: 'grid', placeItems: 'center', color: 'var(--accent, #2dd4bf)' }}>
            <Users size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>For Candidates</h2>
            <p className="muted" style={{ color: 'var(--text-secondary, #94a3b8)' }}>Everything you need to land your dream job.</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          <div className="feature-card hover-lift" style={{ background: 'var(--surface, rgba(30, 41, 59, 0.5))', padding: 24, borderRadius: 16, border: '1px solid var(--border, #334155)' }}>
            <Terminal size={32} color="var(--accent, #2dd4bf)" style={{ marginBottom: 20 }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 12 }}>Master DSA Questions</h3>
            <p className="muted" style={{ lineHeight: 1.6, color: 'var(--text-secondary, #94a3b8)' }}>Practice top algorithms and data structures asked by FAANG. Our live code editor supports C++, Java, and Python with automatic test runners.</p>
          </div>
          <div className="feature-card hover-lift" style={{ background: 'var(--surface, rgba(30, 41, 59, 0.5))', padding: 24, borderRadius: 16, border: '1px solid var(--border, #334155)' }}>
            <Mic size={32} color="var(--highlight, #0ea5e9)" style={{ marginBottom: 20 }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 12 }}>AI Mock Interviews</h3>
            <p className="muted" style={{ lineHeight: 1.6, color: 'var(--text-secondary, #94a3b8)' }}>Practice your communication. Speak to our AI interviewer, solve DSA verbally, and get granular out-of-10 scores on logic and conciseness.</p>
          </div>
          <div className="feature-card hover-lift" style={{ background: 'var(--surface, rgba(30, 41, 59, 0.5))', padding: 24, borderRadius: 16, border: '1px solid var(--border, #334155)' }}>
            <FileText size={32} color="var(--accent, #2dd4bf)" style={{ marginBottom: 20 }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 12 }}>ATS Resume Builder</h3>
            <p className="muted" style={{ lineHeight: 1.6, color: 'var(--text-secondary, #94a3b8)' }}>Chat with our AI to instantly format your experience into an ATS-friendly, high-scoring PDF resume that recruiters actually read.</p>
          </div>
        </div>
      </section>

      {/* Narrative Section - Recruiters */}
      <section style={{ width: '100%', maxWidth: 1200, padding: '80px 24px', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 40, flexDirection: 'row-reverse', textAlign: 'right' }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'color-mix(in srgb, var(--highlight, #0ea5e9) 15%, transparent)', display: 'grid', placeItems: 'center', color: 'var(--highlight, #0ea5e9)' }}>
            <Briefcase size={24} />
          </div>
          <div>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>For Recruiters</h2>
            <p className="muted" style={{ color: 'var(--text-secondary, #94a3b8)' }}>Streamline your technical hiring pipeline.</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          <div className="feature-card hover-lift" style={{ gridColumn: '1 / -1', display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'center', padding: 32, borderRadius: 24, border: '1px solid var(--border, #334155)', background: 'linear-gradient(135deg, var(--surface, #1e293b), color-mix(in srgb, var(--highlight, #0ea5e9) 10%, transparent))' }}>
            <div style={{ flex: '1 1 300px' }}>
              <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
                <span style={{ padding: '6px 12px', background: 'var(--elevated, #334155)', borderRadius: 100, fontSize: '0.8rem', fontWeight: 600 }}><Video size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }}/> Video</span>
                <span style={{ padding: '6px 12px', background: 'var(--elevated, #334155)', borderRadius: 100, fontSize: '0.8rem', fontWeight: 600 }}><Layout size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }}/> Screen Share</span>
              </div>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: 16 }}>Live Coding Rooms</h3>
              <p className="muted" style={{ fontSize: '1.1rem', lineHeight: 1.6, color: 'var(--text-secondary, #94a3b8)' }}>Assign DSA problems mid-interview. Watch candidates code in real-time, share screens, mute/unmute, and collaborate in our integrated video environment.</p>
            </div>
            <div style={{ flex: '1 1 400px', background: 'var(--bg, #0f172a)', borderRadius: 12, border: '1px solid var(--border, #334155)', padding: 16, boxShadow: '0 10px 40px rgba(0,0,0,0.4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, borderBottom: '1px solid var(--border, #334155)', paddingBottom: 8 }}>
                 <div style={{ display: 'flex', gap: 8 }}>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FF5F56' }} />
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#FFBD2E' }} />
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#27C93F' }} />
                 </div>
                 <span style={{ fontSize: '0.75rem', color: '#888' }}>Interview Room #8A92</span>
              </div>
              <pre style={{ fontFamily: 'monospace', color: '#888', fontSize: '0.85rem', lineHeight: 1.5, overflowX: 'auto' }}>
                <span style={{ color: '#FF79C6' }}>function</span> <span style={{ color: '#50FA7B' }}>mergeIntervals</span>(intervals) {'{\n'}
                {'  '}intervals.sort((a, b) {'=>'} a[0] - b[0]);{'\n'}
                {'  '}let merged = [intervals[0]];{'\n'}
                {'  '}<span style={{ color: '#6272A4' }}>{'// Candidate is typing...'}</span>{'\n'}
                {'}'}
              </pre>
            </div>
          </div>
          
          <div className="feature-card hover-lift" style={{ background: 'var(--surface, rgba(30, 41, 59, 0.5))', padding: 24, borderRadius: 16, border: '1px solid var(--border, #334155)' }}>
            <Target size={32} color="var(--highlight, #0ea5e9)" style={{ marginBottom: 20 }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 12 }}>Candidate Discovery</h3>
            <p className="muted" style={{ lineHeight: 1.6, color: 'var(--text-secondary, #94a3b8)' }}>Find the best talent instantly. Browse curated candidate profiles with high ATS scores and verified DSA proficiencies.</p>
          </div>
          <div className="feature-card hover-lift" style={{ background: 'var(--surface, rgba(30, 41, 59, 0.5))', padding: 24, borderRadius: 16, border: '1px solid var(--border, #334155)' }}>
            <Code2 size={32} color="var(--accent, #2dd4bf)" style={{ marginBottom: 20 }} />
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 12 }}>Question Bank</h3>
            <p className="muted" style={{ lineHeight: 1.6, color: 'var(--text-secondary, #94a3b8)' }}>Pull from our massive library of standardized technical questions or add your own custom challenges.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ width: '100%', borderTop: '1px solid var(--border, #334155)', background: 'linear-gradient(to bottom, var(--surface, #1e293b), var(--bg, #0f172a))', padding: '100px 24px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, marginBottom: 24 }}>Ready to transform your hiring?</h2>
          <p className="muted" style={{ fontSize: '1.2rem', marginBottom: 40, maxWidth: 600, margin: '0 auto 40px', color: 'var(--text-secondary, #94a3b8)' }}>Join the thousands of candidates getting hired and the top companies building their dream teams on HireFlow.</p>
          <Link href="/signup" className="btn btn-primary hover-lift" style={{ padding: '18px 48px', fontSize: '1.2rem', borderRadius: '100px', background: 'var(--brand, #2dd4bf)', color: '#0f172a', fontWeight: 600, boxShadow: '0 8px 30px rgba(45, 212, 191, 0.2)' }}>
            Join HireFlow Today
          </Link>
        </div>
      </section>

    </div>
  );
}
