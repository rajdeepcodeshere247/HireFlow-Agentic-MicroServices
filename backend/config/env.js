require('dotenv').config();

const getKeys = (prefix) => {
  const keys = Object.keys(process.env)
    .filter(k => k.startsWith(prefix) && k !== prefix && process.env[k])
    .sort()
    .map(k => process.env[k]);
  
  // Fallback to the singular prefix if no numbered ones are found
  if (keys.length === 0 && process.env[prefix]) {
    keys.push(process.env[prefix]);
  } else if (process.env[prefix] && !keys.includes(process.env[prefix])) {
    // Add base key to the end if not already present
    keys.push(process.env[prefix]);
  }
  return keys;
};

const env = {
  // Core configuration
  port: Number(process.env.BACKEND_PORT || 7070),
  nodeEnv: process.env.NODE_ENV || 'development',

  // Database configuration
  databaseUrl: process.env.DATABASE_URL,
  databasePoolSize: Number(process.env.DATABASE_POOL_SIZE || 20),
  databasePoolTimeout: Number(process.env.DATABASE_POOL_TIMEOUT || 10000),

  // Frontend configuration
  frontendOrigin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000',

  // Redis configuration
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  redisTtl: Number(process.env.REDIS_TTL || 3600),

  // Authentication
  jwtSecret: process.env.JWT_SECRET || 'hireflow-dev-secret',
  jwtExpiry: process.env.JWT_EXPIRY || '24h',

  // API Keys
  geminiApiKeys: getKeys('GEMINI_API_KEY'),
  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
  awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  awsRegion: process.env.AWS_REGION || 'us-east-1',
  s3Bucket: process.env.S3_BUCKET || '',

  // AI-ML Microservice URLs
  atsScoringUrl: process.env.ATS_SCORING_URL || 'http://localhost:8101',
  mockInterviewUrl: process.env.MOCK_INTERVIEW_URL || 'http://localhost:8110',
  jobRecommenderUrl: process.env.JOB_RECOMMENDER_URL || 'http://localhost:8120',
  ragEngineUrl: process.env.RAG_ENGINE_URL || 'http://localhost:8130',
  vectorDbUrl: process.env.VECTOR_DB_URL || 'http://localhost:8140',
  aiOrchestratorUrl: process.env.AI_ORCHESTRATOR_URL || 'http://localhost:8200',

  // Microservice URLs
  authServiceUrl: process.env.AUTH_SERVICE_URL || 'http://localhost:4001',
  userServiceUrl: process.env.USER_SERVICE_URL || 'http://localhost:4002',
  interviewServiceUrl: process.env.INTERVIEW_SERVICE_URL || 'http://localhost:4003',
  codeExecutionServiceUrl: process.env.CODE_EXECUTION_SERVICE_URL || 'http://localhost:4004',
  notificationServiceUrl: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:4005',
  recordingServiceUrl: process.env.RECORDING_SERVICE_URL || 'http://localhost:4006',

  // Logging and monitoring
  logLevel: process.env.LOG_LEVEL || 'info',
  enableMetrics: process.env.ENABLE_METRICS === 'true',

  // Feature flags
  enableMockData: process.env.ENABLE_MOCK_DATA !== 'false',
  enableAiIntegration: process.env.ENABLE_AI_INTEGRATION !== 'false',

  // Validation
  isProduction: () => env.nodeEnv === 'production',
  isDevelopment: () => env.nodeEnv === 'development',
};

// Validate required environment variables in production
if (env.isProduction()) {
  const requiredVars = [
    'DATABASE_URL',
    'FRONTEND_ORIGIN',
    'JWT_SECRET',
  ];

  const missing = requiredVars.filter(v => !process.env[v]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
}

module.exports = env;
