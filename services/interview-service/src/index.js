const {
  prisma,
  createServiceApp,
  asyncHandler,
  startService,
  createError,
} = require('../../shared/platform');

const app = createServiceApp('interview-service');

app.get('/interviews', asyncHandler(async (req, res) => {
  const where = {};
  if (req.query.status) where.status = String(req.query.status);
  if (req.query.candidateId) where.candidateId = String(req.query.candidateId);
  if (req.query.interviewerId) where.interviewerId = String(req.query.interviewerId);

  const interviews = await prisma.interview.findMany({
    where,
    include: {
      candidate: { select: { id: true, name: true, email: true, targetRole: true } },
      interviewer: { select: { id: true, name: true, email: true } },
      feedback: true,
      recordings: true,
    },
    orderBy: { scheduledAt: 'asc' },
  });

  res.json({ interviews });
}));

app.get('/interviews/:id', asyncHandler(async (req, res) => {
  const interview = await prisma.interview.findUnique({
    where: { id: req.params.id },
    include: {
      candidate: { select: { id: true, name: true, email: true, targetRole: true } },
      interviewer: { select: { id: true, name: true, email: true } },
      feedback: true,
      recordings: true,
    },
  });

  if (!interview) {
    throw createError(404, 'Interview not found');
  }

  res.json({ interview });
}));

app.post('/interviews', asyncHandler(async (req, res) => {
  const { title, scheduledAt, candidateId, interviewerId, status = 'SCHEDULED' } = req.body || {};
  if (!title || !scheduledAt || !candidateId || !interviewerId) {
    throw createError(400, 'title, scheduledAt, candidateId, and interviewerId are required');
  }

  const interview = await prisma.interview.create({
    data: {
      title,
      scheduledAt: new Date(scheduledAt),
      candidateId,
      interviewerId,
      status,
    },
    include: {
      candidate: { select: { id: true, name: true, email: true, targetRole: true } },
      interviewer: { select: { id: true, name: true, email: true } },
    },
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: candidateId,
        type: 'INTERVIEW_SCHEDULED',
        title: 'Interview scheduled',
        message: `${title} is scheduled for ${new Date(scheduledAt).toLocaleString()}.`,
        metadata: { interviewId: interview.id, roomId: interview.roomId },
      },
      {
        userId: interviewerId,
        type: 'INTERVIEW_ASSIGNED',
        title: 'Interview assigned',
        message: `You have been assigned to ${title}.`,
        metadata: { interviewId: interview.id, roomId: interview.roomId },
      },
    ],
  });

  res.status(201).json({ interview });
}));

app.patch('/interviews/:id', asyncHandler(async (req, res) => {
  const data = {};
  const { title, scheduledAt, status, recordingUrl } = req.body || {};
  if (title) data.title = title;
  if (scheduledAt) data.scheduledAt = new Date(scheduledAt);
  if (status) data.status = status;
  if (recordingUrl) data.recordingUrl = recordingUrl;

  const interview = await prisma.interview.update({
    where: { id: req.params.id },
    data,
    include: {
      candidate: { select: { id: true, name: true, email: true, targetRole: true } },
      interviewer: { select: { id: true, name: true, email: true } },
      feedback: true,
      recordings: true,
    },
  });

  res.json({ interview });
}));

app.post('/interviews/:id/feedback', asyncHandler(async (req, res) => {
  const { rating, verdict, comments } = req.body || {};
  if (!rating || !verdict || !comments) {
    throw createError(400, 'rating, verdict, and comments are required');
  }

  const interview = await prisma.interview.findUnique({
    where: { id: req.params.id },
    include: { candidate: true },
  });
  if (!interview) {
    throw createError(404, 'Interview not found');
  }

  const feedback = await prisma.feedback.upsert({
    where: { interviewId: req.params.id },
    update: { rating, verdict, comments },
    create: { interviewId: req.params.id, rating, verdict, comments },
  });

  await prisma.interview.update({
    where: { id: req.params.id },
    data: { status: 'COMPLETED' },
  });

  await prisma.notification.create({
    data: {
      userId: interview.candidateId,
      type: 'INTERVIEW_FEEDBACK',
      title: 'Interview feedback posted',
      message: `Feedback is available for ${interview.title}.`,
      metadata: { interviewId: interview.id, verdict },
    },
  });

  res.json({ feedback });
}));

startService(app, 4003, 'interview-service');
