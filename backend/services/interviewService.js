const prisma = require('../utils/prisma');

async function listInterviews(filters = {}) {
  const where = {};
  if (filters.status) where.status = filters.status;
  if (filters.candidateId) where.candidateId = filters.candidateId;
  if (filters.interviewerId) where.interviewerId = filters.interviewerId;

  return prisma.interview.findMany({
    where,
    include: {
      candidate: { select: { id: true, name: true, email: true, targetRole: true } },
      interviewer: { select: { id: true, name: true, email: true } },
      feedback: true,
    },
    orderBy: { scheduledAt: 'asc' },
  });
}

async function getInterviewById(id) {
  return prisma.interview.findUnique({
    where: { id },
    include: {
      candidate: { select: { id: true, name: true, email: true, targetRole: true } },
      interviewer: { select: { id: true, name: true, email: true } },
      feedback: true,
    },
  });
}

async function createInterview(data) {
  const interview = await prisma.interview.create({
    data: {
      title: data.title,
      scheduledAt: new Date(data.scheduledAt),
      candidateId: data.candidateId,
      interviewerId: data.interviewerId,
      status: data.status || 'SCHEDULED',
    },
    include: {
      candidate: { select: { id: true, name: true, email: true } },
      interviewer: { select: { id: true, name: true, email: true } },
    },
  });

  // Dispatch real-time notifications
  await prisma.notification.createMany({
    data: [
      {
        userId: data.candidateId,
        type: 'INTERVIEW_SCHEDULED',
        title: 'New Interview Scheduled',
        message: `An interview "${interview.title}" has been scheduled with ${interview.interviewer.name}.`,
        metadata: { roomId: interview.roomId, interviewId: interview.id }
      },
      {
        userId: data.interviewerId,
        type: 'INTERVIEW_SCHEDULED',
        title: 'Interview Scheduled',
        message: `You scheduled an interview "${interview.title}" with ${interview.candidate.name}.`,
        metadata: { roomId: interview.roomId, interviewId: interview.id }
      }
    ]
  });

  return interview;
}

async function updateInterview(id, data) {
  const updateData = {};
  if (data.status) updateData.status = data.status;
  if (data.title) updateData.title = data.title;
  if (data.scheduledAt) updateData.scheduledAt = new Date(data.scheduledAt);

  return prisma.interview.update({
    where: { id },
    data: updateData,
    include: {
      candidate: { select: { id: true, name: true, email: true } },
      interviewer: { select: { id: true, name: true, email: true } },
      feedback: true,
    },
  });
}

async function submitFeedback(interviewId, feedbackData) {
  // Check if feedback already exists
  const existing = await prisma.feedback.findUnique({
    where: { interviewId },
  });

  if (existing) {
    return prisma.feedback.update({
      where: { interviewId },
      data: {
        rating: feedbackData.rating,
        verdict: feedbackData.verdict,
        comments: feedbackData.comments,
      },
    });
  }

  // Update interview status to COMPLETED
  await prisma.interview.update({
    where: { id: interviewId },
    data: { status: 'COMPLETED' },
  });

  return prisma.feedback.create({
    data: {
      interviewId,
      rating: feedbackData.rating,
      verdict: feedbackData.verdict,
      comments: feedbackData.comments,
    },
  });
}

module.exports = { listInterviews, getInterviewById, createInterview, updateInterview, submitFeedback };
