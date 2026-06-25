const {
  prisma,
  createServiceApp,
  asyncHandler,
  startService,
  createError,
} = require('../../shared/platform');

const app = createServiceApp('recording-service');

app.get('/recordings', asyncHandler(async (req, res) => {
  const where = {};
  if (req.query.interviewId) {
    where.interviewId = String(req.query.interviewId);
  }

  const recordings = await prisma.recording.findMany({
    where,
    include: {
      interview: {
        select: {
          id: true,
          title: true,
          status: true,
          scheduledAt: true,
          candidate: { select: { id: true, name: true } },
        },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ recordings });
}));

app.post('/recordings', asyncHandler(async (req, res) => {
  const { interviewId, storageKey, recordingUrl, durationSec = null, status = 'AVAILABLE' } = req.body || {};
  if (!interviewId || !storageKey || !recordingUrl) {
    throw createError(400, 'interviewId, storageKey, and recordingUrl are required');
  }

  const recording = await prisma.recording.create({
    data: {
      interviewId,
      storageKey,
      recordingUrl,
      durationSec,
      status,
    },
  });

  await prisma.interview.update({
    where: { id: interviewId },
    data: {
      recordingUrl,
      status: 'COMPLETED',
    },
  });

  res.status(201).json({ recording });
}));

app.patch('/recordings/:id', asyncHandler(async (req, res) => {
  const { recordingUrl, durationSec, status } = req.body || {};
  const data = {};
  if (recordingUrl) data.recordingUrl = recordingUrl;
  if (durationSec !== undefined) data.durationSec = durationSec;
  if (status) data.status = status;

  const recording = await prisma.recording.update({
    where: { id: req.params.id },
    data,
  });

  res.json({ recording });
}));

startService(app, 4006, 'recording-service');
