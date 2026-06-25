'use client';
import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Search, Check, List } from 'lucide-react';
import { QUESTION_BANK } from '@/lib/questionBank';

export default function ProblemSelector({ activeQuestion, onSelectQuestion, align = 'left' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  let activeQData = null;
  for (const cat of QUESTION_BANK) {
    const q = cat.questions.find(x => x.id === activeQuestion);
    if (q) { activeQData = q; break; }
  }

  const filteredBank = QUESTION_BANK.map(cat => ({
    ...cat,
    questions: cat.questions.filter(q => q.title.toLowerCase().includes(search.toLowerCase()))
  })).filter(cat => cat.questions.length > 0);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          background: isOpen ? 'var(--elevated)' : 'var(--surface)', 
          border: '1px solid var(--border)',
          padding: '6px 12px', borderRadius: '6px', color: 'var(--text-primary)',
          fontSize: '0.85rem', cursor: 'pointer', height: '32px',
          transition: 'all 0.2s',
        }}
      >
        <List size={14} color={isOpen ? 'var(--accent)' : 'var(--text-secondary)'} />
        <span style={{ maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontWeight: activeQData ? 600 : 400 }}>
          {activeQData ? activeQData.title : 'Problem List'}
        </span>
        <ChevronDown size={14} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute', top: '100%', [align]: 0, marginTop: '8px',
          width: 'max-content', minWidth: '300px', maxWidth: 'calc(100vw - 32px)', maxHeight: '400px', background: 'var(--surface)',
          border: '1px solid var(--border)', borderRadius: '10px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.5)', zIndex: 99999, backdropFilter: 'blur(20px)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden'
        }}>
          {/* Search bar */}
          <div style={{ padding: '10px', borderBottom: '1px solid var(--border)', position: 'relative', background: 'var(--elevated)' }}>
            <Search size={14} style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input 
              autoFocus
              type="text" 
              placeholder="Search problems..." 
              value={search}
              onChange={e => setSearch(e.target.value)}
              style={{ width: '100%', padding: '8px 12px 8px 32px', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--text-primary)', fontSize: '0.85rem', outline: 'none' }}
            />
          </div>

          {/* List */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {filteredBank.length === 0 ? (
              <div style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>No matching problems.</div>
            ) : (
              filteredBank.map((cat, i) => (
                <div key={i}>
                  <div style={{ padding: '8px 16px', background: 'var(--surface)', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {cat.category}
                  </div>
                  {cat.questions.map(q => (
                    <button
                      key={q.id}
                      onClick={() => { onSelectQuestion(q.id); setIsOpen(false); setSearch(''); }}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        width: '100%', padding: '10px 16px', background: activeQuestion === q.id ? 'color-mix(in srgb, var(--accent) 15%, transparent)' : 'transparent',
                        border: 'none', cursor: 'pointer', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.02)',
                        transition: 'background 0.1s'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.background = activeQuestion === q.id ? 'color-mix(in srgb, var(--accent) 15%, transparent)' : 'var(--elevated)'}
                      onMouseOut={(e) => e.currentTarget.style.background = activeQuestion === q.id ? 'color-mix(in srgb, var(--accent) 15%, transparent)' : 'transparent'}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
                        {activeQuestion === q.id ? <Check size={14} color="var(--accent)" /> : <div style={{width: 14}}/>}
                        <span style={{ fontSize: '0.9rem', color: activeQuestion === q.id ? 'var(--accent)' : 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', fontWeight: activeQuestion === q.id ? 600 : 400 }}>
                          {q.title}
                        </span>
                      </div>
                      <span style={{ 
                        fontSize: '0.7rem', padding: '3px 8px', borderRadius: '100px', fontWeight: 600,
                        color: q.difficulty === 'Easy' ? '#10b981' : q.difficulty === 'Medium' ? '#f59e0b' : '#ef4444',
                        background: q.difficulty === 'Easy' ? 'rgba(16, 185, 129, 0.15)' : q.difficulty === 'Medium' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(239, 68, 68, 0.15)',
                      }}>{q.difficulty}</span>
                    </button>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
