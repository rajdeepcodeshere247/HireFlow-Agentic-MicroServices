const {
  prisma,
  createServiceApp,
  asyncHandler,
  startService,
  createError,
} = require('../../shared/platform');

const app = createServiceApp('user-service');

app.get('/candidates', asyncHandler(async (req, res) => {
  const search = String(req.query.search || '').trim().toLowerCase();
  const candidates = await prisma.user.findMany({
    where: { role: 'CANDIDATE' },
    include: {
      interviewsAsCandidate: {
        orderBy: { scheduledAt: 'desc' },
        take: 1,
      },
      resumes: {
        orderBy: { updatedAt: 'desc' },
        take: 1,
      },
      applications: {
        include: { job: { select: { title: true } } },
        take: 5,
      },
      mockSessions: {
        orderBy: { createdAt: 'desc' },
        take: 3,
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  const normalized = candidates
    .map((candidate) => ({
      id: candidate.id,
      name: candidate.name,
      email: candidate.email,
      targetRole: candidate.targetRole,
      stage: candidate.interviewsAsCandidate[0]?.status || 'NEW',
      hasResume: candidate.resumes.length > 0,
      appliedJobs: candidate.applications.map((application) => application.job.title),
      mockInterviewCount: candidate.mockSessions.length,
      createdAt: candidate.createdAt,
    }))
    .filter((candidate) => {
      if (!search) {
        return true;
      }

      return [candidate.name, candidate.email, candidate.targetRole]
        .filter(Boolean)
        .some((field) => field.toLowerCase().includes(search));
    });

  res.json({ candidates: normalized });
}));

app.get('/candidates/:id', asyncHandler(async (req, res) => {
  const candidate = await prisma.user.findFirst({
    where: {
      id: req.params.id,
      role: 'CANDIDATE',
    },
    include: {
      interviewsAsCandidate: {
        include: {
          interviewer: { select: { id: true, name: true, email: true } },
          feedback: true,
          recordings: true,
        },
        orderBy: { scheduledAt: 'desc' },
      },
      resumes: { orderBy: { updatedAt: 'desc' } },
      applications: {
        include: { job: true },
        orderBy: { createdAt: 'desc' },
      },
      mockSessions: { orderBy: { createdAt: 'desc' } },
      notifications: {
        orderBy: { createdAt: 'desc' },
        take: 10,
      },
    },
  });

  if (!candidate) {
    throw createError(404, 'Candidate not found');
  }

  res.json({ candidate });
}));

app.post('/candidates', asyncHandler(async (req, res) => {
  const { name, email, targetRole = null } = req.body || {};
  if (!name || !email) {
    throw createError(400, 'name and email are required');
  }

  const candidate = await prisma.user.create({
    data: {
      name,
      email,
      role: 'CANDIDATE',
      targetRole,
    },
  });

  res.status(201).json({ candidate });
}));

app.get('/team', asyncHandler(async (req, res) => {
  const role = String(req.query.role || '').toUpperCase();
  const where = role ? { role } : { role: { not: 'CANDIDATE' } };
  const users = await prisma.user.findMany({
    where,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      targetRole: true,
      createdAt: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ users });
}));

startService(app, 4002, 'user-service');
