'use client';
import { smartFetch } from '@/lib/mockData';
import { useState } from 'react';

const API = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

export default function AIStudioPage() {
  const [query, setQuery] = useState('How should we evaluate a senior frontend engineer resume?');
  const [resumeText, setResumeText] = useState('Senior frontend engineer with React, TypeScript, Next.js, testing, and performance optimization experience.');
  const [skills, setSkills] = useState('React,TypeScript,Next.js,Testing');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function runStudio() {
    setLoading(true);
    try {
      const [pipelineRes, ragRes, jobsRes] = await Promise.all([
        smartFetch(`/api/ai/pipeline/plan`, { cache: 'no-store' }).then((res) => res.json()),
        smartFetch(`/api/rag/retrieve`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query, top_k: 4, semantic_weight: 0.7 }),
        }).then((res) => res.json()),
        smartFetch(`/api/jobs/recommendations`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            resumeText,
            resumeSkills: skills.split(',').map((item) => item.trim()).filter(Boolean),
          }),
        }).then((res) => res.json()),
      ]);

      setResult({ pipelineRes, ragRes, jobsRes });
    } catch (_error) {
      setResult({ error: 'Unable to fetch AI insights right now.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="stack">
      <div className="grid-2">
        <section className="panel-card stack">
          <div className="stack-sm">
            <h2 style={{ fontSize: '1.3rem' }}>AI intelligence workspace</h2>
            <p className="muted">Run retrieval, orchestration planning, and job-fit scoring against the live microservice stack.</p>
          </div>

          <div className="stack-sm">
            <label className="muted">RAG query</label>
            <textarea className="textarea" rows={4} value={query} onChange={(event) => setQuery(event.target.value)} />
          </div>

          <div className="stack-sm">
            <label className="muted">Resume text</label>
            <textarea className="textarea" rows={6} value={resumeText} onChange={(event) => setResumeText(event.target.value)} />
          </div>

          <div className="stack-sm">
            <label className="muted">Skills</label>
            <input className="input-field" value={skills} onChange={(event) => setSkills(event.target.value)} />
          </div>

          <button className="btn btn-primary" onClick={runStudio} disabled={loading}>
            {loading ? 'Running intelligence...' : 'Run AI workflow'}
          </button>
        </section>

        <section className="panel-card stack">
          <div className="stack-sm">
            <h2 style={{ fontSize: '1.3rem' }}>Outputs</h2>
            <p className="muted">This view is meant for demos, QA, and buyer walkthroughs of the platform AI layer.</p>
          </div>

          {!result && <p className="muted">Run the workflow to see orchestration, retrieval context, and recommendations.</p>}
          {result?.error && <p style={{ color: 'var(--danger)' }}>{result.error}</p>}

          {result && !result.error && (
            <div className="stack">
              <div className="soft-panel stack-sm">
                <strong>Pipeline plan</strong>
                <p className="muted" style={{ whiteSpace: 'pre-wrap' }}>{(result.pipelineRes.workflow || []).join('\n')}</p>
              </div>

              <div className="soft-panel stack-sm">
                <strong>Prompt context</strong>
                <p className="muted" style={{ whiteSpace: 'pre-wrap' }}>{result.ragRes.prompt_context}</p>
              </div>

              <div className="soft-panel stack-sm">
                <strong>Top recommendations</strong>
                {(result.jobsRes.recommendations || []).slice(0, 3).map((item) => (
                  <div key={item.jobId} className="row-between" style={{ borderTop: '1px solid var(--border)', paddingTop: 10 }}>
                    <div>
                      <div>{item.jobTitle}</div>
                      <div className="muted" style={{ fontSize: '0.85rem' }}>{item.reason}</div>
                    </div>
                    <div style={{ fontWeight: 700 }}>{item.matchScore}%</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}


