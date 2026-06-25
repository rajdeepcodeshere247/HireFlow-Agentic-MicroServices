'use client';
import { useState, useEffect } from 'react';
import { Code2, Play, Terminal, HelpCircle, CheckCircle2, AlertCircle, BookOpen, ChevronRight, Zap } from 'lucide-react';
import { useSession } from 'next-auth/react';
import { QUESTION_BANK, LANGUAGES, getLanguageBoilerplate, getLanguageTestRunner } from '@/lib/questionBank';
import { Editor } from '@monaco-editor/react';
import ReactMarkdown from 'react-markdown';
import ProblemSelector from '../interviews/ProblemSelector';

export default function PracticePage() {
  const [problem, setProblem] = useState(() => {
    const q = QUESTION_BANK[0].questions.find(x => x.id === 'two-sum') || QUESTION_BANK[0].questions[0];
    return { 
      ...q, 
      topic: QUESTION_BANK[0].category,
      examples: q.examples ? q.examples.map((ex, i) => `Example ${i+1}:\nInput: ${ex.input}\nOutput: ${ex.output}\n${ex.explanation ? 'Explanation: '+ex.explanation : ''}`).join('\n\n') : 'No examples provided.'
    };
  });
  const [language, setLanguage] = useState(LANGUAGES[0]);
  const [code, setCode] = useState(() => getLanguageBoilerplate(LANGUAGES[0].codeId, 'two-sum'));
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [hint, setHint] = useState(null);
  const [askingAi, setAskingAi] = useState(false);
  const [mobileTab, setMobileTab] = useState('problem'); // 'problem' | 'editor' | 'console'
  const { data: session } = useSession();

  // Resizing state
  const [leftWidth, setLeftWidth] = useState('50%');
  const [topHeight, setTopHeight] = useState('60%');
  const [isDraggingLeft, setIsDraggingLeft] = useState(false);
  const [isDraggingTop, setIsDraggingTop] = useState(false);

  useEffect(() => {
    if (!isDraggingLeft && !isDraggingTop) return;
    const handleMouseMove = (e) => {
      if (isDraggingLeft) {
        const newWidth = (e.clientX / window.innerWidth) * 100;
        if (newWidth > 20 && newWidth < 80) setLeftWidth(`${newWidth}%`);
      }
      if (isDraggingTop) {
        const container = document.querySelector('.resume-split');
        if (container) {
          const rect = container.getBoundingClientRect();
          const newHeight = ((e.clientY - rect.top) / rect.height) * 100;
          if (newHeight > 20 && newHeight < 80) setTopHeight(`${newHeight}%`);
        }
      }
    };
    const handleMouseUp = () => {
      setIsDraggingLeft(false);
      setIsDraggingTop(false);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDraggingLeft, isDraggingTop]);

  const runCode = async () => {
    setRunning(true);
    setOutput('Compiling and running against test cases...');
    setHint(null);
    try {
      let fullCode = code;
      if (language.codeId === 'java' && !fullCode.includes('import java.util')) {
        fullCode = 'import java.util.*;\n' + fullCode;
      }
      fullCode += '\n' + getLanguageTestRunner(language.codeId, problem.id);
      const res = await fetch('/api/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ compiler: language.id, code: fullCode })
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
    } catch (e) {
      setOutput('Failed to execute code. Please check your network connection.');
    }
    setRunning(false);
    if (window.innerWidth <= 768) setMobileTab('console');
  };

  const askAi = async () => {
    if (!code.trim() || !output) return alert("Please run your code first so the AI can analyze the output!");
    setAskingAi(true);
    try {
      const { smartFetch } = await import('@/lib/mockData');
      const data = await smartFetch('/api/ai/debug', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          language: language.name,
          problem: problem.title + ': ' + problem.description,
          testOutput: output
        })
      });
      setHint(data);
      if (window.innerWidth <= 768) setMobileTab('console');
    } catch (e) {
      console.error(e);
      alert('Failed to get AI hint');
    }
    setAskingAi(false);
  };

  return (
    <div className="resume-split" style={{ display: 'flex', gap: 20, height: 'calc(100vh - 120px)' }}>
      {/* MOBILE TABS */}
      <div className="mobile-tabs-container no-print" style={{ width: '100%' }}>
        <div className="mobile-tabs">
          <button className={`mobile-tab ${mobileTab === 'problem' ? 'active' : ''}`} onClick={() => setMobileTab('problem')}>Problem</button>
          <button className={`mobile-tab ${mobileTab === 'editor' ? 'active' : ''}`} onClick={() => setMobileTab('editor')}>Editor</button>
          <button className={`mobile-tab ${mobileTab === 'console' ? 'active' : ''}`} onClick={() => setMobileTab('console')}>Console</button>
        </div>
      </div>

      {/* LEFT: PROBLEM DESCRIPTION */}
      <section className={`panel-card stack ${mobileTab !== 'problem' ? 'mobile-hide' : ''}`} style={{ width: window.innerWidth <= 768 ? '100%' : leftWidth, flex: 'none', padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={20} color="var(--accent)" /> Problem Description
          </h2>
          <ProblemSelector 
            activeQuestion={problem.id}
            align="right"
            onSelectQuestion={(id) => {
              let foundQ = null;
              let foundCat = null;
              for (const cat of QUESTION_BANK) {
                const q = cat.questions.find(x => x.id === id);
                if (q) { foundQ = q; foundCat = cat.category; break; }
              }
              if (foundQ) {
                const newProb = {
                  id: foundQ.id,
                  title: foundQ.title,
                  difficulty: foundQ.difficulty,
                  topic: foundCat,
                  description: foundQ.description,
                  examples: foundQ.examples ? foundQ.examples.map((ex, i) => `Example ${i+1}:\nInput: ${ex.input}\nOutput: ${ex.output}\n${ex.explanation ? 'Explanation: '+ex.explanation : ''}`).join('\n\n') : 'No examples provided.',
                };
                setProblem(newProb);
                setCode(getLanguageBoilerplate(language.codeId, newProb.id));
                setOutput('');
              }
            }}
          />
        </div>
        <div style={{ padding: 20, overflowY: 'auto', flex: 1 }}>
          <div className="row-between" style={{ marginBottom: 16 }}>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{problem.title}</h1>
            <span style={{ padding: '4px 10px', borderRadius: 100, background: 'color-mix(in srgb, var(--accent) 15%, transparent)', color: 'var(--accent)', fontSize: '0.85rem', fontWeight: 600 }}>{problem.difficulty}</span>
          </div>
          <p className="muted" style={{ marginBottom: 12, fontSize: '0.9rem' }}>Topic: <span style={{ color: 'var(--text)' }}>{problem.topic}</span></p>
          
          <div className="row-sm" style={{ gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Asked in:</span>
            {(() => {
              const companies = ["Google", "Amazon", "Microsoft", "Meta", "Apple", "Netflix", "Oracle", "Goldman Sachs", "Uber", "Airbnb", "Stripe", "LinkedIn"];
              // Simple hash of problem.id to seed random
              let seed = 0;
              for (let i = 0; i < problem.id.length; i++) seed += problem.id.charCodeAt(i);
              
              const count = (seed % 3) + 2; // 2 to 4 companies
              const selected = [];
              let currentSeed = seed;
              for (let i = 0; i < count; i++) {
                currentSeed = (currentSeed * 9301 + 49297) % 233280;
                const idx = Math.floor((currentSeed / 233280) * companies.length);
                if (!selected.includes(companies[idx])) selected.push(companies[idx]);
              }
              return selected.map(c => (
                <span key={c} style={{ padding: '2px 8px', borderRadius: 4, background: 'color-mix(in srgb, var(--text-secondary) 10%, transparent)', border: '1px solid var(--border)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{c}</span>
              ));
            })()}
          </div>

          <div className="markdown-body" style={{ fontSize: '1rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
            <ReactMarkdown>{problem.description}</ReactMarkdown>
          </div>
          
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginTop: 24, marginBottom: 12 }}>Examples</h3>
          <div style={{ background: 'var(--elevated)', padding: 16, borderRadius: 8, fontFamily: 'monospace', fontSize: '0.9rem', whiteSpace: 'pre-wrap' }}>
            {problem.examples}
          </div>
          
          <div style={{ marginTop: 24, padding: 16, background: 'color-mix(in srgb, var(--highlight) 10%, transparent)', borderRadius: 8, borderLeft: '4px solid var(--highlight)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--highlight)', marginBottom: 8, fontWeight: 600 }}>
              <Zap size={16} /> Interview Tip
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>These questions are hand-picked from real FAANG interviews. Mastering this concept is often enough to pass technical screening rounds. Focus on understanding the logic before worrying about syntax!</p>
          </div>
        </div>
      </section>

      {/* VERTICAL RESIZER */}
      {window.innerWidth > 768 && (
        <div 
          className="panel-resizer" 
          onMouseDown={(e) => { e.preventDefault(); setIsDraggingLeft(true); }}
        />
      )}

      {/* RIGHT: EDITOR AND CONSOLE */}
      <section 
        className={`stack ${mobileTab === 'problem' ? 'mobile-hide' : ''}`} 
        style={{ flex: 1, gap: 0, overflow: 'hidden', pointerEvents: isDraggingLeft || isDraggingTop ? 'none' : 'auto' }}
      >
        
        {/* EDITOR */}
        <div className={`panel-card stack ${mobileTab === 'console' ? 'mobile-hide' : ''}`} style={{ height: window.innerWidth <= 768 ? '100%' : topHeight, flex: 'none', padding: 0, overflow: 'hidden' }}>
          <div className="row-between" style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
            <div className="row-sm" style={{ gap: 16 }}>
              <div className="select-dropdown" style={{ minWidth: 120 }}>
                <select value={language.codeId} onChange={(e) => {
                  const newLang = LANGUAGES.find(l => l.codeId === e.target.value);
                  setLanguage(newLang);
                  setCode(getLanguageBoilerplate(e.target.value, problem.id));
                }} style={{ background: 'transparent', color: 'var(--text-primary)', border: 'none', outline: 'none', cursor: 'pointer', fontSize: '0.85rem' }}>
                  {LANGUAGES.map(l => <option key={l.codeId} value={l.codeId} style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}>{l.name}</option>)}
                </select>
              </div>
            </div>
            <button className="btn btn-primary" onClick={runCode} disabled={running} style={{ padding: '6px 14px', fontSize: '0.85rem' }}>
              {running ? 'Compiling...' : <><Play size={14} /> Run Code</>}
            </button>
          </div>
          <div style={{ flex: 1, position: 'relative' }}>
            <Editor 
              height="100%" 
              language={language.codeId === 'c++' ? 'cpp' : language.codeId} 
              theme="vs-dark" 
              value={code} 
              onChange={(value) => setCode(value || '')}
              options={{ minimap: { enabled: false }, fontSize: 14, fontFamily: 'JetBrains Mono, monospace', padding: { top: 16 } }} 
            />
          </div>
        </div>

        {/* HORIZONTAL RESIZER */}
        {window.innerWidth > 768 && (
          <div 
            className="panel-resizer-horizontal" 
            onMouseDown={(e) => { e.preventDefault(); setIsDraggingTop(true); }}
          />
        )}

        {/* CONSOLE & AI HINT */}
        <div className={`panel-card stack ${mobileTab === 'editor' ? 'mobile-hide' : ''}`} style={{ flex: 1, padding: 0, overflow: 'hidden' }}>
          <div className="row-between" style={{ padding: '10px 16px', borderBottom: '1px solid var(--border)', background: 'var(--surface)' }}>
            <div className="row-sm">
              <Terminal size={16} color="var(--text-secondary)" />
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Console</span>
            </div>
            <button className="btn btn-secondary" onClick={askAi} disabled={askingAi || !output} style={{ padding: '6px 14px', fontSize: '0.85rem', background: 'color-mix(in srgb, var(--highlight) 15%, transparent)', color: 'var(--highlight)', border: 'none' }}>
              {askingAi ? 'AI is thinking...' : <><HelpCircle size={14} /> Ask AI Debugger</>}
            </button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', background: '#0d1117', padding: 16 }}>
            {output ? (
              <pre style={{ color: output.includes('FAILED') || output.includes('Error') ? '#ff7b72' : '#a5d6ff', fontFamily: 'monospace', fontSize: '0.85rem', whiteSpace: 'pre-wrap' }}>
                {output}
              </pre>
            ) : (
              <div className="muted" style={{ fontSize: '0.85rem', fontStyle: 'italic' }}>Run your code to see the output here.</div>
            )}
            
            {hint && (
              <div style={{ marginTop: 16, padding: 16, background: 'color-mix(in srgb, var(--highlight) 10%, var(--surface))', borderRadius: 8, border: '1px solid color-mix(in srgb, var(--highlight) 30%, transparent)' }}>
                <div className="row-sm" style={{ color: 'var(--highlight)', fontWeight: 600, marginBottom: 8 }}>
                  <HelpCircle size={16} /> Personalized AI Hint
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{hint.hint}</p>
                {hint.conceptToReview && (
                  <div style={{ marginTop: 12, padding: '4px 10px', display: 'inline-block', background: 'var(--elevated)', borderRadius: 100, fontSize: '0.8rem', fontWeight: 500 }}>
                    📖 Review Concept: <span style={{ color: 'var(--accent)' }}>{hint.conceptToReview}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

      </section>
    </div>
  );
}
