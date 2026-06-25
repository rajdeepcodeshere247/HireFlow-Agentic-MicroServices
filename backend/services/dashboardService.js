const prisma = require('../utils/prisma');

async function getDashboardStats() {
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  const [
    candidateCount,
    interviewsThisWeek,
    totalInterviews,
    completedInterviews,
    jobCount,
    openJobs,
    resumeCount,
    mockSessionCount,
    applicationCount,
    upcomingInterviews,
    recentCompletedInterviews,
  ] = await Promise.all([
    prisma.user.count({ where: { role: 'CANDIDATE' } }),
    prisma.interview.count({ where: { scheduledAt: { gte: weekAgo } } }),
    prisma.interview.count(),
    prisma.interview.count({ where: { status: 'COMPLETED' } }),
    prisma.jobPosting.count(),
    prisma.jobPosting.count({ where: { status: 'OPEN' } }),
    prisma.resume.count(),
    prisma.mockInterviewSession.count(),
    prisma.application.count(),
    prisma.interview.findMany({
      where: { scheduledAt: { gte: now } },
      include: {
        candidate: { select: { id: true, name: true, email: true, targetRole: true } },
        interviewer: { select: { id: true, name: true } },
      },
      orderBy: { scheduledAt: 'asc' },
      take: 6,
    }),
    prisma.interview.findMany({
      where: { status: 'COMPLETED' },
      include: {
        candidate: { select: { id: true, name: true } },
        feedback: true,
      },
      orderBy: { scheduledAt: 'desc' },
      take: 5,
    }),
  ]);

  // Calculate hire rate
  const feedbackCount = await prisma.feedback.count();
  const positiveVerdicts = await prisma.feedback.count({
    where: { rating: { gte: 4 } },
  });
  const hireRate = feedbackCount > 0 ? Math.round((positiveVerdicts / feedbackCount) * 100) : 0;

  return {
    candidateCount,
    interviewsThisWeek,
    totalInterviews,
    completedInterviews,
    jobCount,
    openJobs,
    resumeCount,
    mockSessionCount,
    applicationCount,
    hireRate,
    upcomingInterviews,
    recentCompletedInterviews,
  };
}

module.exports = { getDashboardStats };
