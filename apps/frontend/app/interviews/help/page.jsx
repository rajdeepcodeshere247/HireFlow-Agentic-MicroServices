'use client';
import { Video, Code2, Users, CheckCircle, Share2, MessageSquare, MonitorPlay, Zap, ArrowLeft, BookOpen } from 'lucide-react';
import Link from 'next/link';

export default function InterviewHelpPage() {
  return (
    <div className="stack" style={{ padding: '40px 20px', maxWidth: '900px', margin: '0 auto', gap: 32 }}>
      
      {/* Header */}
      <div className="row-between" style={{ alignItems: 'flex-start' }}>
        <div className="stack" style={{ gap: 12 }}>
          <Link href="/interviews" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.9rem', color: 'var(--text-secondary)', textDecoration: 'none', fontWeight: 500 }}>
            <ArrowLeft size={16} /> Back to Interviews
          </Link>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800, letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: 12 }}>
            <BookOpen size={32} color="var(--accent)" />
            Interview Room Guide
          </h1>
          <p className="muted" style={{ fontSize: '1.1rem', maxWidth: 600, lineHeight: 1.6 }}>
            A step-by-step guide to connecting recruiters and candidates using the live interview room.
          </p>
        </div>
      </div>

      <div className="grid-2">
        {/* Step 1: Scheduling & Joining */}
        <div className="panel-card stack" style={{ gap: 16, borderTop: '4px solid var(--accent)', background: 'var(--surface)' }}>
          <div className="row" style={{ gap: 12 }}>
            <div style={{ background: 'color-mix(in srgb, var(--accent) 15%, transparent)', color: 'var(--accent)', padding: 12, borderRadius: 12 }}>
              <Users size={24} />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>1. Scheduling & Joining</h2>
          </div>
          <div className="stack" style={{ gap: 12, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            <p><strong>For Recruiters:</strong> You must click on the plus (+) button to schedule an interview with a candidate. Once scheduled, the recruiter can see the interviews in the interview box or in the interview tab.</p>
            <p><strong>For Candidates:</strong> Use the unique link shared with you. The candidate cannot start the call themselves; they must wait for the recruiter to start the call.</p>
          </div>
        </div>

        {/* Step 2: Starting the Video Call */}
        <div className="panel-card stack" style={{ gap: 16, borderTop: '4px solid #27C93F', background: 'var(--surface)' }}>
          <div className="row" style={{ gap: 12 }}>
            <div style={{ background: 'color-mix(in srgb, #27C93F 15%, transparent)', color: '#27C93F', padding: 12, borderRadius: 12 }}>
              <Video size={24} />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>2. Proper Meet Calling</h2>
          </div>
          <div className="stack" style={{ gap: 12, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            <p>The recruiter needs to select the interview and then click on "Start Call".</p>
            <p>This opens a proper meeting interface in the sidebar where you can turn on the video, turn on the audio, mute or unmute yourself, and share your screen.</p>
          </div>
        </div>

        {/* Step 3: Collaborative Coding */}
        <div className="panel-card stack" style={{ gap: 16, borderTop: '4px solid #EAB308', background: 'var(--surface)' }}>
          <div className="row" style={{ gap: 12 }}>
            <div style={{ background: 'color-mix(in srgb, #EAB308 15%, transparent)', color: '#EAB308', padding: 12, borderRadius: 12 }}>
              <Code2 size={24} />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>3. Live Code Synchronization</h2>
          </div>
          <div className="stack" style={{ gap: 12, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            <p>Whatever the candidate writes on the code editor, the recruiter can see instantly.</p>
            <p><strong>Note:</strong> The candidate cannot themselves choose the problem. The candidate has to wait for the recruiter to select the problem. However, the candidate CAN select their own language in which they want to code.</p>
          </div>
        </div>

        {/* Step 4: Execution */}
        <div className="panel-card stack" style={{ gap: 16, borderTop: '4px solid var(--highlight)', background: 'var(--surface)' }}>
          <div className="row" style={{ gap: 12 }}>
            <div style={{ background: 'color-mix(in srgb, var(--highlight) 15%, transparent)', color: 'var(--highlight)', padding: 12, borderRadius: 12 }}>
              <MonitorPlay size={24} />
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>4. Execution & Timing</h2>
          </div>
          <div className="stack" style={{ gap: 12, color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            <p>Click <strong style={{ color: 'var(--highlight)' }}>Run / Test</strong> to execute the solution against isolated test cases in the cloud.</p>
            <p>The candidate cannot start the timer. The recruiter must start the timer to track the interview duration.</p>
          </div>
        </div>
      </div>

      {/* Pro Tips Section */}
      <div className="panel-card stack" style={{ gap: 20, marginTop: 16, background: 'linear-gradient(135deg, var(--bg), var(--elevated))' }}>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Zap size={24} color="var(--accent)" /> Best Practices & Pro Tips
        </h3>
        
        <div className="grid-2">
          <div className="stack" style={{ gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <CheckCircle size={16} color="#27C93F" /> Share the Direct Link
            </div>
            <p className="muted" style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
              Use the "Copy" icon button to send the exact room URL to the candidate via email.
            </p>
          </div>
          <div className="stack" style={{ gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <CheckCircle size={16} color="#27C93F" /> Toggle Layouts
            </div>
            <p className="muted" style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
              You can drag the divider between the code editor and the video panel to resize them depending on your needs.
            </p>
          </div>
          <div className="stack" style={{ gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
              <CheckCircle size={16} color="#27C93F" /> Private Recruiter Notes
            </div>
            <p className="muted" style={{ fontSize: '0.9rem', lineHeight: 1.5 }}>
              The notes section below the video feed is strictly private. Candidates cannot see anything you type here.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
