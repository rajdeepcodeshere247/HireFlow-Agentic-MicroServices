'use client';
import { smartFetch } from '@/lib/mockData';
import { useState, useEffect, useRef } from 'react';
import { useSession } from 'next-auth/react';
import { Editor } from '@monaco-editor/react';
import { Terminal, Camera, Lightbulb, Clock, Play, Pause, RotateCcw, Plus, X, MessageSquare, Copy, Code, Code2, PenTool, ExternalLink, BookOpen, CheckCircle, Users, Video } from 'lucide-react';
import dynamic from 'next/dynamic';
import io from 'socket.io-client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Link from 'next/link';
import ProblemSelector from './ProblemSelector';

const API = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

import { QUESTION_BANK, LANGUAGES, getLanguageBoilerplate } from '@/lib/questionBank';

export default function InterviewsPage() {
  const { data: session } = useSession();
  const [interviews, setInterviews] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [code, setCode] = useState(`/**\n * Code Challenge\n * Select a question from the top to begin.\n */\n`);
  const [notes, setNotes] = useState('');
  const [evalResult, setEvalResult] = useState(null);
  const [submittingFeedback, setSubmittingFeedback] = useState(false);
  const [showSchedule, setShowSchedule] = useState(false);
  const [isCallStarted, setIsCallStarted] = useState(false);
  const [scheduleForm, setScheduleForm] = useState({ title: '', scheduledAt: '', candidateId: '', interviewerId: '' });
  const [candidates, setCandidates] = useState([]);
  const [recruiters, setRecruiters] = useState([]);
  const [loadingInterviews, setLoadingInterviews] = useState(true);

  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileView, setMobileView] = useState('problem');
  const [leftPaneWidth, setLeftPaneWidth] = useState(320);
  const [isDragging, setIsDragging] = useState(false);
  const [centerLeftWidth, setCenterLeftWidth] = useState('40%');
  const [editorHeight, setEditorHeight] = useState('65%');
  const [isDraggingCenterLeft, setIsDraggingCenterLeft] = useState(false);
  const [isDraggingEditor, setIsDraggingEditor] = useState(false);

  const isAnyDragging = isDragging || isDraggingCenterLeft || isDraggingEditor;

  useEffect(() => {
    if (!isAnyDragging) return;
    const handleMouseMove = (e) => {
      if (isDragging) {
        let newWidth = e.clientX;
        if (newWidth < 200) newWidth = 200;
        if (newWidth > 600) newWidth = 600;
        setLeftPaneWidth(newWidth);
      }
      if (isDraggingCenterLeft) {
        const centerWorkspace = document.querySelector('.center-workspace-wrapper');
        if (centerWorkspace) {
          const rect = centerWorkspace.getBoundingClientRect();
          const newWidth = ((e.clientX - rect.left) / rect.width) * 100;
          if (newWidth > 20 && newWidth < 80) setCenterLeftWidth(`${newWidth}%`);
        }
      }
      if (isDraggingEditor) {
        const rightContainer = document.querySelector('.editor-terminal-wrapper');
        if (rightContainer) {
          const rect = rightContainer.getBoundingClientRect();
          const newHeight = ((e.clientY - rect.top) / rect.height) * 100;
          if (newHeight > 20 && newHeight < 80) setEditorHeight(`${newHeight}%`);
        }
      }
    };
    const handleMouseUp = () => { setIsDragging(false); setIsDraggingCenterLeft(false); setIsDraggingEditor(false); };
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isAnyDragging, isDragging, isDraggingCenterLeft, isDraggingEditor]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [activeQuestionData, setActiveQuestionData] = useState(null);
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [output, setOutput] = useState('');
  const [isRunningCode, setIsRunningCode] = useState(false);
  const [solutionsLog, setSolutionsLog] = useState([]);
  const [events, setEvents] = useState([]);
  const [matrixScores, setMatrixScores] = useState({ code: 0, comm: 0, logic: 0 });

  const isRecruiter = session?.user?.role === 'RECRUITER';
  
  const [isRecruiterPresent, setIsRecruiterPresent] = useState(false);
  const [isCandidatePresent, setIsCandidatePresent] = useState(false);

  const stateRef = useRef({ selectedId, code, language, activeQuestion, timer, isTimerRunning, isCallStarted });
  useEffect(() => {
    stateRef.current = { selectedId, code, language, activeQuestion, timer, isTimerRunning, isCallStarted };
  }, [selectedId, code, language, activeQuestion, timer, isTimerRunning, isCallStarted]);

  const toggleCall = (status) => {
    setIsCallStarted(status);
    if (socket && selectedId) {
      socket.emit('call-status', { interviewId: selectedId, isCallStarted: status });
    }
  };

  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const s = io(API, { withCredentials: true });
    setSocket(s);

    s.on('code-sync', (data) => {
      if (data.code !== undefined) setCode(data.code);
      if (data.languageId) {
        const lang = LANGUAGES.find(l => l.id === data.languageId);
        if (lang) setLanguage(lang);
      }
      if (data.questionId) {
        setActiveQuestion(data.questionId);
        let found = null;
        for (const cat of QUESTION_BANK) {
          found = cat.questions.find(x => x.id === data.questionId);
          if (found) break;
        }
        if (found) setActiveQuestionData(found);
      }
    });

    s.on('timer-sync', (data) => {
      setTimer(data.time);
      setIsTimerRunning(data.isRunning);
    });

    s.on('question-sync', (data) => {
      setActiveQuestion(data.questionId);
      let found = null;
      for (const cat of QUESTION_BANK) {
        found = cat.questions.find(x => x.id === data.questionId);
        if (found) break;
      }
      if (found) setActiveQuestionData(found);
    });

    s.on('presence-update', (data) => {
      if (data.role === 'RECRUITER') setIsRecruiterPresent(data.status === 'joined');
      if (data.role === 'CANDIDATE') setIsCandidatePresent(data.status === 'joined');
    });

    s.on('request-sync', (data) => {
      if (isRecruiter) {
        setIsCandidatePresent(true); // We know candidate is here because they asked for sync
        const current = stateRef.current;
        s.emit('force-sync', {
          interviewId: current.selectedId,
          code: current.code,
          languageId: current.language?.id,
          questionId: current.activeQuestion,
          timer: current.timer,
          isTimerRunning: current.isTimerRunning,
          isCallStarted: current.isCallStarted
        });
      }
    });

    s.on('force-sync', (data) => {
      if (!isRecruiter) {
        setIsRecruiterPresent(true); // We know recruiter is here because they forced sync
        if (data.code !== undefined) setCode(data.code);
        if (data.languageId) {
          const lang = LANGUAGES.find(l => l.id === data.languageId);
          if (lang) setLanguage(lang);
        }
        if (data.questionId) {
          setActiveQuestion(data.questionId);
          let found = null;
          for (const cat of QUESTION_BANK) {
            found = cat.questions.find(x => x.id === data.questionId);
            if (found) break;
          }
          if (found) setActiveQuestionData(found);
        }
        if (data.timer !== undefined) setTimer(data.timer);
        if (data.isTimerRunning !== undefined) setIsTimerRunning(data.isTimerRunning);
        if (data.isCallStarted !== undefined) setIsCallStarted(data.isCallStarted);
      }
    });

    s.on('call-status', (data) => {
      setIsCallStarted(data.isCallStarted);
    });

    return () => s.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRecruiter]);

  useEffect(() => {
    if (socket && selectedId) {
      socket.emit('join-interview', { interviewId: selectedId, role: isRecruiter ? 'RECRUITER' : 'CANDIDATE' });
      // Ask host for current state if candidate
      if (!isRecruiter) {
        socket.emit('request-sync', { interviewId: selectedId, role: 'CANDIDATE' });
      }
    }
  }, [socket, selectedId, isRecruiter]);

  const handleCodeChange = (newCode) => {
    setCode(newCode || '');
    if (socket && selectedId) {
      socket.emit('code-update', { interviewId: selectedId, code: newCode });
    }
  };

  const handleLanguageChange = (e) => {
    const langId = e.target.value;
    const lang = LANGUAGES.find(l => l.id === langId);
    setLanguage(lang);
    if (activeQuestion) {
      const newCode = getLanguageBoilerplate(lang.codeId, activeQuestion);
      setCode(newCode);
      if (socket && selectedId) {
        socket.emit('code-update', { interviewId: selectedId, code: newCode, languageId: langId });
      }
    } else {
      if (socket && selectedId) {
        socket.emit('code-update', { interviewId: selectedId, languageId: langId });
      }
    }
  };

  const handleQuestionSelect = (qId) => {
    if (!qId) return;
    setActiveQuestion(qId);
    
    let qData = null;
    for (const cat of QUESTION_BANK) {
      const q = cat.questions.find(x => x.id === qId);
      if (q) { qData = q; break; }
    }
    setActiveQuestionData(qData);
    
    const newCode = getLanguageBoilerplate(language.codeId, qId);
    setCode(newCode);
    setOutput('');
    
    if (socket && selectedId) {
      socket.emit('code-update', { interviewId: selectedId, code: newCode, questionId: qId });
      socket.emit('question-update', { interviewId: selectedId, questionId: qId });
    }
  };

  const handleTimerToggle = () => {
    const nextState = !isTimerRunning;
    setIsTimerRunning(nextState);
    if (socket && selectedId) {
      socket.emit('timer-update', { interviewId: selectedId, time: timer, isRunning: nextState });
    }
  };

  const handleTimerReset = () => {
    setIsTimerRunning(false);
    setTimer(0);
    if (socket && selectedId) {
      socket.emit('timer-update', { interviewId: selectedId, time: 0, isRunning: false });
    }
  };

  const addEvent = (type, message) => {
    setEvents(e => [...e, { time: formatTime(timer), type, message }]);
  };

  const fetchInterviews = () => {
    smartFetch(`/api/interviews`, { cache: 'no-store' })
      .then((d) => {
        const list = d.interviews || [];
        setInterviews(list);
        if (!selectedId && list.length > 0) {
          setSelectedId(list[0].id);
        }
        setLoadingInterviews(false);
      })
      .catch((e) => { console.error(e); setLoadingInterviews(false); });
  };

  useEffect(() => {
    fetchInterviews();
    smartFetch(`/api/candidates`, { cache: 'no-store' }).then((d) => setCandidates(d.candidates || [])).catch(console.error);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (interviews.length > 0 && !selectedId) {
      setSelectedId(interviews[0].id);
    }
  }, [interviews, selectedId]);

  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer(t => {
          const newT = t + 1;
          // Optionally sync timer every 10 seconds to keep clients precisely in sync
          if (isRecruiter && newT % 10 === 0 && socket && selectedId) {
            socket.emit('timer-update', { interviewId: selectedId, time: newT, isRunning: true });
          }
          return newT;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, isRecruiter, socket, selectedId]);

  const formatTime = (s) => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

  const selected = interviews.find((iv) => iv.id === selectedId) || interviews[0];

  const submitEvaluation = async () => {
    if (!selected || !evalResult || !notes.trim()) return;
    setSubmittingFeedback(true);
    try {
      const ratingMap = { 'Strong No': 1, 'No': 2, 'Yes': 3, 'Strong Yes': 4 };
      await smartFetch(`/api/interviews/${selected.id}/feedback`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rating: ratingMap[evalResult] || 3, verdict: evalResult, comments: notes, matrixScores, events }),
      });
      alert('Evaluation saved!'); 
      fetchInterviews();
    } catch (e) { console.error(e); }
    setSubmittingFeedback(false);
  };

  const scheduleInterview = async (e) => {
    e.preventDefault();
    if (!session?.user?.id) return alert("You must be logged in to schedule an interview.");
    
    try {
      await smartFetch(`/api/interviews`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...scheduleForm, interviewerId: session.user.id }),
      });
      setShowSchedule(false);
      fetchInterviews();
    } catch (e) { console.error(e); }
  };

  const runCode = async () => {
    setIsRunningCode(true);
    setOutput('Running...');
  
    try {
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          compiler: language.id,
          code: (language.id === 'java' && !code.includes('import java.util')) ? 'import java.util.*;\n' + code : code
        })
      });
      const data = await res.json();
      
      let resultOutput = '';
      if (data.status !== "0" && !data.program_output && !data.compiler_error) {
        resultOutput = `API Error: Execution failed.`;
      } else {
        const compileOut = data.compiler_error || data.compiler_message || '';
        const runOut = data.program_output || data.program_error || '';
        resultOutput = (compileOut ? `[Compile Output]\n${compileOut}\n` : '') + runOut;
      }
      
      let finalOutput = resultOutput.trim() || 'Execution finished but no output was produced.';
      if (finalOutput.includes('OCI runtime error') || finalOutput.includes('crun: clone')) {
        finalOutput = 'The execution engine is currently processing a high volume of requests. Please wait a few seconds and try running your code again.';
      }
      
      setOutput(finalOutput);
      
      if (resultOutput.includes('Error') || resultOutput.includes('Failed') || resultOutput.includes('❌')) {
        addEvent('fail', 'Code execution failed/errors.');
      } else if (resultOutput.includes('✅')) {
        addEvent('pass', 'Code execution passed test cases.');
        // If it passed, log it to solutions
        setSolutionsLog(prev => [...prev, { time: new Date(), code: code, language: language.name }]);
      }
    } catch(e) {
      setOutput('Error connecting to execution engine: ' + e.message);
      addEvent('error', 'Execution error: ' + e.message);
    }
    setIsRunningCode(false);
  };

  const statusColor = (s) => ({ SCHEDULED: 'var(--accent)', COMPLETED: '#2F9D94', IN_PROGRESS: 'var(--highlight)' }[s] || 'var(--text-secondary)');

  return (
    <div className="interviews-layout" style={{ userSelect: isAnyDragging ? 'none' : 'auto' }}>

      {/* LEFT PANE: INTERVIEW LIST + VIDEO */}
      <section className="interviews-sidebar" style={{ width: isMobile ? '100%' : '320px', flexShrink: 0 }}>
        <div className="row-between" style={{ padding: '0 4px', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="/logo.png" alt="HireFlow" style={{ height: 28, width: 'auto', objectFit: 'contain' }} />
            <span style={{ fontWeight: 700, fontSize: '1.05rem', color: '#fff' }}>HireFlow</span>
          </div>
          <div className="row-sm" style={{ gap: 8 }}>
            <Link href="/interviews/help" className="btn" style={{ fontSize: '0.8rem', padding: '4px 10px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 100, display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-primary)', textDecoration: 'none' }} title="Interview Room Guide">
              <BookOpen size={14} color="var(--accent)" /> Help Guide
            </Link>
            {isRecruiter && <button className="btn-icon" style={{ width: 28, height: 28 }} onClick={() => setShowSchedule(true)}><Plus size={14} /></button>}
          </div>
        </div>

        <div className="soft-panel stack-sm" style={{ flex: 1, overflowY: 'auto', padding: 8 }}>
          {loadingInterviews ? <p className="muted" style={{ textAlign: 'center', padding: 16, fontSize: '0.85rem' }}>Loading...</p> :
            interviews.length === 0 ? <p className="muted" style={{ textAlign: 'center', padding: 16, fontSize: '0.85rem' }}>No interviews</p> :
            interviews.map((iv) => (
              <div key={iv.id} onClick={() => { setSelectedId(iv.id); setIsCallStarted(false); }}
                style={{ padding: '10px 12px', borderRadius: 10, cursor: 'pointer', background: iv.id === (selected?.id) ? 'color-mix(in srgb, var(--accent) 12%, transparent)' : 'transparent', transition: 'background 0.15s' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: 2 }}>{iv.candidate?.name || 'Unknown'}</div>
                  <button onClick={(e) => { e.stopPropagation(); navigator.clipboard.writeText(`${window.location.origin}/interviews?join=${iv.id}`); alert('Invite link copied!'); }} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}><Copy size={12}/></button>
                </div>
                <div className="muted" style={{ fontSize: '0.75rem' }}>{iv.title}</div>
                <div className="row-sm" style={{ marginTop: 4 }}>
                  <span style={{ fontSize: '0.7rem', padding: '2px 6px', borderRadius: 100, background: `color-mix(in srgb, ${statusColor(iv.status)} 15%, transparent)`, color: statusColor(iv.status), fontWeight: 500 }}>{iv.status}</span>
                  <span className="muted" style={{ fontSize: '0.7rem' }}>{new Date(iv.scheduledAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                </div>
              </div>
            ))
          }
        </div>

        {/* Video / Screen Share (Jitsi Meet) */}
        <div className="soft-panel" style={{ padding: 10, flexShrink: 0, marginTop: 'auto' }}>
          <div style={{ borderRadius: 10, background: '#1a1a1a', minHeight: 280, height: 'auto', overflow: 'hidden', border: '1px solid var(--border)', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
            {selected ? (
              isCallStarted ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#ccc', width: '100%' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'color-mix(in srgb, #10b981 15%, transparent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', boxShadow: '0 0 20px color-mix(in srgb, #10b981 20%, transparent)' }}>
                    <Video size={28} color="#10b981" />
                  </div>
                  <div style={{ marginBottom: 24, fontSize: '1.1rem', color: '#10b981', fontWeight: 600 }}>Call is active</div>
                  {/* PRESENCE & TIMER IN CALL ACTIVE STATE */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: 100, border: '1px solid rgba(255,255,255,0.1)' }}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: (isRecruiter || isRecruiterPresent) ? '#10b981' : 'var(--text-muted)' }}>Recruiter</span>
                      <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
                      <span style={{ fontSize: '0.75rem', fontWeight: 600, color: (!isRecruiter || isCandidatePresent) ? '#10b981' : 'var(--text-muted)' }}>Candidate</span>
                    </div>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: 100, border: '1px solid rgba(255,255,255,0.1)' }}>
                      <Clock size={14} color="var(--accent)" />
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem', fontWeight: 600 }}>{formatTime(timer)}</span>
                      {isRecruiter && (
                        <div style={{ display: 'flex', gap: 4, marginLeft: 8, borderLeft: '1px solid rgba(255,255,255,0.1)', paddingLeft: 8 }}>
                          <button onClick={handleTimerToggle} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: isTimerRunning ? '#ef4444' : '#10b981' }} title={isTimerRunning ? 'Pause Timer' : 'Start Timer'}>
                            {isTimerRunning ? <Pause size={14} /> : <Play size={14} />}
                          </button>
                          <button onClick={handleTimerReset} style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }} title="Reset Timer">
                            <RotateCcw size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  <a 
                    href={`https://meet.jit.si/HireFlow-Room-${selected.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary" 
                    style={{ background: 'var(--accent)', color: '#000', border: 'none', padding: '10px 24px', fontSize: '1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, textDecoration: 'none', marginBottom: 16 }}
                  >
                    <Video size={18} fill="currentColor" /> Open Video Call
                  </a>
                  {isRecruiter && (
                    <button 
                      className="btn" 
                      onClick={() => toggleCall(false)} 
                      style={{ padding: '8px 16px', background: '#ef4444', color: '#fff', border: 'none', fontSize: '0.85rem', borderRadius: 100, fontWeight: 600 }}
                    >
                      End Call
                    </button>
                  )}
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#ccc', fontSize: '0.9rem' }}>
                  <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'color-mix(in srgb, var(--accent) 15%, transparent)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem', boxShadow: '0 0 20px color-mix(in srgb, var(--accent) 20%, transparent)' }}>
                    <Users size={28} color="var(--accent)" />
                  </div>
                  <div style={{ marginBottom: 24, fontSize: '1.05rem', textAlign: 'center' }}>Interview with <span style={{ fontWeight: 700, color: '#fff', display: 'block', marginTop: 4 }}>{selected.candidate?.name || 'Candidate'}</span></div>
                  {isRecruiter ? (
                    <button 
                      className="btn btn-primary" 
                      onClick={() => {
                        toggleCall(true);
                        window.open(`https://meet.jit.si/HireFlow-Room-${selected.id}`, '_blank');
                      }} 
                      style={{ background: 'var(--accent)', color: '#000', border: 'none', padding: '10px 20px', fontSize: '0.95rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, width: '100%', justifyContent: 'center' }}
                    >
                      <Video size={16} fill="currentColor" /> Start Video Call
                    </button>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.05)', padding: '12px 16px', borderRadius: 100, border: '1px solid rgba(255,255,255,0.1)' }}>
                      <div className="spinner" style={{ width: 14, height: 14, borderWidth: 2, borderTopColor: 'var(--accent)' }} />
                      <span style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 500 }}>Waiting for recruiter...</span>
                    </div>
                  )}
                </div>
              )
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#666', fontSize: '0.85rem' }}>
                Select an interview
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CENTER WORKSPACE: LEETCODE STYLE */}
      <section className="panel-card" style={{ flex: 1, padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Navbar */}
        <div className="editor-navbar row-between" style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)', background: 'var(--bg-main)', position: 'relative', zIndex: 50 }}>
          <div className="row-sm" style={{ flex: 1, gap: 12 }}>
            {isRecruiter ? (
              <ProblemSelector 
                activeQuestion={activeQuestion} 
                onSelectQuestion={handleQuestionSelect} 
              />
            ) : (
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500, padding: '0 8px' }}>
                {activeQuestion ? 'Problem Assigned' : 'Waiting for Recruiter...'}
              </div>
            )}
            
            <select className="input-field" style={{ padding: '6px 12px', height: '32px', fontSize: '0.85rem', background: 'var(--surface)', border: '1px solid var(--border)', width: 'auto', cursor: 'pointer', borderRadius: '6px' }} 
              value={language.id} 
              onChange={handleLanguageChange}>
              {LANGUAGES.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
            </select>
          </div>
          <div className="row-sm" style={{ gap: 16 }}>
            <button className="btn btn-primary" onClick={runCode} disabled={isRunningCode} style={{ padding: '6px 16px', fontSize: '0.85rem', background: '#2F9D94', color: '#fff', border: 'none' }}>
              {isRunningCode ? 'Running...' : <><Play size={14} style={{ marginRight: 6 }} /> Run / Test</>}
            </button>
          </div>
        </div>
        
        <div className="center-workspace-wrapper" style={{ display: 'flex', flex: 1, overflow: 'hidden', flexDirection: isMobile ? 'column' : 'row' }}>
            
            {isMobile && (
              <div style={{ display: 'flex', gap: 8, padding: '12px 16px', background: 'var(--elevated)', borderBottom: '1px solid var(--border)' }}>
                <button 
                  onClick={() => setMobileView('problem')} 
                  style={{ flex: 1, padding: '8px', borderRadius: '8px', background: mobileView === 'problem' ? 'var(--accent)' : 'transparent', color: mobileView === 'problem' ? '#fff' : 'var(--text-secondary)', border: '1px solid', borderColor: mobileView === 'problem' ? 'var(--accent)' : 'var(--border)', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' }}
                >
                  Problem
                </button>
                <button 
                  onClick={() => setMobileView('editor')} 
                  style={{ flex: 1, padding: '8px', borderRadius: '8px', background: mobileView === 'editor' ? 'var(--accent)' : 'transparent', color: mobileView === 'editor' ? '#fff' : 'var(--text-secondary)', border: '1px solid', borderColor: mobileView === 'editor' ? 'var(--accent)' : 'var(--border)', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' }}
                >
                  Code Editor
                </button>
              </div>
            )}

            {/* PROBLEM DESCRIPTION PANE */}
            {(!isMobile || mobileView === 'problem') && (
              <div style={{ width: isMobile ? '100%' : centerLeftWidth, borderRight: isMobile ? 'none' : '1px solid var(--border)', display: 'flex', flexDirection: 'column', background: 'var(--bg-main)', flex: isMobile ? 1 : 'none', overflow: 'hidden' }}>
                <div className="row-sm" style={{ padding: '0 16px', background: 'var(--elevated)', borderBottom: '1px solid var(--border)', gap: 20 }}>
                  {['Description', 'Solutions'].map(tab => (
                    <button key={tab} 
                      onClick={() => {
                        if (tab === 'Solutions') setOutput('Solutions log view selected.');
                      }}
                      style={{
                      padding: '12px 0', border: 'none', background: 'transparent',
                      color: tab === 'Description' ? 'var(--text-primary)' : 'var(--text-secondary)',
                      fontWeight: tab === 'Description' ? 600 : 400,
                      borderBottom: tab === 'Description' ? '2px solid var(--accent)' : '2px solid transparent',
                      cursor: 'pointer', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6
                    }}>
                      {tab === 'Description' && <BookOpen size={14} style={{ color: 'var(--accent)' }} />}
                      {tab}
                    </button>
                  ))}
                </div>
                <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }} className="markdown-body">
                  {activeQuestionData ? (
                    <>
                      <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '12px', color: 'var(--text-primary)' }}>{activeQuestionData.title}</h2>
                      <div className="row-sm" style={{ gap: 16, marginBottom: '24px' }}>
                        <span style={{ 
                          fontSize: '0.75rem', 
                          padding: '4px 10px', 
                          borderRadius: '100px', 
                          background: activeQuestionData.difficulty === 'Easy' ? 'rgba(16, 185, 129, 0.15)' : activeQuestionData.difficulty === 'Medium' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                          color: activeQuestionData.difficulty === 'Easy' ? '#10b981' : activeQuestionData.difficulty === 'Medium' ? '#f59e0b' : '#ef4444',
                          fontWeight: 600
                        }}>{activeQuestionData.difficulty}</span>
                      </div>
                      
                      <div style={{ fontSize: '0.95rem', lineHeight: 1.6, color: 'var(--text-primary)' }}>
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {activeQuestionData.description}
                        </ReactMarkdown>
                      </div>
                      
                      {activeQuestionData.examples && activeQuestionData.examples.length > 0 && (
                        <div style={{ marginTop: '32px' }}>
                          {activeQuestionData.examples.map((ex, idx) => (
                            <div key={idx} style={{ marginBottom: '20px' }}>
                              <strong style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Example {idx + 1}:</strong>
                              <div style={{ background: 'var(--surface)', padding: '16px', borderRadius: '8px', marginTop: '12px', border: '1px solid var(--border)', borderLeft: '3px solid var(--border)', fontFamily: 'Consolas, monospace', fontSize: '0.85rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
                                <span className="muted">Input:</span> {ex.input}
  <br/><span className="muted">Output:</span> {ex.output}
  {ex.explanation && <><br/><span className="muted">Explanation:</span> {ex.explanation}</>}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {activeQuestionData.constraints && activeQuestionData.constraints.length > 0 && (
                        <div style={{ marginTop: '32px' }}>
                          <strong style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Constraints:</strong>
                          <ul style={{ marginTop: '12px', paddingLeft: '24px', color: 'var(--text-secondary)' }}>
                            {activeQuestionData.constraints.map((c, idx) => (
                              <li key={idx} style={{ marginBottom: '6px' }}><code style={{ background: 'var(--surface)', padding: '2px 6px', borderRadius: 4, color: 'var(--text-primary)', fontSize: '0.85em' }}>{c}</code></li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {activeQuestionData.testCases && activeQuestionData.testCases.length > 0 && (
                        <div style={{ marginTop: '32px', paddingBottom: '24px' }}>
                          <strong style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Visible Test Cases:</strong>
                          <div style={{ marginTop: '12px', display: 'grid', gap: 10 }}>
                            {activeQuestionData.testCases.map((tc, idx) => (
                              <div key={idx} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '12px 14px', fontFamily: 'Consolas, monospace', fontSize: '0.82rem', color: 'var(--text-primary)', whiteSpace: 'pre-wrap' }}>
                                <div style={{ fontFamily: 'inherit', fontWeight: 700, marginBottom: 8 }}>{tc.name || `Case ${idx + 1}`}</div>
                                <span className="muted">Input:</span> {tc.input}
  <br/><span className="muted">Expected:</span> {tc.expected}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </>
                  ) : (
                    <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
                      Select a question from the dropdown to see its description.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* VERTICAL RESIZER (Center) */}
            {!isMobile && (
              <div 
                className="panel-resizer" 
                onMouseDown={(e) => { e.preventDefault(); setIsDraggingCenterLeft(true); }}
              />
            )}
            
            {/* EDITOR PANE */}
            {(!isMobile || mobileView === 'editor') && (
              <div className="editor-terminal-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', pointerEvents: isAnyDragging ? 'none' : 'auto' }}>
                {/* Editor Header */}
                <div className="row-between" style={{ padding: '8px 16px', background: 'var(--bg-main)', borderBottom: '1px solid var(--border)' }}>
                  <div className="row-sm" style={{ gap: 16 }}>
                    <div className="select-dropdown" style={{ minWidth: 120 }}>
                      <select value={language.codeId} onChange={(e) => {
                        const newLang = LANGUAGES.find(l => l.codeId === e.target.value);
                        setLanguage(newLang);
                        setCode(getLanguageBoilerplate(e.target.value, activeQuestion));
                      }} style={{ background: 'transparent', color: 'var(--text-primary)', border: 'none', outline: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>
                        {LANGUAGES.map(l => <option key={l.codeId} value={l.codeId} style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}>{l.name}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                <div style={{ height: isMobile ? 'auto' : editorHeight, flex: isMobile ? 1 : 'none', position: 'relative' }}>
                  <Editor 
                    height="100%" 
                    language={language.codeId === 'c++' ? 'cpp' : language.codeId} 
                    theme="vs-dark" 
                    value={code} 
                    onChange={handleCodeChange}
                    options={{ minimap: { enabled: false }, fontSize: 14, fontFamily: 'JetBrains Mono, monospace', padding: { top: 16 } }} 
                  />
              </div>

              {/* HORIZONTAL RESIZER */}
              {!isMobile && (
                <div 
                  className="panel-resizer-horizontal" 
                  onMouseDown={(e) => { e.preventDefault(); setIsDraggingEditor(true); }}
                />
              )}

              <div style={{ flex: 1, background: '#121212', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div className="row-sm" style={{ padding: '8px 16px', background: 'var(--elevated)', borderBottom: '1px solid var(--border)' }}>
                  <CheckCircle size={14} style={{ color: '#10b981' }} />
                  <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>Test Results</span>
                </div>
                <div style={{ flex: 1, padding: 16, overflowY: 'auto', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.85rem', color: output.includes('Failed') || output.includes('Error') || output.includes('❌') ? '#ef4444' : '#10b981', whiteSpace: 'pre-wrap', lineHeight: 1.5 }}>
                  {output || 'Output will appear here after execution...'}
                </div>
              </div>
            </div>
            )}
          </div>

      </section>

      {/* RIGHT: NOTES + EVALUATION (RECRUITER ONLY) */}
      {isRecruiter && (
        <section className="interviews-eval">
          <div className="panel-card" style={{ padding: 16 }}>
           <div className="row-between">
             <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Interview Timer</span>
             <div className="row-sm">
               <span style={{ fontFamily: 'monospace', fontSize: '1.2rem', fontWeight: 700, color: isTimerRunning ? 'var(--highlight)' : 'var(--text-primary)' }}>
                 {formatTime(timer)}
               </span>
               <button className="btn-icon" onClick={() => setIsTimerRunning(!isTimerRunning)} style={{ width: 32, height: 32, background: isTimerRunning ? 'var(--danger)' : 'var(--accent)', color: 'white', border: 'none' }}>
                 {isTimerRunning ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
               </button>
             </div>
           </div>
        </div>

        <div className="panel-card" style={{ padding: 12, display: 'flex', flexDirection: 'column', maxHeight: 200, overflowY: 'auto' }}>
          <div className="row-between" style={{ marginBottom: 8 }}>
            <span style={{ fontWeight: 600, fontSize: '0.85rem' }}><Clock size={12} style={{display:'inline', marginRight:4}}/> Timeline</span>
            <button className="btn btn-secondary" onClick={() => addEvent('hint', 'Hint provided')} style={{ padding: '2px 6px', fontSize: '0.7rem' }}><Lightbulb size={12} /> Record Hint</button>
          </div>
          <div className="stack-sm" style={{ gap: 4 }}>
            {events.length === 0 ? <p className="muted" style={{ fontSize: '0.75rem' }}>No events logged yet.</p> : events.map((ev, i) => (
              <div key={i} style={{ fontSize: '0.75rem', padding: '4px 6px', background: 'var(--surface)', borderRadius: 4, display: 'flex', gap: 6 }}>
                <span className="muted" style={{ fontFamily: 'monospace', flexShrink: 0 }}>[{ev.time}]</span>
                <span style={{ color: ev.type === 'fail' || ev.type === 'error' ? 'var(--danger)' : ev.type === 'hint' ? 'var(--highlight)' : 'var(--text-primary)', wordBreak: 'break-word', whiteSpace: 'pre-wrap' }}>{ev.message}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 12, padding: 16 }}>
          <div className="row-sm"><MessageSquare size={14} className="muted" /><span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Evaluation Notes</span></div>
          {selected?.feedback ? (
            <div className="soft-panel stack-sm" style={{ padding: 12 }}>
              <div className="row-between">
                <span className="muted" style={{ fontSize: '0.8rem' }}>Verdict</span>
                <span style={{ fontWeight: 600, fontSize: '0.85rem', color: selected.feedback.verdict?.includes('Yes') ? 'var(--accent)' : 'var(--danger)' }}>{selected.feedback.verdict}</span>
              </div>
              <div className="row-between">
                <span className="muted" style={{ fontSize: '0.8rem' }}>Rating</span>
                <span style={{ fontWeight: 600 }}>{selected.feedback.rating}/4</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{selected.feedback.comments}</p>
            </div>
          ) : (
            <>
              <textarea className="textarea" style={{ flex: 1, resize: 'none', background: 'var(--elevated)', border: 'none', padding: 12, fontSize: '0.85rem' }}
                placeholder="Write your evaluation..." value={notes} onChange={(e) => setNotes(e.target.value)} />
              
              <div className="stack-sm" style={{ padding: '8px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                <span className="muted" style={{ fontSize: '0.8rem', fontWeight: 500 }}>Scoring Matrix (1-5)</span>
                {['Code Quality', 'Communication', 'Logic & Speed'].map((skill, idx) => {
                  const key = ['code', 'comm', 'logic'][idx];
                  return (
                    <div key={key} className="row-between">
                      <span style={{ fontSize: '0.8rem' }}>{skill}</span>
                      <div className="row-sm" style={{ gap: 4 }}>
                        {[1,2,3,4,5].map(score => (
                          <button key={score} className="btn-icon" onClick={() => setMatrixScores(s => ({...s, [key]: score}))} style={{ width: 22, height: 22, fontSize: '0.75rem', background: matrixScores[key] === score ? 'var(--accent)' : 'var(--elevated)', color: matrixScores[key] === score ? 'white' : 'inherit' }}>{score}</button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="stack-sm">
                <span className="muted" style={{ fontSize: '0.8rem', fontWeight: 500 }}>Verdict</span>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
                  {['Strong No', 'No', 'Yes', 'Strong Yes'].map((v) => (
                    <button key={v} className="btn btn-secondary" onClick={() => setEvalResult(v)}
                      style={{ padding: '6px 0', fontSize: '0.78rem', background: evalResult === v ? 'color-mix(in srgb, var(--accent) 15%, transparent)' : undefined, borderColor: evalResult === v ? 'var(--accent)' : undefined, color: evalResult === v ? 'var(--accent)' : undefined }}>
                      {v}
                    </button>
                  ))}
                </div>
              </div>
              <button className="btn btn-primary" onClick={submitEvaluation} disabled={submittingFeedback || !evalResult || !notes.trim()} style={{ width: '100%', justifyContent: 'center', fontSize: '0.85rem' }}>
                {submittingFeedback ? 'Saving...' : 'Submit Evaluation'}
              </button>
            </>
          )}
        </div>
      </section>
      )}

      {/* SCHEDULE MODAL */}
      {showSchedule && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)', display: 'grid', placeItems: 'center', zIndex: 1000 }}
          onClick={() => setShowSchedule(false)}>
          <form className="panel-card stack" style={{ width: 420, padding: 24 }} onClick={(e) => e.stopPropagation()} onSubmit={scheduleInterview}>
            <div className="row-between"><h3 style={{ fontWeight: 600 }}>Schedule Interview</h3><button type="button" className="btn-icon" onClick={() => setShowSchedule(false)}><X size={18} /></button></div>
            <div className="stack" style={{ gap: 10 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 500 }}>Title</label>
              <input className="input-field" placeholder="e.g. Technical Screen" value={scheduleForm.title} onChange={(e) => setScheduleForm({ ...scheduleForm, title: e.target.value })} required />
              <label style={{ fontSize: '0.85rem', fontWeight: 500 }}>Date & Time</label>
              <input className="input-field" type="datetime-local" value={scheduleForm.scheduledAt} onChange={(e) => setScheduleForm({ ...scheduleForm, scheduledAt: e.target.value })} required />
              <label style={{ fontSize: '0.85rem', fontWeight: 500 }}>Candidate</label>
              <select className="input-field" value={scheduleForm.candidateId} onChange={(e) => setScheduleForm({ ...scheduleForm, candidateId: e.target.value })} required>
                <option value="">Select candidate...</option>
                {candidates.map(c => <option key={c.id} value={c.id}>{c.name || c.email || c.id}</option>)}
              </select>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', marginTop: 8 }}>Schedule</button>
          </form>
        </div>
      )}
    </div>
  );
}
