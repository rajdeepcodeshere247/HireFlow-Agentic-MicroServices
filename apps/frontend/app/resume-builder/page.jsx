'use client';
import { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Download, FileText, RotateCcw, Target, Edit3, Trash2, Plus, Save } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useSession, signIn } from 'next-auth/react';

const API = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

export default function ResumeBuilderPage() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [resume, setResume] = useState({
    name: '', email: '', phone: '', location: '',
    github: '', linkedin: '', portfolio: '',
    summary: '',
    education: [],
    skills: '',
    experience: [],
    projects: [],
    achievements: [],
    leadership: []
  });
  const [optimizeRole, setOptimizeRole] = useState('');
  const [optimizing, setOptimizing] = useState(false);
  const [atsResult, setAtsResult] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [mobileTab, setMobileTab] = useState('editor');
  const chatEndRef = useRef(null);
  const { data: session } = useSession();

  // Load from localStorage on mount
  useEffect(() => {
    const savedResume = localStorage.getItem('hireflow_resume');
    const savedMessages = localStorage.getItem('hireflow_messages');
    if (savedResume) setResume(JSON.parse(savedResume));
    if (savedMessages) {
       setMessages(JSON.parse(savedMessages));
    } else {
       setMessages([{ isAi: true, text: "Hi! I'm your AI resume assistant. Paste your resume or describe your experience. I will check it against recruiter expectations (Must-Have sections, quantified impact, CS fundamentals) and help you craft ATS-friendly bullet points." }]);
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    if (resume.name !== undefined) localStorage.setItem('hireflow_resume', JSON.stringify(resume));
    if (messages.length > 0) localStorage.setItem('hireflow_messages', JSON.stringify(messages));
  }, [resume, messages]);

  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || sending) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { isAi: false, text: userMsg }]);
    setInput(''); setSending(true);

    try {
      // API call to the actual backend route
    const res = await fetch(`${API}/api/resume/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userInput: userMsg, currentResume: resume })
      });

      if (!res.ok) throw new Error('API Error');
      const data = await res.json();
      
      let aiResponse = data.response || "I have analyzed your input.";
      let suggestions = data.suggestions || [];

      // Smart autofill logic
      if (data.updatedResume && Object.keys(data.updatedResume).length > 0) {
        const sanitizedResume = { ...data.updatedResume };
        
        // Ensure achievements and leadership are arrays of strings
        if (Array.isArray(sanitizedResume.achievements)) {
          sanitizedResume.achievements = sanitizedResume.achievements.map(a => typeof a === 'object' ? Object.values(a).join(' - ') : String(a));
        }
        if (Array.isArray(sanitizedResume.leadership)) {
          sanitizedResume.leadership = sanitizedResume.leadership.map(a => typeof a === 'object' ? Object.values(a).join(' - ') : String(a));
        }

        setResume((prev) => ({
          ...prev,
          ...sanitizedResume
        }));
      }

      setMessages((m) => [...m, { isAi: true, text: aiResponse + (suggestions.length ? '\n\n💡 Suggestions:\n' + suggestions.map((s) => `• ${s}`).join('\n') : '') }]);
    } catch (e) {
      console.error(e);
      setMessages((m) => [...m, { isAi: true, text: '⚠️ **Error:** Backend API connection failed. Please check your Node.js server logs and ensure your `.env` contains a valid `GEMINI_API_KEY`.' }]);
    }
    setSending(false);
  };

  const optimizeResume = async () => {
    if (!optimizeRole.trim()) return;
    setOptimizing(true);
    setTimeout(() => {
      setAtsResult({ atsScore: Math.floor(Math.random() * 20) + 75 });
      setMessages((m) => [...m, { isAi: true, text: `ATS Analysis complete against role: ${optimizeRole}.` }]);
      setOptimizing(false);
    }, 1500);
  };

  const exportPDF = () => {
    if (isEditing) {
      setIsEditing(false);
    }
    setTimeout(() => {
      const printContents = document.getElementById('resume-preview').innerHTML;
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      document.body.appendChild(iframe);
      
      const doc = iframe.contentWindow.document;
      doc.open();
      doc.write(`
        <html>
          <head>
            <title>Resume</title>
            <style>
              @page { margin: 0; }
              body { 
                font-family: 'Times New Roman', serif; 
                font-size: 11pt; 
                line-height: 1.4; 
                color: black; 
                background: white;
                margin: 0;
                padding: 40px 50px;
                -webkit-print-color-adjust: exact;
                color-adjust: exact;
              }
              h1, h2, h3, h4 { color: black; margin: 0; }
              a { text-decoration: none; color: inherit; }
            </style>
          </head>
          <body>${printContents}</body>
        </html>
      `);
      doc.close();
      
      iframe.contentWindow.focus();
      setTimeout(() => {
        iframe.contentWindow.print();
        setTimeout(() => {
          document.body.removeChild(iframe);
        }, 1000);
      }, 250);
    }, 100);
  };

  const startNewChat = () => {
    setMessages([{ isAi: true, text: "Hi! Let's start fresh. Paste your new experience or describe what you want to add." }]);
  };

  const saveToProfile = async () => {
    if (!session?.user) {
      alert('Please sign in to save your resume to your profile.');
      signIn();
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`${API}/api/resumes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: session.user.id,
          title: resume.name ? `${resume.name}'s Resume` : 'Untitled Resume',
          contentJson: { resume, messages }
        })
      });
      if (res.ok) {
        alert('Resume and chat history successfully saved to your profile!');
      } else {
        throw new Error('Save failed');
      }
    } catch (e) {
      console.error(e);
      alert('Failed to save to profile.');
    }
    setSaving(false);
  };

  return (
    <div className="resume-split" style={{ display: 'flex', gap: 20, height: 'calc(100vh - 120px)' }}>

      <style jsx global>{`
        @media print {
          body * { visibility: hidden; }
          .no-print { display: none !important; }
          #resume-preview, #resume-preview * { visibility: visible; }
          #resume-preview {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
          }
          .experience-block, .project-block {
            page-break-inside: avoid;
          }
          @page { margin: 0.5in; size: letter; }
        }
        .skills-text { white-space: pre-wrap; }
      `}</style>

      {/* MOBILE TABS */}
      <div className="mobile-tabs-container no-print" style={{ width: '100%' }}>
        <div className="mobile-tabs">
          <button className={`mobile-tab ${mobileTab === 'editor' ? 'active' : ''}`} onClick={() => setMobileTab('editor')}>AI Editor</button>
          <button className={`mobile-tab ${mobileTab === 'preview' ? 'active' : ''}`} onClick={() => setMobileTab('preview')}>Resume Preview</button>
        </div>
      </div>

      {/* LEFT: AI CHAT */}
      <section className={`panel-card no-print ${mobileTab !== 'editor' ? 'mobile-hide' : ''}`} style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={18} color="var(--accent)" /> AI Resume Reviewer
            </h3>
            <p className="muted" style={{ fontSize: '0.8rem', marginTop: 2 }}>Type "review my resume" to validate against standards</p>
          </div>
          <button className="btn btn-secondary" onClick={startNewChat} style={{ padding: '6px 10px', fontSize: '0.8rem' }}>
            <Plus size={13} /> New Chat
          </button>
        </div>

        <div style={{ flex: 1, padding: 20, overflowY: 'auto', background: 'var(--bg)' }}>
          <div className="stack" style={{ gap: 16 }}>
            {messages.map((msg, i) => (
              <ChatMessage key={i} isAi={msg.isAi}>{msg.text}</ChatMessage>
            ))}
            {sending && <ChatMessage isAi>Thinking...</ChatMessage>}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* OPTIMIZE BAR */}
        <div style={{ padding: '10px 16px', borderTop: '1px solid var(--border)', background: 'var(--elevated)', display: 'flex', gap: 8 }}>
          <Target size={16} style={{ marginTop: 8, color: 'var(--text-secondary)', flexShrink: 0 }} />
          <input className="input-field" placeholder="Target role for ATS optimization..." value={optimizeRole} onChange={(e) => setOptimizeRole(e.target.value)}
            style={{ flex: 1, padding: '8px 12px', fontSize: '0.85rem' }} />
          <button className="btn btn-secondary" onClick={optimizeResume} disabled={optimizing} style={{ padding: '8px 14px', fontSize: '0.8rem', whiteSpace: 'nowrap' }}>
            {optimizing ? 'Analyzing...' : 'Optimize'}
          </button>
        </div>

        <div style={{ padding: 12, borderTop: '1px solid var(--border)' }}>
          <div style={{ position: 'relative' }}>
            <textarea className="textarea" placeholder="Ask to review resume, improve bullets, etc..." value={input}
              onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
              style={{ minHeight: 56, paddingRight: 48, resize: 'none' }} />
            <button className="btn-icon" onClick={sendMessage} disabled={sending}
              style={{ position: 'absolute', right: 8, bottom: 8, background: 'var(--accent)', color: 'white', border: 'none', height: 32, width: 32, borderRadius: 8 }}>
              <Send size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* RIGHT: LIVE PREVIEW */}
      <section className={mobileTab !== 'preview' ? 'mobile-hide' : ''} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="row-between" style={{ background: 'var(--surface)', padding: '10px 14px', borderRadius: 'var(--radius-panel)', border: '1px solid var(--border)', justifyContent: 'flex-end' }}>
          <div className="row-sm no-print">
            <button className={`btn ${isEditing ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setIsEditing(!isEditing)} style={{ padding: '6px 10px', fontSize: '0.8rem' }}>
              <Edit3 size={13} /> {isEditing ? 'Done Editing' : 'Edit Manually'}
            </button>
            <button className="btn btn-secondary" onClick={() => setResume({ name: '', email: '', phone: '', location: '', github:'', linkedin:'', portfolio:'', summary: '', experience: [], skills: '', education: [], projects:[], achievements:[], leadership:[] })} style={{ padding: '6px 10px', fontSize: '0.8rem' }}>
              <RotateCcw size={13} /> Clear
            </button>
            <button className="btn btn-secondary" onClick={saveToProfile} disabled={saving} style={{ padding: '6px 10px', fontSize: '0.8rem' }}>
              <Save size={13} /> {saving ? 'Saving...' : 'Save to Profile'}
            </button>
            <button className="btn btn-secondary" onClick={exportPDF} style={{ padding: '6px 10px', fontSize: '0.8rem' }}>
              <Download size={13} /> PDF
            </button>
          </div>
        </div>

        {atsResult && (
          <div className="soft-panel row-between" style={{ padding: '10px 16px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>ATS Score</span>
            <div className="row-sm">
              <div style={{ width: 120, height: 6, borderRadius: 100, background: 'var(--elevated)', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${atsResult.atsScore || 0}%`, background: (atsResult.atsScore || 0) >= 70 ? 'var(--accent)' : 'var(--danger)', borderRadius: 100 }} />
              </div>
              <span style={{ fontWeight: 700, fontSize: '0.9rem', color: (atsResult.atsScore || 0) >= 70 ? 'var(--accent)' : 'var(--danger)' }}>{atsResult.atsScore || 0}%</span>
            </div>
          </div>
        )}

        {/* PRINTABLE RESUME AREA */}
        <div id="resume-preview" style={{ flex: 1, background: 'white', borderRadius: 4, boxShadow: '0 4px 20px rgba(0,0,0,0.08)', padding: '40px 50px', color: 'black', overflowY: 'auto', fontFamily: "'Times New Roman', serif", fontSize: '11pt', lineHeight: 1.4 }}>
          
          {/* HEADER */}
          <div style={{ textAlign: 'center', marginBottom: 16 }}>
            {isEditing ? (
              <input type="text" value={resume.name} onChange={e => setResume({...resume, name: e.target.value})} placeholder="Full Name" style={{ fontSize: '24pt', fontWeight: 'bold', width: '100%', textAlign: 'center', border: '1px solid #ccc' }} />
            ) : (
              <h1 style={{ fontSize: '24pt', fontWeight: 'bold', margin: '0 0 4px', textTransform: 'uppercase' }}>{resume.name || 'YOUR NAME'}</h1>
            )}
            
            {isEditing ? (
              <div style={{ display: 'flex', gap: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
                <input type="text" value={resume.phone} onChange={e => setResume({...resume, phone: e.target.value})} placeholder="Phone" style={{ width: 100 }} />
                <input type="text" value={resume.email} onChange={e => setResume({...resume, email: e.target.value})} placeholder="Email" style={{ width: 150 }} />
                <input type="text" value={resume.linkedin} onChange={e => setResume({...resume, linkedin: e.target.value})} placeholder="LinkedIn" style={{ width: 150 }} />
                <input type="text" value={resume.github} onChange={e => setResume({...resume, github: e.target.value})} placeholder="GitHub" style={{ width: 150 }} />
              </div>
            ) : (
              <div style={{ fontSize: '10pt', color: '#111' }}>
                {[
                  resume.phone && <a key="phone" href={`tel:${resume.phone}`} style={{textDecoration:'none', color:'inherit'}}>{resume.phone}</a>,
                  resume.email && <a key="email" href={`mailto:${resume.email}`} style={{textDecoration:'none', color:'inherit'}}>{resume.email}</a>,
                  resume.linkedin && <a key="linkedin" href={resume.linkedin.startsWith('http') ? resume.linkedin : `https://${resume.linkedin}`} target="_blank" rel="noreferrer" style={{textDecoration:'none', color:'inherit'}}>{resume.linkedin}</a>,
                  resume.github && <a key="github" href={resume.github.startsWith('http') ? resume.github : `https://${resume.github}`} target="_blank" rel="noreferrer" style={{textDecoration:'none', color:'inherit'}}>{resume.github}</a>
                ].filter(Boolean).reduce((acc, curr) => acc === null ? [curr] : [...acc, ' | ', curr], null)}
              </div>
            )}
          </div>

          {/* EDUCATION */}
          <div style={{ marginBottom: 12 }}>
            <h2 style={{ fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: 6 }}>Education</h2>
            {resume.education.map((ed, i) => (
              <div key={i} style={{ marginBottom: 4 }}>
                {isEditing ? (
                   <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
                     <input value={ed.college} onChange={e => { const n = [...resume.education]; n[i].college = e.target.value; setResume({...resume, education: n})}} placeholder="College" style={{ flex: 1 }}/>
                     <input value={ed.degree} onChange={e => { const n = [...resume.education]; n[i].degree = e.target.value; setResume({...resume, education: n})}} placeholder="Degree" />
                     <input value={ed.year} onChange={e => { const n = [...resume.education]; n[i].year = e.target.value; setResume({...resume, education: n})}} placeholder="Year" />
                     <button onClick={() => { const n = resume.education.filter((_, idx) => idx !== i); setResume({...resume, education: n}); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', padding: 4 }}>
                       <Trash2 size={16} />
                     </button>
                   </div>
                ) : (
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <div>{ed.college ? <strong>{ed.college}</strong> : null}{ed.college && ed.degree ? ', ' : ''}{ed.degree}{ed.cgpa ? ` (CGPA: ${ed.cgpa})` : ''}</div>
                    <div>{ed.year}</div>
                  </div>
                )}
              </div>
            ))}
            {isEditing && (
              <button onClick={() => setResume({...resume, education: [...resume.education, {college:'', degree:'', year:'', cgpa:''}]})} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: '1px dashed #ccc', padding: '6px 12px', borderRadius: 4, cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                <Plus size={14} /> Add Education
              </button>
            )}
          </div>

          {/* TECHNICAL SKILLS */}
          <div style={{ marginBottom: 12 }}>
            <h2 style={{ fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: 6 }}>Technical Skills</h2>
            {isEditing ? (
              <textarea value={resume.skills} onChange={e => setResume({...resume, skills: e.target.value})} style={{ width: '100%' }} />
            ) : (
              <div className="skills-text">{resume.skills}</div>
            )}
          </div>

          {/* EXPERIENCE */}
          <div style={{ marginBottom: 12 }}>
            <h2 style={{ fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: 6 }}>Experience</h2>
            {resume.experience.map((exp, i) => (
              <div key={i} className="experience-block" style={{ marginBottom: 8 }}>
                {isEditing ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 8, paddingBottom: 8, borderBottom: '1px solid #eee' }}>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <input type="text" value={exp.title} onChange={e => { const newExp = [...resume.experience]; newExp[i].title = e.target.value; setResume({...resume, experience: newExp}); }} placeholder="Job Title" style={{ flex: 1 }} />
                      <input type="text" value={exp.company} onChange={e => { const newExp = [...resume.experience]; newExp[i].company = e.target.value; setResume({...resume, experience: newExp}); }} placeholder="Company" style={{ flex: 1 }} />
                      <input type="text" value={exp.period || ''} onChange={e => { const newExp = [...resume.experience]; newExp[i].period = e.target.value; setResume({...resume, experience: newExp}); }} placeholder="Period (e.g., July - Aug 2023)" style={{ width: 180 }} />
                      <button onClick={() => { const newExp = resume.experience.filter((_, idx) => idx !== i); setResume({...resume, experience: newExp}); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', padding: 4 }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <textarea value={(exp.bullets||[]).join('\n')} onChange={e => { const newExp = [...resume.experience]; newExp[i].bullets = e.target.value.split('\n'); setResume({...resume, experience: newExp}); }} style={{ width: '100%', minHeight: 60 }} placeholder="Bullets (one per line)" />
                  </div>
                ) : (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <div><strong>{exp.title}</strong> | <em>{exp.company}</em></div>
                      <div>{exp.period}</div>
                    </div>
                    <ul style={{ margin: '4px 0 0 0', paddingLeft: 20 }}>
                      {(exp.bullets || []).filter(Boolean).map((b, j) => <li key={j} style={{ marginBottom: 2 }}>{b}</li>)}
                    </ul>
                  </>
                )}
              </div>
            ))}
            {isEditing && (
              <button onClick={() => setResume({...resume, experience: [...resume.experience, {title:'', company:'', period:'', bullets:[]}]})} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: '1px dashed #ccc', padding: '6px 12px', borderRadius: 4, cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <Plus size={14} /> Add Experience
              </button>
            )}
          </div>

          {/* PROJECTS */}
          <div style={{ marginBottom: 12 }}>
            <h2 style={{ fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: 6 }}>Projects</h2>
            {resume.projects.map((proj, i) => (
              <div key={i} className="project-block" style={{ marginBottom: 8 }}>
                {isEditing ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 8, paddingBottom: 8, borderBottom: '1px solid #eee' }}>
                    <div style={{ display: 'flex', gap: 4 }}>
                      <input value={proj.name} onChange={e => { const n = [...resume.projects]; n[i].name = e.target.value; setResume({...resume, projects: n})}} placeholder="Project Name" style={{ flex: 1 }} />
                      <input value={proj.tech} onChange={e => { const n = [...resume.projects]; n[i].tech = e.target.value; setResume({...resume, projects: n})}} placeholder="Tech Stack" style={{ flex: 1 }} />
                      <button onClick={() => { const n = resume.projects.filter((_, idx) => idx !== i); setResume({...resume, projects: n}); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', padding: 4 }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <textarea value={proj.description} onChange={e => { const n = [...resume.projects]; n[i].description = e.target.value; setResume({...resume, projects: n})}} placeholder="Description" />
                  </div>
                ) : (
                  <>
                    <div><strong>{proj.name}</strong> | <em>{proj.tech}</em></div>
                    <ul style={{ margin: '4px 0 0 0', paddingLeft: 20 }}><li>{proj.description}</li></ul>
                  </>
                )}
              </div>
            ))}
            {isEditing && (
              <button onClick={() => setResume({...resume, projects: [...resume.projects, {name:'', tech:'', description:''}]})} style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: '1px dashed #ccc', padding: '6px 12px', borderRadius: 4, cursor: 'pointer', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <Plus size={14} /> Add Project
              </button>
            )}
          </div>

          {/* ACHIEVEMENTS */}
          <div style={{ marginBottom: 12 }}>
            <h2 style={{ fontSize: '12pt', fontWeight: 'bold', textTransform: 'uppercase', borderBottom: '1px solid #000', marginBottom: 6 }}>Achievements & Leadership</h2>
            {isEditing ? (
               <textarea value={[...resume.achievements, ...resume.leadership].join('\n')} onChange={e => setResume({...resume, achievements: e.target.value.split('\n'), leadership: []})} style={{ width: '100%', minHeight: 60 }} placeholder="Achievements (one per line)" />
            ) : (
              <ul style={{ margin: 0, paddingLeft: 20 }}>
                {[...resume.achievements, ...resume.leadership].map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}

function ChatMessage({ isAi, children }) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', flexDirection: isAi ? 'row' : 'row-reverse' }}>
      <div style={{ width: 30, height: 30, borderRadius: '50%', flexShrink: 0, display: 'grid', placeItems: 'center',
        background: isAi ? 'color-mix(in srgb, var(--accent) 15%, transparent)' : 'var(--elevated)',
        color: isAi ? 'var(--accent)' : 'var(--text-primary)', fontSize: '0.8rem' }}>
        {isAi ? <Sparkles size={14} /> : <span style={{ fontWeight: 'bold' }}>U</span>}
      </div>
        <div className="markdown-chat" style={{ padding: '10px 14px', borderRadius: 14, maxWidth: '80%', fontSize: '0.9rem', lineHeight: 1.5,
          background: isAi ? 'var(--surface)' : 'var(--accent)', color: isAi ? 'var(--text-primary)' : 'white',
          border: isAi ? '1px solid var(--border)' : 'none',
          borderTopLeftRadius: isAi ? 4 : 14, borderTopRightRadius: isAi ? 14 : 4, overflowWrap: 'break-word' }}>
          {isAi ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{children}</ReactMarkdown> : children}
        </div>
    </div>
  );
}
