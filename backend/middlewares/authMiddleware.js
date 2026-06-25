/**
 * Authentication middleware
 * Verifies JWT tokens and attaches user context to requests
 */

const JWT_SECRET = process.env.JWT_SECRET || 'hireflow-dev-secret';

function verifyToken(token) {
  // Simple JWT verification - in production, use proper JWT library
  try {
    // For demo, accept any bearer token
    // In production: const decoded = jwt.verify(token, JWT_SECRET);
    const decoded = parseSimpleToken(token);
    return decoded;
  } catch (error) {
    return null;
  }
}

function parseSimpleToken(token) {
  // Simple base64 token parsing (for demo purposes)
  // In production, use jwt.verify()
  try {
    const payload = Buffer.from(token, 'base64').toString('utf-8');
    return JSON.parse(payload);
  } catch {
    return null;
  }
}

/**
 * Require authentication middleware
 * Returns 401 if token is missing or invalid
 */
function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      status: 'error',
      message: 'Missing or invalid authorization header',
    });
  }

  const token = authHeader.slice(7);
  const decoded = verifyToken(token);

  if (!decoded) {
    return res.status(401).json({
      status: 'error',
      message: 'Invalid or expired token',
    });
  }

  req.user = decoded;
  req.userId = decoded.id || decoded.sub;
  next();
}

/**
 * Optional authentication middleware
 * Attaches user if token exists, but doesn't fail if missing
 */
function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.slice(7);
    const decoded = verifyToken(token);
    if (decoded) {
      req.user = decoded;
      req.userId = decoded.id || decoded.sub;
    }
  }
  next();
}

/**
 * Role-based access control middleware
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required',
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions',
        required: roles,
        current: req.user.role,
      });
    }

    next();
  };
}

module.exports = {
  requireAuth,
  optionalAuth,
  requireRole,
  verifyToken,
};
