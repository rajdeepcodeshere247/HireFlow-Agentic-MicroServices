const { listResumes, getResumeById, createResume, updateResume, generateResumeContent, optimizeResume } = require('../services/resumeService');

async function fetchResumes(req, res, next) {
  try {
    const resumes = await listResumes(req.query.userId);
    res.json({ resumes });
  } catch (error) {
    next(error);
  }
}

async function fetchResumeById(req, res, next) {
  try {
    const resume = await getResumeById(req.params.id);
    if (!resume) return res.status(404).json({ message: 'Resume not found' });
    res.json(resume);
  } catch (error) {
    next(error);
  }
}

async function addResume(req, res, next) {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ message: 'userId is required' });
    const resume = await createResume(req.body);
    res.status(201).json(resume);
  } catch (error) {
    next(error);
  }
}

async function patchResume(req, res, next) {
  try {
    const resume = await updateResume(req.params.id, req.body);
    res.json(resume);
  } catch (error) {
    next(error);
  }
}

async function aiGenerate(req, res, next) {
  try {
    const { userInput, currentResume } = req.body;
    if (!userInput) return res.status(400).json({ message: 'userInput is required' });
    const result = await generateResumeContent(userInput, currentResume || {});
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function aiOptimize(req, res, next) {
  try {
    const { resumeContent, targetRole } = req.body;
    if (!resumeContent || !targetRole) {
      return res.status(400).json({ message: 'resumeContent and targetRole are required' });
    }
    const result = await optimizeResume(resumeContent, targetRole);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = { fetchResumes, fetchResumeById, addResume, patchResume, aiGenerate, aiOptimize };
