require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const { PrismaClient } = require('@prisma/client');

let prismaClient = null;

function getPrismaClient() {
  if (!process.env.DATABASE_URL) {
    return null;
  }

  if (!prismaClient) {
    prismaClient = new PrismaClient();
  }

  return prismaClient;
}

const prisma = new Proxy({}, {
  get(_target, property) {
    const client = getPrismaClient();
    if (!client) {
      throw new Error('DATABASE_URL is required for this service');
    }

    const value = client[property];
    return typeof value === 'function' ? value.bind(client) : value;
  },
});

function createServiceApp(serviceName) {
  const app = express();
  app.use(helmet());
  app.use(cors());
  app.use(morgan('dev'));
  app.use(express.json({ limit: '2mb' }));

  app.get('/health', async (_req, res) => {
    let database = 'disconnected';
    try {
      const client = getPrismaClient();
      if (!client) {
        database = 'not-configured';
      } else {
        await client.$queryRaw`SELECT 1`;
        database = 'connected';
      }
    } catch (_error) {
      database = 'disconnected';
    }

    res.json({
      status: 'ok',
      service: serviceName,
      database,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/', (_req, res) => {
    res.json({
      service: serviceName,
      status: 'online',
      docs: `Use /health and the domain routes exposed by ${serviceName}.`,
    });
  });

  return app;
}

function asyncHandler(handler) {
  return async (req, res, next) => {
    try {
      await handler(req, res, next);
    } catch (error) {
      next(error);
    }
  };
}

function startService(app, defaultPort, serviceName) {
  app.use((error, _req, res, _next) => {
    // eslint-disable-next-line no-console
    console.error(`[${serviceName}]`, error);
    res.status(error.statusCode || 500).json({
      message: error.message || 'Unexpected service error',
      service: serviceName,
    });
  });

  const port = Number(process.env.PORT || defaultPort);
  app.listen(port, () => {
    // eslint-disable-next-line no-console
    console.log(`${serviceName} listening on ${port}`);
  });
}

function createError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

module.exports = {
  prisma,
  createServiceApp,
  asyncHandler,
  startService,
  createError,
};
