const env = require('../config/env');

/**
 * Global error handler middleware
 * Catches all errors and returns appropriate HTTP responses
 */
function errorHandler(err, _req, res, _next) {
  // eslint-disable-next-line no-console
  console.error('[Error]:', {
    message: err.message,
    stack: err.stack,
    code: err.code,
    timestamp: new Date().toISOString(),
  });

  // Prisma errors
  if (err.code === 'P2025') {
    return res.status(404).json({
      status: 'error',
      message: 'Resource not found',
    });
  }

  if (err.code === 'P2002') {
    return res.status(409).json({
      status: 'error',
      message: 'Unique constraint violation',
      field: err.meta?.target?.[0],
    });
  }

  if (err.code && err.code.startsWith('P')) {
    return res.status(400).json({
      status: 'error',
      message: 'Database error',
      ...(env.nodeEnv === 'development' && { details: err.message }),
    });
  }

  // Validation errors
  if (err.isValidation) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation error',
      details: err.message,
    });
  }

  // Authentication errors
  if (err.isAuth) {
    return res.status(401).json({
      status: 'error',
      message: 'Authentication failed',
      ...(env.nodeEnv === 'development' && { details: err.message }),
    });
  }

  // Authorization errors
  if (err.isAuthorized === false) {
    return res.status(403).json({
      status: 'error',
      message: 'Access forbidden',
    });
  }

  // Default error response
  const status = err.status || err.statusCode || 500;
  const isProduction = env.nodeEnv === 'production';

  res.status(status).json({
    status: 'error',
    message: isProduction ? 'Internal server error' : err.message,
    ...(env.nodeEnv === 'development' && {
      stack: err.stack,
      details: err,
    }),
    timestamp: new Date().toISOString(),
  });
}

module.exports = errorHandler;
