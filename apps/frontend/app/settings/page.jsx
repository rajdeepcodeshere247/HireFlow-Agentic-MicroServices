'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { Save } from 'lucide-react';

export default function SettingsPage() {
  const { data: session, update } = useSession();
  const [name, setName] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || '');
      setTargetRole(session.user.targetRole || '');
    }
  }, [session]);

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, targetRole }),
      });
      if (res.ok) {
        await update({ name, targetRole }); // Force JWT update
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        alert('Failed to update profile settings');
      }
    } catch (e) {
      console.error(e);
      alert('An error occurred. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '32px', maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '8px' }}>Profile Settings</h1>
      <p className="muted" style={{ marginBottom: '32px' }}>Update your account details and personalization settings.</p>
      
      <div className="panel-card" style={{ padding: '32px' }}>
        <form onSubmit={handleSave} className="stack" style={{ gap: '24px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-secondary)' }}>Full Name</label>
            <input 
              type="text" 
              className="input-field" 
              style={{ width: '100%', padding: '12px 16px', fontSize: '1rem' }}
              placeholder="e.g. Alex Rivera"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px', color: 'var(--text-secondary)' }}>
              {session?.user?.role === 'CANDIDATE' ? 'Target Role / Title' : 'Company or Title'}
            </label>
            <input 
              type="text" 
              className="input-field" 
              style={{ width: '100%', padding: '12px 16px', fontSize: '1rem' }}
              placeholder={session?.user?.role === 'CANDIDATE' ? "e.g. Senior Frontend Developer" : "e.g. Hiring Manager at TechCorp"}
              value={targetRole}
              onChange={e => setTargetRole(e.target.value)}
              required
            />
          </div>
          
          <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--success)', opacity: success ? 1 : 0, transition: 'opacity 0.3s', fontSize: '0.9rem', fontWeight: 500 }}>
              Settings saved successfully!
            </span>
            <button 
              type="submit"
              className="btn btn-primary" 
              disabled={loading || !name || !targetRole}
              style={{ padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '8px' }}
            >
              <Save size={18} />
              {loading ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
