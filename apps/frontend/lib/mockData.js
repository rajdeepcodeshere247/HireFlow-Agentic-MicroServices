// Mock fallback data for when the backend is unreachable (e.g. on Vercel)
export const mockData = {
  dashboard: {
    candidateCount: 142,
    interviewsThisWeek: 18,
    openJobs: 12,
    resumeCount: 89,
    completedInterviews: 124,
    hireRate: 68,
    mockSessionCount: 35,
    applicationCount: 450,
    upcomingInterviews: [
      { id: '1', title: 'Senior React Developer', candidate: { name: 'Sarah Jenkins' }, scheduledAt: new Date(Date.now() + 86400000).toISOString() },
      { id: '2', title: 'Product Manager', candidate: { name: 'David Chen' }, scheduledAt: new Date(Date.now() + 172800000).toISOString() }
    ],
    recentCompletedInterviews: [
      { id: '3', candidate: { name: 'Alex Rivera' }, feedback: { verdict: 'Yes - Strong Hire', rating: 5 } },
      { id: '4', candidate: { name: 'Emily Stone' }, feedback: { verdict: 'No - Needs Experience', rating: 2 } }
    ]
  },
  candidates: {
    candidates: [
      { id: '1', name: 'Sarah Jenkins', email: 'sarah@example.com', targetRole: 'Senior React Developer', createdAt: new Date().toISOString() },
      { id: '2', name: 'David Chen', email: 'david@example.com', targetRole: 'Product Manager', createdAt: new Date().toISOString() },
      { id: '3', name: 'Alex Rivera', email: 'alex@example.com', targetRole: 'Backend Engineer', createdAt: new Date().toISOString() }
    ]
  },
  jobs: {
    jobs: [
      { id: '1', title: 'Senior React Developer', department: 'Engineering', description: 'Lead the frontend team.', requiredSkills: ['React', 'Next.js', 'TypeScript'] },
      { id: '2', title: 'Product Manager', department: 'Product', description: 'Drive product strategy.', requiredSkills: ['Agile', 'Jira', 'Strategy'] }
    ]
  },
  interviews: {
    interviews: [
      { id: '1', status: 'SCHEDULED', roomId: 'room-123', scheduledAt: new Date(Date.now() + 86400000).toISOString(), candidate: { name: 'Sarah Jenkins' }, interviewer: { name: 'Tech Lead' } },
      { id: '2', status: 'COMPLETED', roomId: 'room-456', scheduledAt: new Date(Date.now() - 86400000).toISOString(), candidate: { name: 'Alex Rivera' }, interviewer: { name: 'Tech Lead' }, feedback: { rating: 5, comments: 'Excellent' } }
    ]
  },
  mockSessions: {
    sessions: [
      { id: '1', roleFocus: 'Frontend Engineer', level: 'Senior', interviewType: 'Technical', confidenceScore: 85, createdAt: new Date().toISOString() },
      { id: '2', roleFocus: 'Product Manager', level: 'Mid', interviewType: 'Behavioral', confidenceScore: 92, createdAt: new Date().toISOString() }
    ]
  },
  aiStudio: {
    pipeline: { plan: ['Analyze CV', 'Extract Entities', 'Score ATS', 'Generate Report'] },
    rag: { retrievedDocs: [{ metadata: { source: 'resume.pdf' }, pageContent: 'Expert in React and Next.js with 5 years experience.' }] },
    recommendations: { recommendations: [{ job: { title: 'Senior React Developer' }, score: 0.95, reasoning: 'Strong match on React and Next.js' }] }
  }
};

export async function smartFetch(url, options = {}) {
  const API = process.env.NEXT_PUBLIC_BACKEND_URL;
  const fullUrl = API && url.startsWith('/api') ? `${API}${url}` : url;

  const res = await fetch(fullUrl, {
    ...options,
    cache: options.cache || 'no-store',
  });

  const contentType = res.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await res.json() : await res.text();
  
  if (!res.ok) {
    const message = data?.message || data?.error || `API Error: ${res.status}`;
    const error = new Error(message);
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}
