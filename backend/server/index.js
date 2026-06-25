const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const env = require('../config/env');
const apiRoutes = require('../routes');
const errorHandler = require('../middlewares/errorHandler');
const { optionalAuth } = require('../middlewares/authMiddleware');

const app = express();

// Security and logging middleware
app.use(cors({ origin: env.frontendOrigin, credentials: true }));
app.use(morgan(env.isDevelopment() ? 'dev' : 'combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

// Request context middleware
app.use((req, res, next) => {
  req.startTime = Date.now();
  req.requestId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

  // Log request
  if (env.isDevelopment()) {
    // eslint-disable-next-line no-console
    console.log(`[${req.requestId}] ${req.method} ${req.path}`);
  }

  next();
});

// Optional authentication middleware
app.use(optionalAuth);

// Health check endpoint
app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'backend-api',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: '1.0.0',
    environment: env.nodeEnv,
  });
});

// Readiness check
app.get('/api/ready', async (_req, res) => {
  try {
    // Check database connection
    const prisma = require('../utils/prisma');
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      status: 'ready',
      service: 'backend-api',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({
      status: 'not-ready',
      service: 'backend-api',
      error: error.message,
    });
  }
});

// API routes
app.use('/api', apiRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Endpoint not found',
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Graceful shutdown
const server = app.listen(env.port, () => {
  // eslint-disable-next-line no-console
  console.log(`
╔════════════════════════════════════════════════════════════╗
║         HireFlow Backend API Started                       ║
║────────────────────────────────────────────────────────────║
║ Port:        ${env.port}                                      ║
║ Environment: ${env.nodeEnv}                                 ║
║ Database:    ${env.databaseUrl ? 'Connected' : 'Not configured'}                        ║
║ Frontend:    ${env.frontendOrigin}                       ║
╚════════════════════════════════════════════════════════════╝
  `);
});

// Setup Socket.io for Real-time Collaboration
const { Server } = require('socket.io');
const io = new Server(server, {
  cors: {
    origin: env.frontendOrigin,
    credentials: true,
    methods: ["GET", "POST"]
  }
});

io.on('connection', (socket) => {
  socket.on('join-interview', (data) => {
    if (typeof data === 'string') {
      socket.join(`interview_${data}`); // Fallback for old clients
    } else {
      socket.join(`interview_${data.interviewId}`);
      // Notify others in room
      socket.to(`interview_${data.interviewId}`).emit('presence-update', { role: data.role, status: 'joined' });
    }
  });

  socket.on('request-sync', (data) => {
    socket.to(`interview_${data.interviewId}`).emit('request-sync', { requesterRole: data.role });
  });

  socket.on('force-sync', (data) => {
    socket.to(`interview_${data.interviewId}`).emit('force-sync', data);
  });

  socket.on('call-status', (data) => {
    socket.to(`interview_${data.interviewId}`).emit('call-status', data);
  });

  socket.on('code-update', (data) => {
    // Broadcast code update to everyone else in the interview room
    socket.to(`interview_${data.interviewId}`).emit('code-sync', data);
  });
  
  socket.on('cursor-update', (data) => {
    socket.to(`interview_${data.interviewId}`).emit('cursor-sync', data);
  });
  
  socket.on('timer-update', (data) => {
    socket.to(`interview_${data.interviewId}`).emit('timer-sync', data);
  });

  socket.on('question-update', (data) => {
    socket.to(`interview_${data.interviewId}`).emit('question-sync', data);
  });

  socket.on('whiteboard-update', (data) => {
    socket.to(`interview_${data.interviewId}`).emit('whiteboard-sync', data);
  });
});

// Handle graceful shutdown
process.on('SIGTERM', () => {
  // eslint-disable-next-line no-console
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    // eslint-disable-next-line no-console
    console.log('HTTP server closed');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  // eslint-disable-next-line no-console
  console.log('SIGINT signal received: closing HTTP server');
  server.close(() => {
    // eslint-disable-next-line no-console
    console.log('HTTP server closed');
    process.exit(0);
  });
});

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  // eslint-disable-next-line no-console
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  // eslint-disable-next-line no-console
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

module.exports = app;
