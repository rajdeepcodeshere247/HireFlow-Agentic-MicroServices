const {
  prisma,
  createServiceApp,
  asyncHandler,
  startService,
  createError,
} = require('../../shared/platform');
const { subscribeToSubject } = require('../../shared/event-streaming/nats/jetstream');

const app = createServiceApp('notification-service');

app.get('/notifications', asyncHandler(async (req, res) => {
  const userId = String(req.query.userId || '');
  if (!userId) {
    throw createError(400, 'userId is required');
  }

  const notifications = await prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    take: Number(req.query.limit || 50),
  });

  res.json({ notifications });
}));

app.post('/notifications', asyncHandler(async (req, res) => {
  const { userId, type = 'GENERAL', title, message, metadata = null } = req.body || {};
  if (!userId || !title || !message) {
    throw createError(400, 'userId, title, and message are required');
  }

  const notification = await prisma.notification.create({
    data: {
      userId,
      type,
      title,
      message,
      metadata,
    },
  });

  res.status(201).json({ notification });
}));

app.patch('/notifications/:id/read', asyncHandler(async (req, res) => {
  const notification = await prisma.notification.update({
    where: { id: req.params.id },
    data: { isRead: true },
  });

  res.json({ notification });
}));

startService(app, 4005, 'notification-service');

// Subscribe to NATS events
subscribeToSubject('hireflow.interview.scheduled', async (data) => {
  console.log(`[Notification Service] Received interview.scheduled event for candidate ${data.candidateId}`);
  try {
    await prisma.notification.createMany({
      data: [
        {
          userId: data.candidateId,
          type: 'INTERVIEW_SCHEDULED',
          title: 'Interview scheduled',
          message: `${data.title} is scheduled for ${new Date(data.scheduledAt).toLocaleString()}.`,
          metadata: { interviewId: data.interviewId, roomId: data.roomId },
        },
        {
          userId: data.interviewerId,
          type: 'INTERVIEW_ASSIGNED',
          title: 'Interview assigned',
          message: `You have been assigned to ${data.title}.`,
          metadata: { interviewId: data.interviewId, roomId: data.roomId },
        },
      ],
    });
    console.log(`[Notification Service] Created schedule notifications for interview ${data.interviewId}`);
  } catch (err) {
    console.error('[Notification Service] Error creating schedule notifications:', err.message);
  }
});

subscribeToSubject('hireflow.interview.feedback_posted', async (data) => {
  console.log(`[Notification Service] Received interview.feedback_posted event for candidate ${data.candidateId}`);
  try {
    await prisma.notification.create({
      data: {
        userId: data.candidateId,
        type: 'INTERVIEW_FEEDBACK',
        title: 'Interview feedback posted',
        message: `Feedback is available for ${data.title}.`,
        metadata: { interviewId: data.interviewId, verdict: data.verdict },
      },
    });
    console.log(`[Notification Service] Created feedback notification for candidate ${data.candidateId}`);
  } catch (err) {
    console.error('[Notification Service] Error creating feedback notification:', err.message);
  }
});
