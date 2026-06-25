const {
  prisma,
  createServiceApp,
  asyncHandler,
  startService,
  createError,
} = require('../../shared/platform');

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
