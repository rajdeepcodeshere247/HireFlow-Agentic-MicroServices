const {
  getAtsScore,
  createMockInterviewSession,
  evaluateAnswer,
  saveMockSession,
  listMockSessions,
  getJobRecommendations,
  retrieveRagContext,
  upsertVector,
  getPipelinePlan,
  runPipeline,
  getDSADebugHint,
  transcribeAudio,
} = require('../services/aiService');

async function scoreResume(req, res, next) {
  try {
    const { resumeText = '', targetRole = 'Software Engineer' } = req.body || {};
    if (!resumeText) return res.status(400).json({ message: 'resumeText is required' });
    const score = await getAtsScore({ resumeText, targetRole });
    res.json(score);
  } catch (error) {
    next(error);
  }
}

async function startMockInterview(req, res, next) {
  try {
    const session = await createMockInterviewSession(req.body || {});
    res.json(session);
  } catch (error) {
    next(error);
  }
}

async function evaluateMockAnswer(req, res, next) {
  try {
    const { question, answer, roleFocus } = req.body || {};
    if (!question || !answer) {
      return res.status(400).json({ message: 'question and answer are required' });
    }
    const result = await evaluateAnswer({ question, answer, roleFocus });
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function saveMockInterviewSession(req, res, next) {
  try {
    const session = await saveMockSession(req.body);
    res.status(201).json(session);
  } catch (error) {
    next(error);
  }
}

async function fetchMockSessions(req, res, next) {
  try {
    const sessions = await listMockSessions(req.query.userId);
    res.json({ sessions });
  } catch (error) {
    next(error);
  }
}

async function recommendJobs(req, res, next) {
  try {
    const recommendations = await getJobRecommendations(req.body || {});
    res.json(recommendations);
  } catch (error) {
    next(error);
  }
}

async function ragRetrieve(req, res, next) {
  try {
    const { query, top_k, semantic_weight } = req.body || {};
    if (!query) {
      return res.status(400).json({ message: 'query is required' });
    }
    const result = await retrieveRagContext({ query, top_k, semantic_weight });
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function vectorUpsert(req, res, next) {
  try {
    const { vector_id, source } = req.body || {};
    if (!vector_id || !source) {
      return res.status(400).json({ message: 'vector_id and source are required' });
    }
    const result = await upsertVector(req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function pipelinePlan(_req, res, next) {
  try {
    const plan = await getPipelinePlan();
    res.json(plan);
  } catch (error) {
    next(error);
  }
}

async function pipelineRun(req, res, next) {
  try {
    const result = await runPipeline(req.body || {});
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function debugDSA(req, res, next) {
  try {
    const { code, language, problem, testOutput } = req.body || {};
    if (!code || !problem) {
      return res.status(400).json({ message: 'code and problem are required' });
    }
    const result = await getDSADebugHint({ code, language, problem, testOutput });
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function transcribeUserAudio(req, res, next) {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({ message: 'No audio file uploaded.' });
    }
    const text = await transcribeAudio(req.file.buffer, req.file.mimetype);
    res.json({ text });
  } catch (error) {
    next(error);
  }
}

module.exports = {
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
};
