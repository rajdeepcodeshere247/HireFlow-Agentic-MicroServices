const { listCandidates, getCandidateById, createCandidate } = require('../services/candidateService');

async function fetchCandidates(_req, res, next) {
  try {
    const candidates = await listCandidates();
    res.json({ candidates });
  } catch (error) {
    next(error);
  }
}

async function fetchCandidateById(req, res, next) {
  try {
    const candidate = await getCandidateById(req.params.id);
    if (!candidate) return res.status(404).json({ message: 'Candidate not found' });
    res.json(candidate);
  } catch (error) {
    next(error);
  }
}

async function addCandidate(req, res, next) {
  try {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ message: 'name and email are required' });
    const candidate = await createCandidate(req.body);
    res.status(201).json(candidate);
  } catch (error) {
    next(error);
  }
}

module.exports = { fetchCandidates, fetchCandidateById, addCandidate };
