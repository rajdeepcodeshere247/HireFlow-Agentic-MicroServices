const { listInterviews, getInterviewById, createInterview, updateInterview, submitFeedback } = require('../services/interviewService');

async function fetchInterviews(req, res, next) {
  try {
    const interviews = await listInterviews(req.query);
    res.json({ interviews });
  } catch (error) {
    next(error);
  }
}

async function fetchInterviewById(req, res, next) {
  try {
    const interview = await getInterviewById(req.params.id);
    if (!interview) return res.status(404).json({ message: 'Interview not found' });
    res.json(interview);
  } catch (error) {
    next(error);
  }
}

async function addInterview(req, res, next) {
  try {
    const { title, scheduledAt, candidateId, interviewerId } = req.body;
    if (!title || !scheduledAt || !candidateId || !interviewerId) {
      return res.status(400).json({ message: 'title, scheduledAt, candidateId, and interviewerId are required' });
    }
    const interview = await createInterview(req.body);
    res.status(201).json(interview);
  } catch (error) {
    next(error);
  }
}

async function patchInterview(req, res, next) {
  try {
    const interview = await updateInterview(req.params.id, req.body);
    res.json(interview);
  } catch (error) {
    next(error);
  }
}

async function addFeedback(req, res, next) {
  try {
    const { rating, verdict, comments } = req.body;
    if (!rating || !verdict || !comments) {
      return res.status(400).json({ message: 'rating, verdict, and comments are required' });
    }
    const feedback = await submitFeedback(req.params.id, req.body);
    res.json(feedback);
  } catch (error) {
    next(error);
  }
}

module.exports = { fetchInterviews, fetchInterviewById, addInterview, patchInterview, addFeedback };
