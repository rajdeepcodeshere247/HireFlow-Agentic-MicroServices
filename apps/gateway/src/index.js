require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

const backendTarget = process.env.BACKEND_API_URL || 'http://localhost:7070';
const authTarget = process.env.AUTH_SERVICE_URL || 'http://localhost:4001';
const userTarget = process.env.USER_SERVICE_URL || 'http://localhost:4002';
const interviewTarget = process.env.INTERVIEW_SERVICE_URL || 'http://localhost:4003';
const codeExecutionTarget = process.env.CODE_EXECUTION_SERVICE_URL || 'http://localhost:4004';
const notificationTarget = process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:4005';
const recordingTarget = process.env.RECORDING_SERVICE_URL || 'http://localhost:4006';

function proxy(target) {
  return createProxyMiddleware({
    target,
    changeOrigin: true,
    proxyTimeout: 10000,
  });
}

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'gateway',
    routes: {
      backend: backendTarget,
      auth: authTarget,
      users: userTarget,
      interviews: interviewTarget,
      codeExecution: codeExecutionTarget,
      notifications: notificationTarget,
      recordings: recordingTarget,
    },
  });
});

app.use('/api/auth', proxy(authTarget));
app.use('/api/candidates', proxy(userTarget));
app.use('/api/team', proxy(userTarget));
app.use('/api/interviews', proxy(interviewTarget));
app.use('/api/notifications', proxy(notificationTarget));
app.use('/api/recordings', proxy(recordingTarget));
app.use('/api/code-execution', createProxyMiddleware({
  target: codeExecutionTarget,
  changeOrigin: true,
  proxyTimeout: 10000,
  pathRewrite: { '^/api/code-execution': '' },
}));
app.use('/api', proxy(backendTarget));

const port = process.env.API_GATEWAY_PORT || 8080;
app.listen(port, () => {
  console.log(`Gateway running on ${port}`);
});
