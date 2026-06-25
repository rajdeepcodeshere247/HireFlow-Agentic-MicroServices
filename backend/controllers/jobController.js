const { listJobs, getJobById, createJob, updateJob, applyToJob } = require('../services/jobService');

async function fetchJobs(req, res, next) {
  try {
    const jobs = await listJobs(req.query);
    res.json({ jobs });
  } catch (error) {
    next(error);
  }
}

async function fetchJobById(req, res, next) {
  try {
    const job = await getJobById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (error) {
    next(error);
  }
}

async function addJob(req, res, next) {
  try {
    const job = await createJob(req.body);
    res.status(201).json(job);
  } catch (error) {
    next(error);
  }
}

async function patchJob(req, res, next) {
  try {
    const job = await updateJob(req.params.id, req.body);
    res.json(job);
  } catch (error) {
    next(error);
  }
}

async function applyJob(req, res, next) {
  try {
    const { userId, email } = req.body;
    let actualUserId = userId;
    
    // Fallback if frontend sends email instead of userId (e.g. session missing ID)
    if (!actualUserId && email) {
       const { PrismaClient } = require('@prisma/client');
       const prisma = new PrismaClient();
       const u = await prisma.user.findUnique({ where: { email } });
       if (u) actualUserId = u.id;
    }

    if (!actualUserId) return res.status(400).json({ message: 'userId is required. Please ensure you are logged in correctly.' });
    
    const result = await applyToJob(req.params.id, actualUserId);
    if (result.alreadyApplied) {
      return res.status(409).json({ message: 'Already applied', application: result.application });
    }
    res.status(201).json(result.application);
  } catch (error) {
    next(error);
  }
}

module.exports = { fetchJobs, fetchJobById, addJob, patchJob, applyJob };
