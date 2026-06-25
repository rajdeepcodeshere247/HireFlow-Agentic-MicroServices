const express = require('express');
const multer = require('multer');
const upload = multer({ storage: multer.memoryStorage() });

const { fetchDashboardStats } = require('../controllers/dashboardController');
const { fetchCandidates, fetchCandidateById, addCandidate } = require('../controllers/candidateController');
const { fetchJobs, fetchJobById, addJob, patchJob, applyJob } = require('../controllers/jobController');
const { fetchInterviews, fetchInterviewById, addInterview, patchInterview, addFeedback } = require('../controllers/interviewController');
const { fetchResumes, fetchResumeById, addResume, patchResume, aiGenerate, aiOptimize } = require('../controllers/resumeController');
const {
  scoreResume,
  startMockInterview,
  evaluateMockAnswer,
  saveMockInterviewSession,
  fetchMockSessions,
  recommendJobs,
  ragRetrieve,
  vectorUpsert,
  pipelinePlan,
  pipelineRun,
  debugDSA,
  transcribeUserAudio,
} = require('../controllers/aiController');
const { fetchNotifications, markNotificationsRead } = require('../controllers/notificationController');

const router = express.Router();

router.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'backend-api', timestamp: new Date().toISOString() });
});

router.get('/dashboard', fetchDashboardStats);

router.get('/candidates', fetchCandidates);
router.get('/candidates/:id', fetchCandidateById);
router.post('/candidates', addCandidate);

router.get('/jobs', fetchJobs);
router.get('/jobs/:id', fetchJobById);
router.post('/jobs', addJob);
router.patch('/jobs/:id', patchJob);
router.post('/jobs/:id/apply', applyJob);
router.post('/jobs/recommendations', recommendJobs);

router.get('/interviews', fetchInterviews);
router.get('/interviews/:id', fetchInterviewById);
router.post('/interviews', addInterview);
router.patch('/interviews/:id', patchInterview);
router.post('/interviews/:id/feedback', addFeedback);

router.get('/resumes', fetchResumes);
router.get('/resumes/:id', fetchResumeById);
router.post('/resumes', addResume);
router.patch('/resumes/:id', patchResume);
router.post('/resume/generate', aiGenerate);
router.post('/resume/optimize', aiOptimize);

router.post('/ats/score', scoreResume);
router.post('/mock-interview/start', startMockInterview);
router.post('/mock-interview/answer', evaluateMockAnswer);
router.post('/mock-interview/save', saveMockInterviewSession);
router.get('/mock-interview/sessions', fetchMockSessions);
router.post('/audio/transcribe', upload.single('audio'), transcribeUserAudio);
router.post('/rag/retrieve', ragRetrieve);
router.post('/vector/upsert', vectorUpsert);
router.get('/ai/pipeline/plan', pipelinePlan);
router.post('/ai/pipeline/run', pipelineRun);
router.post('/ai/debug', debugDSA);

router.get('/notifications', fetchNotifications);
router.post('/notifications/read', markNotificationsRead);

module.exports = router;
