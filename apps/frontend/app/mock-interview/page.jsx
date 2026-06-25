'use client';
import { smartFetch } from '@/lib/mockData';
import { useState, useEffect, useRef } from 'react';
import { Brain, Play, Send, CheckCircle2, AlertCircle, ChevronRight, RotateCcw, Award, Clock, Mic, MicOff, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const API = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

const ROLES = ['Frontend Engineer', 'Backend Engineer', 'Product Designer', 'Data Analyst', 'DevOps Engineer', 'Full Stack Developer', 'ML Engineer'];
const LEVELS = ['Junior', 'Mid-Level', 'Senior', 'Lead'];
const TYPES = ['Technical', 'Behavioral', 'System Design', 'Technical + Behavioral'];

export default function MockInterviewPage() {
  const [phase, setPhase] = useState('setup'); // setup | interview | results
  const [config, setConfig] = useState({ roleFocus: ROLES[0], level: LEVELS[1], interviewType: TYPES[0], count: 5 });
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState('');
  const [interimAnswer, setInterimAnswer] = useState('');
  const [answers, setAnswers] = useState([]);
  const [evaluations, setEvaluations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [sessions, setSessions] = useState([]);
  const [tips, setTips] = useState([]);
  const [timeLeft, setTimeLeft] = useState(180);
  const [isRecording, setIsRecording] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const answerRef = useRef('');
  const baseAnswerRef = useRef('');
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [showingFeedback, setShowingFeedback] = useState(false);

  useEffect(() => { answerRef.current = answer; }, [answer]);

  useEffect(() => {
    const saved = sessionStorage.getItem('mockSession');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setPhase(parsed.phase || 'setup');
        setConfig(parsed.config || config);
        setQuestions(parsed.questions || []);
        setCurrentQ(parsed.currentQ || 0);
        setAnswers(parsed.answers || []);
        setEvaluations(parsed.evaluations || []);
        setTips(parsed.tips || []);
        setTimeLeft(parsed.timeLeft || 180);
      } catch (e) { console.error('Failed to parse session storage'); }
    }
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (hydrated && phase !== 'setup') {
      sessionStorage.setItem('mockSession', JSON.stringify({
        phase, config, questions, currentQ, answers, evaluations, tips, timeLeft, showingFeedback
      }));
    }
    if (hydrated && phase === 'setup') {
      sessionStorage.removeItem('mockSession');
    }
  }, [phase, config, questions, currentQ, answers, evaluations, tips, timeLeft, hydrated]);

  useEffect(() => {
    if (phase !== 'interview' || evaluating) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          submitAnswerRef();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, currentQ, evaluating]);

  const submitAnswerRef = async () => {
    let finalAnswer = answerRef.current;
    
    if (isRecordingRef.current) {
      setEvaluating(true);
      finalAnswer = await new Promise((resolve) => {
        window.resolveTranscription = resolve;
        isRecordingRef.current = false;
        if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
          mediaRecorderRef.current.stop();
        }
        if (window.currentRecognition) {
          window.currentRecognition.stop();
        }
      });
    }

    if (!finalAnswer.trim()) {
      setEvaluating(false);
      return;
    }
    setEvaluating(true);
    const q = questions[currentQ];
    try {
      const ev = await smartFetch(`/api/mock-interview/answer`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q?.question || '', answer: finalAnswer, jobRole: config.roleFocus }),
      });
      setAnswers(prev => [...prev, finalAnswer]);
      setEvaluations(prev => [...prev, ev]);

      setShowingFeedback(true);
    } catch (e) { console.error(e); }
    setEvaluating(false);
  };

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(prev => prev + 1); 
      setAnswer('');
      setTimeLeft(180);
      setShowingFeedback(false);
    } else {
      setPhase('results');
    }
  };

  const isRecordingRef = useRef(false);

  const toggleRecording = async () => {
    if (isRecording) {
      isRecordingRef.current = false;
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
      if (window.currentRecognition) {
        window.currentRecognition.stop();
      }
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      isRecordingRef.current = true;
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRec) {
        const rec = new SpeechRec();
        rec.continuous = true;
        rec.interimResults = true;
        rec.lang = 'en-US';
        
        rec.onresult = (e) => {
          let finalTrans = '';
          let interimTrans = '';
          for (let i = 0; i < e.results.length; ++i) {
            if (e.results[i].isFinal) finalTrans += e.results[i][0].transcript;
            else interimTrans += e.results[i][0].transcript;
          }
          setAnswer((baseAnswerRef.current + ' ' + finalTrans + ' ' + interimTrans).trim());
        };
        
        rec.onend = () => {
          if (isRecordingRef.current) {
            try { rec.start(); } catch(e){}
          }
        };

        rec.start();
        window.currentRecognition = rec;
      }

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        setIsRecording(false);
        setIsTranscribing(true);
        stream.getTracks().forEach(track => track.stop());
        if (window.currentRecognition) {
          window.currentRecognition.stop();
        }

        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const formData = new FormData();
        formData.append('audio', audioBlob, 'audio.webm');

        let transcribedText = '';

        try {
          const res = await fetch(`${API}/api/audio/transcribe`, {
            method: 'POST',
            body: formData,
          });
          const data = await res.json();
          if (data.text) {
            transcribedText = data.text;
            setAnswer((baseAnswerRef.current + ' ' + data.text).trim());
          } else if (data.message) {
            alert(data.message);
          }
        } catch (error) {
          console.error("Transcription error:", error);
          alert("Failed to transcribe audio.");
        } finally {
          setIsTranscribing(false);
        }
        
        if (window.resolveTranscription) {
          window.resolveTranscription((baseAnswerRef.current + ' ' + transcribedText).trim());
          window.resolveTranscription = null;
        }
      };

      baseAnswerRef.current = answerRef.current;
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Microphone access denied:", err);
      alert("Microphone access is required. Please check your browser settings.");
    }
  };

  const exportNotes = async () => {
    // Dynamically import html2pdf
    const html2pdf = (await import('html2pdf.js')).default;
    
    const container = document.createElement('div');
    container.style.padding = '40px';
    container.style.fontFamily = 'Inter, sans-serif';
    container.style.color = '#333';
    container.style.lineHeight = '1.6';

    let html = `
      <div style="text-align: center; margin-bottom: 40px;">
        <h1 style="color: #0d1117; font-size: 28px; margin-bottom: 8px;">🎓 Premium Mock Interview Revision Notes</h1>
        <p style="color: #666; font-size: 14px;">Target Role: <strong>${config.roleFocus}</strong> | Level: <strong>${config.level}</strong> | Score: <strong>${Math.round(evaluations.reduce((a, e) => a + (e?.score || 0), 0) / (evaluations.length || 1))}%</strong></p>
      </div>
    `;
    
    // Feature: Aggregated Revision Checklist
    const allImprovements = evaluations.flatMap(e => e?.improvements || []);
    if (allImprovements.length > 0) {
      html += `
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 40px; border-left: 4px solid #0066ff;">
          <h2 style="color: #0066ff; font-size: 18px; margin-top: 0;">🎯 Key Concepts to Review</h2>
          <ul style="list-style-type: none; padding-left: 0; margin-bottom: 0;">
      `;
      const uniqueImprovements = [...new Set(allImprovements)];
      uniqueImprovements.forEach(imp => {
        html += `<li style="margin-bottom: 8px; display: flex; align-items: flex-start;"><span style="color: #0066ff; margin-right: 8px;">☑</span> <span>${imp}</span></li>`;
      });
      html += `</ul></div>`;
    }

    html += `<h2 style="color: #0d1117; font-size: 22px; border-bottom: 2px solid #eee; padding-bottom: 10px; margin-bottom: 20px;">📝 Question Breakdown</h2>`;
    
    evaluations.forEach((ev, i) => {
      html += `
        <div style="margin-bottom: 40px; page-break-inside: avoid;">
          <h3 style="color: #0d1117; font-size: 18px; margin-bottom: 12px;">Q${i + 1}: ${questions[i]?.question || ''}</h3>
          
          <div style="background: #f1f5f9; padding: 15px; border-radius: 8px; margin-bottom: 16px; border-left: 4px solid #94a3b8;">
            <strong>Your Answer:</strong><br/>
            <span style="color: #475569;">${answers[i] || 'No answer provided.'}</span>
          </div>
          
          <div style="display: flex; gap: 10px; margin-bottom: 16px; font-size: 13px;">
            <span style="background: #e2e8f0; padding: 4px 10px; border-radius: 4px;">Communication: <strong>${ev?.communicationScore || 0}/10</strong></span>
            <span style="background: #e2e8f0; padding: 4px 10px; border-radius: 4px;">Logic: <strong>${ev?.logicScore || 0}/10</strong></span>
            <span style="background: #e2e8f0; padding: 4px 10px; border-radius: 4px;">Conciseness: <strong>${ev?.toThePointScore || 0}/10</strong></span>
          </div>
          
          <p style="margin-bottom: 16px;"><strong>🤖 AI Feedback:</strong> ${ev?.feedback || ''}</p>
      `;
      
      if (ev?.strengths?.length) {
        html += `<p style="color: #16a34a; margin-bottom: 8px;"><strong>✅ Strengths:</strong></p><ul style="color: #16a34a; margin-top: 0; padding-left: 20px;">`;
        ev.strengths.forEach(s => html += `<li>${s}</li>`);
        html += `</ul>`;
      }
      if (ev?.improvements?.length) {
        html += `<p style="color: #dc2626; margin-bottom: 8px;"><strong>⚠️ Areas to Improve:</strong></p><ul style="color: #dc2626; margin-top: 0; padding-left: 20px;">`;
        ev.improvements.forEach(s => html += `<li>${s}</li>`);
        html += `</ul>`;
      }
      if (ev?.sampleAnswer) {
        html += `
          <div style="background: #eff6ff; padding: 15px; border-radius: 8px; margin-top: 16px; border: 1px solid #bfdbfe;">
            <strong style="color: #1d4ed8;">💡 Ideal Answer:</strong><br/>
            <div style="color: #1e3a8a; margin-top: 8px;">${ev.sampleAnswer.replace(/\n/g, '<br/>')}</div>
          </div>
        `;
      }
      html += `</div>`;
    });

    container.innerHTML = html;

    const opt = {
      margin:       [10, 10, 10, 10],
      filename:     `Interview_Revision_Notes_${new Date().toISOString().split('T')[0]}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().from(container).set(opt).save();
  };

  useEffect(() => {
    smartFetch(`/api/mock-interview/sessions`, { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => setSessions(d.sessions || []))
      .catch(console.error);
  }, []);

  const [loadingMessage, setLoadingMessage] = useState('Generating Questions...');

  const startSession = async () => {
    setLoading(true);
    
    const msgs = [
      'Analyzing target role...',
      'Calibrating difficulty parameters...',
      'Selecting situational challenges...',
      'Waking up the AI Interviewer...',
      'Reviewing technical concepts...',
      'Polishing behavioral questions...',
      'Preparing the virtual room...'
    ];
    let idx = 0;
    setLoadingMessage(msgs[idx]);
    const intv = setInterval(() => {
      idx = (idx + 1) % msgs.length;
      setLoadingMessage(msgs[idx]);
    }, 1500);

    try {
      const data = await smartFetch(`/api/mock-interview/start`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      setQuestions(data.questions || []);
      setTips(data.sessionTips || []);
      setCurrentQ(0); setAnswers([]); setEvaluations([]); setAnswer(''); setInterimAnswer('');
      setTimeLeft(180);
      setPhase('interview');
    } catch (e) { console.error(e); alert('Failed to start session'); }
    
    clearInterval(intv);
    setLoading(false);
  };

  const submitAnswer = () => submitAnswerRef();

  const overallScore = evaluations.length > 0 ? Math.round(evaluations.reduce((s, e) => s + (e.score || 0), 0) / evaluations.length) : 0;

  const resetSession = () => { setPhase('setup'); setQuestions([]); setAnswers([]); setEvaluations([]); setCurrentQ(0); setAnswer(''); };

  // ─── SETUP PHASE ───
  if (phase === 'setup') {
    return (
      <div className="stack" style={{ gap: 24 }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={24} color="var(--accent)" /> Premium Mock Interview
          </h2>
          <p className="muted" style={{ fontSize: '0.9rem' }}>Practice with handcrafted questions curated from FAANG engineers and real interview experiences.</p>
        </div>

        <div className="grid-2">
          <div className="panel-card stack" style={{ gap: 16 }}>
            <h3 style={{ fontWeight: 600 }}>Configure Session</h3>
            <div className="stack" style={{ gap: 12 }}>
              <label style={{ fontSize: '0.85rem', fontWeight: 500 }}>Target Role</label>
              <select className="input-field" value={config.roleFocus} onChange={(e) => setConfig({ ...config, roleFocus: e.target.value })}>
                {ROLES.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
              <label style={{ fontSize: '0.85rem', fontWeight: 500 }}>Experience Level</label>
              <select className="input-field" value={config.level} onChange={(e) => setConfig({ ...config, level: e.target.value })}>
                {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
              <label style={{ fontSize: '0.85rem', fontWeight: 500 }}>Interview Type</label>
              <select className="input-field" value={config.interviewType} onChange={(e) => setConfig({ ...config, interviewType: e.target.value })}>
                {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <button className={`btn btn-primary ${loading ? 'btn-loading' : ''}`} onClick={startSession} disabled={loading} style={{ width: '100%', padding: '12px 24px', fontSize: '1rem', transition: 'all 0.3s ease', display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center' }}>
              {loading ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', width: '100%' }}>
                  <div className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} />
                  <span>{loadingMessage}</span>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center' }}>
                  <Play size={18} /> Start Interview
                </div>
              )}
            </button>
          </div>

          <div className="panel-card stack" style={{ gap: 16 }}>
            <h3 style={{ fontWeight: 600 }}>Past Sessions</h3>
            {sessions.length > 0 ? (
              <div className="stack-sm">
                {sessions.slice(0, 6).map((s) => (
                  <div key={s.id} className="soft-panel row-between" style={{ padding: '10px 14px' }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{s.roleFocus}</div>
                      <div className="muted" style={{ fontSize: '0.8rem' }}>{s.level} • {s.interviewType}</div>
                    </div>
                    <div className="row-sm">
                      <Award size={14} style={{ color: s.overallScore >= 70 ? 'var(--accent)' : 'var(--danger)' }} />
                      <span style={{ fontWeight: 600, fontSize: '0.9rem', color: s.overallScore >= 70 ? 'var(--accent)' : 'var(--danger)' }}>{s.overallScore}%</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="muted" style={{ textAlign: 'center', padding: 24, fontSize: '0.9rem' }}>No sessions yet. Start your first mock interview!</p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ─── INTERVIEW PHASE ───
  if (phase === 'interview') {
    const q = questions[currentQ];
    return (
      <div className="stack" style={{ gap: 24 }}>
        <div className="row-between">
          <div className="row-sm">
            <Brain size={20} color="var(--accent)" />
            <span style={{ fontWeight: 600 }}>Question {currentQ + 1} of {questions.length}</span>
          </div>
          <div className="row-sm" style={{ fontWeight: 600, color: timeLeft < 30 ? 'var(--danger)' : 'var(--text)' }}>
            <Clock size={16} /> {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {questions.map((_, i) => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i < currentQ ? 'var(--accent)' : i === currentQ ? 'var(--highlight)' : 'var(--elevated)' }} />
          ))}
        </div>

        <div className="panel-card stack" style={{ gap: 20 }}>
          <div className="row-between">
            <span style={{ fontSize: '0.8rem', padding: '3px 10px', borderRadius: 100, background: 'color-mix(in srgb, var(--accent) 12%, transparent)', color: 'var(--accent)', fontWeight: 500 }}>{q?.category}</span>
            <span style={{ fontSize: '0.8rem', padding: '3px 10px', borderRadius: 100, background: 'var(--elevated)', fontWeight: 500 }}>{q?.difficulty}</span>
          </div>
          <h3 style={{ fontSize: '1.15rem', fontWeight: 600, lineHeight: 1.5 }}>{q?.question}</h3>
          {q?.hints && (
            <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
              {q.hints.map((h, i) => <span key={i} className="muted" style={{ fontSize: '0.8rem' }}>💡 {h}</span>)}
            </div>
          )}
        </div>

        <div className="panel-card stack" style={{ gap: 12 }}>
          <div className="row-between">
            <label style={{ fontWeight: 500, fontSize: '0.9rem' }}>Your Answer</label>
            <button onClick={toggleRecording} disabled={isTranscribing || showingFeedback} style={{ background: isRecording ? 'color-mix(in srgb, var(--danger) 15%, transparent)' : 'var(--elevated)', color: isRecording ? 'var(--danger)' : 'var(--text)', opacity: (isTranscribing || showingFeedback) ? 0.6 : 1, border: 'none', padding: '6px 12px', borderRadius: 100, display: 'flex', alignItems: 'center', gap: 6, cursor: (isTranscribing || showingFeedback) ? 'not-allowed' : 'pointer', fontSize: '0.85rem', fontWeight: 500 }}>
              {isRecording ? <MicOff size={14} /> : <Mic size={14} />}
              {isRecording ? 'Stop Recording' : 'Voice Type'}
            </button>
          </div>
          <div style={{ position: 'relative' }}>
              <textarea className="textarea" rows={6} placeholder="Type or speak your answer here. Be specific, use examples..." value={answer} onChange={(e) => setAnswer(e.target.value)} disabled={isTranscribing || showingFeedback} style={{ resize: 'vertical', width: '100%', opacity: (isTranscribing || showingFeedback) ? 0.7 : 1 }} />
              {(isRecording || isTranscribing) && (
                <div style={{ position: 'absolute', bottom: 12, left: 12, right: 12, padding: '8px 12px', background: 'color-mix(in srgb, var(--accent) 15%, transparent)', color: 'var(--accent)', borderRadius: 8, fontSize: '0.85rem', pointerEvents: 'none', display: 'flex', alignItems: 'center', gap: 8, animation: 'pulse-glow 2s infinite' }}>
                  <div className="spinner" style={{ width: 12, height: 12, borderWidth: 2, borderTopColor: 'var(--accent)' }} /> 
                  <span style={{ fontStyle: 'italic', flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {isTranscribing ? 'Transcribing it using Whisper Flow...' : 'Recording Audio...'}
                  </span>
                </div>
              )}
            </div>
          <div className="row-between">
            <span className="muted" style={{ fontSize: '0.8rem' }}>{answer.split(/\s+/).filter(Boolean).length} words</span>
            {!showingFeedback ? (
              <button className="btn btn-primary" onClick={submitAnswer} disabled={evaluating || (!answer.trim() && !isRecording)} style={{ padding: '10px 24px' }}>
                {evaluating ? 'Evaluating...' : <><Send size={16} /> Submit Answer</>}
              </button>
            ) : (
              <button className="btn btn-primary" onClick={nextQuestion} style={{ padding: '10px 24px' }}>
                {currentQ < questions.length - 1 ? 'Next Question' : 'Finish Interview'}
              </button>
            )}
          </div>
        </div>

        {showingFeedback && evaluations.length > 0 && (() => {
          const ev = evaluations[evaluations.length - 1];
          return (
            <div className="panel-card stack" style={{ gap: 20, borderTop: `4px solid ${(ev.score || 0) >= 70 ? 'var(--accent)' : 'var(--danger)'}`, background: 'var(--bg)', marginTop: 16 }}>
              <div className="row-between">
                <h3 style={{ fontWeight: 700, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: 8, color: 'var(--text-primary)' }}>
                  <Award size={20} color={(ev.score || 0) >= 70 ? 'var(--accent)' : 'var(--danger)'} />
                  Previous Answer Feedback
                </h3>
                <span style={{ fontWeight: 800, fontSize: '1.2rem', color: (ev.score || 0) >= 70 ? 'var(--accent)' : 'var(--danger)', background: 'var(--surface)', padding: '4px 16px', borderRadius: 100, border: '1px solid var(--border)' }}>{ev.score || 0}% Score</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, background: 'var(--surface)', padding: 20, borderRadius: 16, border: '1px solid var(--border)' }}>
                <div style={{ textAlign: 'center' }}>
                   <div style={{ fontSize: '1.6rem', fontWeight: 800, color: (ev.communicationScore || 0) >= 7 ? 'var(--accent)' : 'var(--danger)' }}>{ev.communicationScore || 0}/10</div>
                   <div className="muted" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginTop: 4 }}>Communication</div>
                </div>
                <div style={{ textAlign: 'center', borderLeft: '1px solid var(--border)', borderRight: '1px solid var(--border)' }}>
                   <div style={{ fontSize: '1.6rem', fontWeight: 800, color: (ev.logicScore || 0) >= 7 ? 'var(--accent)' : 'var(--danger)' }}>{ev.logicScore || 0}/10</div>
                   <div className="muted" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginTop: 4 }}>Logic & Strategy</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                   <div style={{ fontSize: '1.6rem', fontWeight: 800, color: (ev.toThePointScore || 0) >= 7 ? 'var(--accent)' : 'var(--danger)' }}>{ev.toThePointScore || 0}/10</div>
                   <div className="muted" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', marginTop: 4 }}>Conciseness</div>
                </div>
              </div>

              {(ev.improvements && ev.improvements.length > 0) && (
                <div style={{ background: 'color-mix(in srgb, var(--danger) 8%, transparent)', padding: 20, borderRadius: 16, borderLeft: '4px solid var(--danger)' }}>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 16, color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <AlertCircle size={18}/> Scope for Improvement & Errors
                  </h4>
                  <div className="stack" style={{ gap: 14 }}>
                    {ev.improvements.map((s, j) => (
                      <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                        <div style={{ marginTop: 2, color: 'var(--danger)' }}><RotateCcw size={16} /></div>
                        <div style={{ lineHeight: 1.5 }}>{s}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(ev.strengths && ev.strengths.length > 0) && (
                <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
                  {ev.strengths.map((s, j) => (
                    <span key={j} style={{ fontSize: '0.85rem', padding: '8px 14px', borderRadius: 100, background: 'color-mix(in srgb, #27C93F 15%, transparent)', color: '#27C93F', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, border: '1px solid color-mix(in srgb, #27C93F 30%, transparent)' }}>
                      <CheckCircle2 size={16}/> {s}
                    </span>
                  ))}
                </div>
              )}

              <div style={{ background: 'color-mix(in srgb, var(--accent) 5%, transparent)', padding: 20, borderRadius: 16, borderLeft: '4px solid var(--accent)' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: 12, color: 'var(--accent)' }}>Detailed AI Analysis</h4>
                <div style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.7, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <ReactMarkdown>{ev.feedback}</ReactMarkdown>
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
                <button className="btn btn-primary" onClick={nextQuestion} style={{ padding: '10px 24px' }}>
                  {currentQ < questions.length - 1 ? 'Next Question' : 'Finish Interview'}
                </button>
              </div>
            </div>
          );
        })()}
      </div>
    );
  }

  // ─── RESULTS PHASE ───
  return (
    <div className="stack" style={{ gap: 24 }}>
      <div style={{ textAlign: 'center', padding: 24 }}>
        <Award size={48} color="var(--accent)" style={{ marginBottom: 16 }} />
        <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: 8 }}>Interview Complete!</h2>
        <p className="muted">Here's your performance breakdown</p>
      </div>

      <div className="panel-card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, var(--surface), var(--elevated))', padding: 32 }}>
        <div style={{ fontSize: '3.5rem', fontWeight: 700, color: overallScore >= 70 ? 'var(--accent)' : overallScore >= 50 ? 'var(--highlight)' : 'var(--danger)' }}>{overallScore}%</div>
        <p style={{ fontSize: '1rem', marginTop: 8 }}>Overall Score</p>
      </div>

      <div className="stack" style={{ gap: 16 }}>
        {questions.map((q, i) => {
          const ev = evaluations[i];
          return (
            <div key={i} className="panel-card stack" style={{ gap: 16 }}>
              <div className="row-between">
                <span style={{ fontWeight: 600, fontSize: '1.05rem', color: 'var(--text-primary)' }}>Q{i + 1}: {q.question}</span>
                <span style={{ fontWeight: 800, fontSize: '1.2rem', color: (ev?.score || 0) >= 70 ? 'var(--accent)' : 'var(--danger)', background: 'var(--surface)', padding: '4px 12px', borderRadius: 100, border: '1px solid var(--border)' }}>{ev?.score || 0}%</span>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 12, background: 'var(--bg)', padding: 16, borderRadius: 12, border: '1px solid var(--border)' }}>
                <div style={{ textAlign: 'center' }}>
                   <div style={{ fontSize: '1.5rem', fontWeight: 800, color: (ev?.communicationScore || 0) >= 7 ? 'var(--accent)' : 'var(--highlight)' }}>{ev?.communicationScore || 0}/10</div>
                   <div className="muted" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>Communication</div>
                </div>
                <div style={{ textAlign: 'center', borderLeft: '1px solid var(--border)', borderRight: '1px solid var(--border)' }}>
                   <div style={{ fontSize: '1.5rem', fontWeight: 800, color: (ev?.logicScore || 0) >= 7 ? 'var(--accent)' : 'var(--highlight)' }}>{ev?.logicScore || 0}/10</div>
                   <div className="muted" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>Logic & Problem Solving</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                   <div style={{ fontSize: '1.5rem', fontWeight: 800, color: (ev?.toThePointScore || 0) >= 7 ? 'var(--accent)' : 'var(--highlight)' }}>{ev?.toThePointScore || 0}/10</div>
                   <div className="muted" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}>Conciseness</div>
                </div>
              </div>

              <div style={{ background: 'color-mix(in srgb, var(--accent) 5%, transparent)', padding: 16, borderRadius: 12, borderLeft: '3px solid var(--accent)' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 8, color: 'var(--accent)' }}>Feedback</h4>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <ReactMarkdown>{ev?.feedback || ''}</ReactMarkdown>
                </div>
              </div>

              <div className="row" style={{ gap: 12, flexWrap: 'wrap' }}>
                {(ev?.strengths || []).map((s, j) => <span key={j} style={{ fontSize: '0.8rem', padding: '4px 10px', borderRadius: 100, background: 'color-mix(in srgb, #27C93F 15%, transparent)', color: '#27C93F', fontWeight: 500 }}>✓ {s}</span>)}
                {(ev?.improvements || []).map((s, j) => <span key={j} style={{ fontSize: '0.8rem', padding: '4px 10px', borderRadius: 100, background: 'color-mix(in srgb, var(--highlight) 15%, transparent)', color: 'var(--highlight)', fontWeight: 500 }}>🎯 Scope for Improvement: {s}</span>)}
              </div>

              {ev?.sampleAnswer && (
                <div style={{ background: 'var(--surface)', padding: 16, borderRadius: 12, border: '1px solid var(--border)', marginTop: 12 }}>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)' }}>Ideal Correct Answer</h4>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <ReactMarkdown>{ev.sampleAnswer}</ReactMarkdown>
                  </div>
                </div>
              )}
              
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
                <button className="btn btn-primary" onClick={nextQuestion} style={{ padding: '10px 24px' }}>
                  {currentQ < questions.length - 1 ? 'Next Question' : 'Finish Interview'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="row" style={{ gap: 16 }}>
        <button className="btn" onClick={exportNotes} style={{ flex: 1, justifyContent: 'center', padding: '14px 24px', fontSize: '1rem', background: 'rgba(255, 255, 255, 0.08)', border: '1px solid rgba(255, 255, 255, 0.2)', color: '#fff', fontWeight: 600, transition: 'all 0.2s ease', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} onMouseOver={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.12)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'}>
          <Download size={18} /> Export Revision Notes
        </button>
        <button className="btn btn-primary" onClick={resetSession} style={{ flex: 1, justifyContent: 'center', padding: '14px 24px', fontSize: '1rem' }}>
          <RotateCcw size={18} /> Start New Session
        </button>
      </div>
    </div>
  );
}


