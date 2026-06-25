'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useTheme } from './theme-provider';
import { 
  LayoutDashboard, 
  Video, 
  Users, 
  FileText, 
  BrainCircuit, 
  Briefcase,
  Sparkles,
  Search,
  Bell,
  Sun,
  Moon,
  Command,
  Hexagon,
  LogOut,
  Menu,
  X,
  Code2,
  ChevronDown,
  Settings
} from 'lucide-react';
import clsx from 'clsx';

const recruiterTools = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/candidates', label: 'Candidates', icon: Users }
];
const candidateTools = [
  { href: '/interviews', label: 'Interview Room', icon: Video },
  { href: '/resume-builder', label: 'Resume Builder', icon: FileText },
  { href: '/mock-interview', label: 'Mock Practice', icon: BrainCircuit },
  { href: '/practice', label: 'DSA Hub', icon: Code2 },
  { href: '/jobs', label: 'Job Suggestions', icon: Briefcase }
];

export function AppShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme, mode, toggleMode } = useTheme();
  const { data: session, status } = useSession();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifications, setNotifications] = useState([]);
  const unreadCount = notifications.filter(n => !n.isRead).length;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  
  useEffect(() => {
    if (status === 'unauthenticated' && pathname !== '/login' && pathname !== '/signup') {
      router.push('/login');
    }
  }, [status, pathname, router]);

  const userRole = session?.user?.role || 'CANDIDATE';
  const handleLogout = () => signOut({ callbackUrl: '/login' });

  useEffect(() => {
    if (status !== 'authenticated') return;
    const fetchNotifs = () => {
      import('@/lib/mockData').then(({ smartFetch }) => {
        smartFetch('/api/notifications')
          .then(r => r.json())
          .then(d => { if (d.notifications) setNotifications(d.notifications); })
          .catch(console.error);
      });
    };
    fetchNotifs();
    const int = setInterval(fetchNotifs, 15000);
    return () => clearInterval(int);
  }, [status]);

  const handleMarkRead = async () => {
    if (unreadCount === 0) return;
    try {
      const { smartFetch } = await import('@/lib/mockData');
      await smartFetch('/api/notifications/read', { method: 'POST' });
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch(e) { console.error(e); }
  };

  const pageTitle = [...recruiterTools, ...candidateTools].find((item) => pathname?.startsWith(item.href))?.label || 'HireFlow Workspace';

  // Do not render the shell if unauthenticated on a protected route
  if (status === 'unauthenticated' && pathname !== '/login' && pathname !== '/signup' && pathname !== '/onboarding') {
    return null;
  }

  // If we are on login/signup/onboarding, don't wrap in the full shell
  if (pathname === '/login' || pathname === '/signup' || pathname === '/onboarding') {
    return <>{children}</>;
  }

  return (
    <div className="app-root">
      <div className="app-layout">
        
        {/* Mobile Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="sidebar-overlay" 
            onClick={() => setIsMobileMenuOpen(false)}
          />
        )}

        <aside className="sidebar soft-panel" style={{ overflowX: 'hidden' }}>
          <div className="sidebar-brand">
            <div className="brand-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img src="/logo.png" alt="HireFlow Logo" style={{ height: 40, width: 'auto', objectFit: 'contain', marginLeft: '-4px' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="brand-text">HireFlow</span>
              <span className="muted" style={{ fontSize: '0.75rem', fontWeight: 500 }}>Workspace</span>
            </div>
          </div>
          
          <div style={{ flex: 1, overflowY: 'auto', overflowX: 'hidden', paddingRight: 4 }}>
            {userRole === 'RECRUITER' && <SidebarGroup title="Recruiter tools" items={recruiterTools} pathname={pathname} />}
            <SidebarGroup title="Candidate tools" items={candidateTools} pathname={pathname} />
          </div>
          
          <div style={{ padding: '16px 12px 0 12px', marginTop: 'auto' }}>
            <div style={{ 
              background: 'linear-gradient(145deg, var(--elevated), color-mix(in srgb, var(--surface) 50%, transparent))', 
              padding: '16px', 
              borderRadius: '16px', 
              border: '1px solid color-mix(in srgb, var(--border) 50%, transparent)', 
              textAlign: 'center',
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{ position: 'absolute', top: -20, right: -20, width: 60, height: 60, background: 'var(--accent)', filter: 'blur(30px)', opacity: 0.15, borderRadius: '50%' }} />
              <p style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '4px', fontWeight: 800 }}>Developed By</p>
              <p style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', textShadow: '0 2px 10px rgba(255,255,255,0.1)' }}>Rajdeep</p>
            </div>
          </div>

          <div className="sidebar-footer">
            <div className="user-profile">
              <div className="avatar">
                {session?.user?.image ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={session.user.image} alt="Avatar" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
                ) : (
                  userRole === 'RECRUITER' ? 'R' : 'C'
                )}
              </div>
              <div className="user-info">
                <span className="user-name">{session?.user?.name || `Demo ${userRole === 'RECRUITER' ? 'Recruiter' : 'Candidate'}`}</span>
                <span className="user-role">{userRole}</span>
              </div>
              <div style={{ marginLeft: 'auto', display: 'flex', gap: '4px' }}>
                <Link href="/settings" style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.5rem', display: 'grid', placeItems: 'center' }} title="Settings">
                  <Settings size={18} />
                </Link>
                <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.5rem' }} title="Logout">
                  <LogOut size={18} />
                </button>
              </div>
            </div>
          </div>  
        </aside>

        <div className="shell-main">
          <header className="soft-panel header" style={{ position: 'sticky', top: 0, zIndex: 9999, background: 'var(--bg)', backdropFilter: 'none', WebkitBackdropFilter: 'none', transform: 'translateZ(0)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button 
                className="mobile-menu-btn"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <h1 className="header-title">{pageTitle}</h1>
            </div>
            
            <div className="search-wrap">
              <Search className="search-icon" size={18} />
              <input className="search-input" placeholder="Search..." />
            </div>
            
            <div className="header-actions">
              <button 
                onClick={() => setCmdOpen(true)}
                title="Press Cmd+K or Ctrl+K to open"
                className="btn btn-secondary hover-lift" 
                style={{ padding: '6px 12px', fontSize: '0.8rem', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '6px', background: 'var(--elevated)', border: '1px solid var(--border)' }}
              >
                <Command size={14} /> K
              </button>
              
              <div style={{ position: 'relative' }}>
                <button 
                  onClick={() => setThemeDropdownOpen(!themeDropdownOpen)} 
                  className="btn btn-secondary" 
                  style={{ padding: '8px 12px', borderRadius: '100px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: 600, background: 'var(--elevated)' }}
                >
                  {theme === 'graphite' ? 'Graphite & Steel' : theme === 'ocean' ? 'Ocean Slate' : 'Neutral Mono'}
                  <ChevronDown size={14} style={{ transform: themeDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>
                {themeDropdownOpen && (
                  <div className="animate-slide-up" style={{ position: 'absolute', top: '100%', right: 0, marginTop: 8, padding: 8, borderRadius: 12, minWidth: 160, zIndex: 10000, border: '1px solid var(--border)', boxShadow: '0 10px 40px rgba(0,0,0,0.8)', background: 'var(--bg)' }}>
                    {['graphite', 'ocean', 'mono'].map(t => (
                      <button 
                        key={t}
                        onClick={() => { setTheme(t); setThemeDropdownOpen(false); }}
                        style={{ width: '100%', textAlign: 'left', padding: '8px 12px', background: theme === t ? 'var(--elevated)' : 'transparent', border: 'none', borderRadius: 6, color: 'var(--text-primary)', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500 }}
                        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--elevated)'}
                        onMouseLeave={(e) => e.currentTarget.style.background = theme === t ? 'var(--elevated)' : 'transparent'}
                      >
                        {t === 'graphite' ? 'Graphite & Steel' : t === 'ocean' ? 'Ocean Slate' : 'Neutral Mono'}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              
              <button onClick={toggleMode} className="btn-icon bordered">
                {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              
              <div style={{ position: 'relative' }}>
                <button 
                  className="btn-icon bordered" 
                  onClick={() => {
                    setNotificationsOpen(!notificationsOpen);
                    if (!notificationsOpen) handleMarkRead();
                  }}
                  style={{ position: 'relative' }}
                >
                  <Bell size={18} />
                  {unreadCount > 0 && (
                    <span style={{ position: 'absolute', top: -2, right: -2, background: 'red', color: 'white', fontSize: '0.6rem', padding: '2px 6px', borderRadius: '10px', fontWeight: 'bold' }}>
                      {unreadCount}
                    </span>
                  )}
                </button>
                
                {notificationsOpen && (
                  <div className="soft-panel" style={{ 
                    position: 'absolute', top: '120%', right: 0, width: '320px', zIndex: 100,
                    maxHeight: '400px', overflowY: 'auto', padding: '16px', border: '1px solid var(--border)',
                    boxShadow: '0 12px 32px rgba(0,0,0,0.2)' 
                  }}>
                    <h3 style={{ margin: '0 0 12px 0', fontSize: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                      Notifications
                      {unreadCount > 0 && <span style={{ fontSize: '0.7rem', color: 'var(--brand)', background: 'var(--brand-alpha)', padding: '2px 8px', borderRadius: '12px' }}>{unreadCount} New</span>}
                    </h3>
                    
                    {notifications.length === 0 ? (
                      <p className="muted" style={{ textAlign: 'center', margin: '20px 0' }}>No notifications yet.</p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {notifications.map(n => (
                          <div key={n.id} style={{ padding: '12px', background: n.isRead ? 'transparent' : 'var(--elevated)', border: '1px solid var(--border)', borderRadius: '8px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                              <strong style={{ fontSize: '0.85rem', color: 'var(--text)' }}>{n.title}</strong>
                              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{new Date(n.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                            </div>
                            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{n.message}</p>
                            
                            {n.type === 'INTERVIEW_SCHEDULED' && n.metadata?.roomId && (
                              <button 
                                onClick={() => {
                                  setNotificationsOpen(false);
                                  router.push(`/video-room?roomId=${n.metadata.roomId}`);
                                }}
                                className="btn btn-primary" 
                                style={{ width: '100%', marginTop: '12px', padding: '6px 12px', fontSize: '0.8rem' }}
                              >
                                Join Meeting
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Mobile Top-Down Menu Overlay */}
          {isMobileMenuOpen && (
            <div className="mobile-top-dropdown soft-panel">
              <div style={{ padding: '16px' }}>
                {userRole === 'RECRUITER' && <SidebarGroup title="Recruiter tools" items={recruiterTools} pathname={pathname} onLinkClick={() => setIsMobileMenuOpen(false)} />}
                <SidebarGroup title="Candidate tools" items={candidateTools} pathname={pathname} onLinkClick={() => setIsMobileMenuOpen(false)} />
              </div>
              <div className="sidebar-footer" style={{ borderTop: '1px solid var(--border)', padding: '16px' }}>
                <div className="user-profile">
                  <div className="avatar">
                    {session?.user?.image ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img src={session.user.image} alt="Avatar" style={{ width: '100%', height: '100%', borderRadius: '50%' }} />
                    ) : (
                      userRole === 'RECRUITER' ? 'R' : 'C'
                    )}
                  </div>
                  <div className="user-info">
                    <span className="user-name">{session?.user?.name || `Demo ${userRole === 'RECRUITER' ? 'Recruiter' : 'Candidate'}`}</span>
                    <span className="user-role">{userRole}</span>
                  </div>
                  <button onClick={handleLogout} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '0.5rem', marginLeft: 'auto' }} title="Logout">
                    <LogOut size={18} />
                  </button>
                </div>
              </div>
            </div>
          )}
          
          <main className="animate-enter">{children}</main>
        </div>
      </div>

      {cmdOpen && (() => {
        const tools = userRole === 'RECRUITER' ? recruiterTools : candidateTools;
        const filtered = tools.filter(t => t.label.toLowerCase().includes(searchQuery.toLowerCase()) || t.href.toLowerCase().includes(searchQuery.toLowerCase()));
        return (
        <div style={{ position: 'fixed', inset: 0, background: 'color-mix(in srgb, var(--bg) 60%, transparent)', zIndex: 9999, display: 'grid', placeItems: 'center', backdropFilter: 'blur(8px)' }} onClick={() => setCmdOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="soft-panel animate-slide-up" style={{ width: '100%', maxWidth: 500, padding: 0, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)', boxShadow: '0 24px 64px rgba(0,0,0,0.4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '16px', borderBottom: '1px solid var(--border)' }}>
              <Search size={20} style={{ color: 'var(--accent)', marginRight: 12 }} />
              <input 
                autoFocus 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && filtered.length > 0) {
                    router.push(filtered[0].href);
                    setCmdOpen(false);
                  }
                }}
                placeholder="Type a command or search..." 
                style={{ flex: 1, background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '1.1rem', outline: 'none' }} 
              />
              <button className="btn-icon" onClick={() => setCmdOpen(false)}><X size={16} /></button>
            </div>
            <div style={{ padding: '8px' }}>
              <div style={{ padding: '8px 12px', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' }}>Quick Links</div>
              {filtered.map((t, i) => (
                <Link key={i} href={t.href} onClick={() => setCmdOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 8, textDecoration: 'none', color: 'var(--text)', transition: 'background 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.background = 'var(--elevated)'} onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
                  <t.icon size={18} style={{ color: 'var(--highlight)' }} /> {t.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )})()}
    </div>
  );
}

function SidebarGroup({ title, items, pathname, onLinkClick }) {
  return (
    <section>
      <p className="sidebar-group-title">{title}</p>
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = pathname?.startsWith(item.href);
        return (
          <Link 
            key={item.href} 
            href={item.href} 
            className={clsx('sidebar-item', isActive && 'sidebar-item-active')}
            onClick={onLinkClick}
          >
            <Icon size={18} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </section>
  );
}
