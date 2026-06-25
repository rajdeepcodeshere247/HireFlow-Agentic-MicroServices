const prisma = require('../utils/prisma');

async function listCandidates() {
  const candidates = await prisma.user.findMany({
    where: { role: 'CANDIDATE' },
    include: {
      interviewsAsCandidate: {
        orderBy: { scheduledAt: 'desc' },
        take: 1,
        include: { feedback: true },
      },
      resumes: { take: 1, orderBy: { updatedAt: 'desc' } },
      applications: { take: 3, include: { job: { select: { title: true } } } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return candidates.map((c) => {
    const latestInterview = c.interviewsAsCandidate[0];
    return {
      id: c.id,
      name: c.name,
      email: c.email,
      targetRole: c.targetRole || 'Not specified',
      stage: latestInterview ? latestInterview.status : 'New',
      hasResume: c.resumes.length > 0,
      appliedJobs: c.applications.map((a) => a.job.title),
      createdAt: c.createdAt,
    };
  });
}

async function getCandidateById(id) {
  return prisma.user.findUnique({
    where: { id },
    include: {
      interviewsAsCandidate: {
        include: {
          interviewer: { select: { name: true } },
          feedback: true,
        },
        orderBy: { scheduledAt: 'desc' },
      },
      resumes: { orderBy: { updatedAt: 'desc' } },
      applications: {
        include: { job: true },
        orderBy: { createdAt: 'desc' },
      },
      mockSessions: { orderBy: { createdAt: 'desc' }, take: 5 },
    },
  });
}

async function createCandidate(data) {
  return prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      role: 'CANDIDATE',
      targetRole: data.targetRole || null,
    },
  });
}

module.exports = { listCandidates, getCandidateById, createCandidate };
