const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const {
  prisma,
  createServiceApp,
  asyncHandler,
  startService,
  createError,
} = require('../../shared/platform');

const app = createServiceApp('auth-service');
const jwtSecret = process.env.JWT_SECRET || 'hireflow-dev-secret';

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) {
    return false;
  }

  const [salt] = storedHash.split(':');
  return hashPassword(password, salt) === storedHash;
}

function signUser(user) {
  return jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    },
    jwtSecret,
    { expiresIn: '7d' }
  );
}

function requireBearerToken(req) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : '';
  if (!token) {
    throw createError(401, 'Missing bearer token');
  }
  return jwt.verify(token, jwtSecret);
}

app.post('/auth/register', asyncHandler(async (req, res) => {
  const { name, email, password, role = 'CANDIDATE', targetRole = null } = req.body || {};
  if (!name || !email || !password) {
    throw createError(400, 'name, email, and password are required');
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    throw createError(409, 'A user with that email already exists');
  }

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash: hashPassword(password),
      role,
      targetRole,
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      targetRole: true,
      createdAt: true,
    },
  });

  res.status(201).json({
    user,
    token: signUser(user),
  });
}));

app.post('/auth/login', asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    throw createError(400, 'email and password are required');
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !verifyPassword(password, user.passwordHash)) {
    throw createError(401, 'Invalid email or password');
  }

  res.json({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      targetRole: user.targetRole,
    },
    token: signUser(user),
  });
}));

app.get('/auth/me', asyncHandler(async (req, res) => {
  const claims = requireBearerToken(req);
  const user = await prisma.user.findUnique({
    where: { id: claims.sub },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      targetRole: true,
      createdAt: true,
    },
  });

  if (!user) {
    throw createError(404, 'User not found');
  }

  res.json({ user });
}));

app.get('/auth/users', asyncHandler(async (req, res) => {
  const role = req.query.role;
  const users = await prisma.user.findMany({
    where: role ? { role: String(role).toUpperCase() } : undefined,
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      targetRole: true,
      createdAt: true,
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ users });
}));

startService(app, 4001, 'auth-service');
