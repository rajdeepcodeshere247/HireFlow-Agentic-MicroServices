const prisma = require('../utils/prisma');
const { generateJSON } = require('../utils/gemini');
const { safeFetchJson } = require('../utils/http');
const env = require('../config/env');

/**
 * ATS Resume Scoring — tries Python microservice first, falls back to Gemini, then to local logic
 */
async function getAtsScore({ resumeText, targetRole }) {
  // 1) Try Python ATS microservice
  const remote = await safeFetchJson(`${env.atsScoringUrl}/score`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resumeText, targetRole }),
  });
  if (remote && remote.score !== undefined) {
    return { ...remote, source: 'ats-microservice' };
  }

  // 2) Try Gemini AI
  const aiResult = await generateJSON(`You are an ATS (Applicant Tracking System) scanner.

Resume Text: "${resumeText}"
Target Role: "${targetRole}"

Analyze this resume for ATS compatibility and return JSON:
{
  "score": <number 0-100>,
  "summary": "<one-line assessment>",
  "matchedKeywords": ["keyword1", "keyword2"],
  "missingKeywords": ["missing1", "missing2"],
  "suggestions": ["actionable suggestion 1", "suggestion 2"],
  "categoryScores": {
    "keywordDensity": <0-100>,
    "formattingFit": <0-100>,
    "actionVerbs": <0-100>,
    "relevance": <0-100>
  }
}
Return ONLY valid JSON.`);

  if (aiResult) {
    return { ...aiResult, source: 'gemini-ai' };
  }

  // 3) Local fallback
  return localAtsScore(resumeText, targetRole);
}

function localAtsScore(resumeText, targetRole) {
  const text = resumeText.toLowerCase();
  const roleKeywords = {
    'frontend engineer': ['react', 'javascript', 'typescript', 'css', 'html', 'next.js', 'webpack', 'testing', 'api', 'responsive'],
    'backend engineer': ['node.js', 'express', 'postgresql', 'docker', 'kubernetes', 'rest', 'api', 'microservices', 'sql', 'redis'],
    'product designer': ['figma', 'design systems', 'user research', 'prototyping', 'accessibility', 'wireframes', 'ux', 'ui', 'interaction design'],
    'data analyst': ['sql', 'python', 'tableau', 'statistics', 'a/b testing', 'data modeling', 'analytics', 'visualization', 'excel'],
    'devops engineer': ['docker', 'kubernetes', 'terraform', 'aws', 'ci/cd', 'monitoring', 'linux', 'jenkins', 'ansible', 'cloud'],
  };

  const keywords = roleKeywords[targetRole.toLowerCase()] || ['leadership', 'teamwork', 'communication', 'problem-solving', 'technical'];
  const matched = keywords.filter((kw) => text.includes(kw));
  const missing = keywords.filter((kw) => !text.includes(kw));
  const score = Math.min(98, Math.round(40 + (matched.length / keywords.length) * 58));

  return {
    score,
    summary: score >= 80 ? 'Strong match' : score >= 60 ? 'Moderate match' : 'Needs improvement',
    matchedKeywords: matched,
    missingKeywords: missing,
    suggestions: missing.slice(0, 3).map((kw) => `Consider adding "${kw}" to improve your ATS score.`),
    categoryScores: {
      keywordDensity: Math.min(100, Math.round(matched.length * 12)),
      formattingFit: 85,
      actionVerbs: text.includes('led') || text.includes('built') || text.includes('improved') ? 90 : 65,
      relevance: score,
    },
    source: 'backend-fallback',
  };
}

/**
 * Transcribe Audio using Gemini API
 */
async function transcribeAudio(audioBuffer, mimetype) {
  const keys = env.geminiApiKeys || [];
  if (keys.length === 0) throw new Error('No Gemini API keys configured for transcription.');

  const { GoogleGenerativeAI } = require('@google/generative-ai');

  for (let i = 0; i < keys.length; i++) {
    try {
      const genAI = new GoogleGenerativeAI(keys[i]);
      const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
      
      const audioPart = {
        inlineData: {
          data: audioBuffer.toString("base64"),
          mimeType: mimetype || 'audio/webm'
        }
      };

      const result = await model.generateContent([
        audioPart,
        "Transcribe this interview audio file to text exactly as spoken. Return only the transcription without any labels or metadata."
      ]);
      
      return result.response.text() || '';
    } catch (err) {
      console.warn(`[Gemini Whisper Engine] Key ${i + 1}/${keys.length} error: ${err.message}`);
    }
  }

  throw new Error('All Gemini API keys exhausted for audio transcription.');
}


/**
 * Mock Interview — generates questions via Gemini or Python microservice
 */
async function createMockInterviewSession(payload) {
  const { roleFocus, level, interviewType } = payload;

  // 1) Try Python microservice
  const remote = await safeFetchJson(`${env.mockInterviewUrl}/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ roleFocus, level, interviewType }),
  });
  if (remote && remote.questions) {
    return { ...remote, source: 'mock-interview-microservice' };
  }

  const randomSeed = Math.random().toString(36).substring(7) + Date.now().toString();
  // 2) Try Gemini AI
  const aiResult = await generateJSON(`You are a technical interviewer. Generate interview questions.

Randomness Seed: ${randomSeed} - Use this seed to ensure entirely different and highly diverse questions from previous sessions. Pick from a wide, obscure, or highly specific variety of problems to avoid repetition. DO NOT use standard cliché questions.

Role: ${roleFocus || 'Software Engineer'}
Level: ${level || 'Mid-Level'}
Interview Type: ${interviewType || 'Technical'}

Return a JSON object:
{
  "questions": [
    {"id": 1, "question": "question text", "category": "Technical/Behavioral/System Design", "difficulty": "Easy/Medium/Hard", "hints": ["hint1"]},
    {"id": 2, "question": "question text", "category": "...", "difficulty": "...", "hints": ["hint1"]},
    {"id": 3, "question": "question text", "category": "...", "difficulty": "...", "hints": ["hint1"]},
    {"id": 4, "question": "question text", "category": "...", "difficulty": "...", "hints": ["hint1"]},
    {"id": 5, "question": "question text", "category": "...", "difficulty": "...", "hints": ["hint1"]}
  ],
  "sessionTips": ["tip for the candidate 1", "tip 2"]
}

Make questions highly varied, unique, realistic, and relevant to the role and level. Include a mix of difficulties.
CRITICAL: If the Interview Type is "Technical" or "Technical + Behavioral", you MUST include at least ONE "Data Structures and Algorithms" (DSA) question (e.g., LeetCode style question).
Return ONLY valid JSON.`);

  if (aiResult) {
    return { ...aiResult, source: 'gemini-ai' };
  }

  // 3) Fallback
  return {
    questions: [
      { id: 1, question: `Tell me about your experience as a ${roleFocus || 'developer'}.`, category: 'Behavioral', difficulty: 'Easy', hints: ['Focus on recent projects'] },
      { id: 2, question: 'Describe a challenging technical problem you solved recently.', category: 'Technical', difficulty: 'Medium', hints: ['Use the STAR method'] },
      { id: 3, question: 'How would you design a scalable notification system?', category: 'System Design', difficulty: 'Hard', hints: ['Consider message queues and pub/sub'] },
      { id: 4, question: 'What is your approach to code reviews?', category: 'Behavioral', difficulty: 'Easy', hints: ['Mention constructive feedback'] },
      { id: 5, question: 'Explain the trade-offs between SQL and NoSQL databases.', category: 'Technical', difficulty: 'Medium', hints: ['Consider consistency, scalability, and query patterns'] },
    ],
    sessionTips: ['Take your time to think before answering.', 'Use specific examples from your experience.'],
    source: 'backend-fallback',
  };
}

/**
 * Evaluate a mock interview answer using AI
 */
async function evaluateAnswer({ question, answer, roleFocus }) {
  const aiResult = await generateJSON(`You are a technical interviewer evaluating a candidate's answer.

Question: "${question}"
Candidate's Answer: "${answer}"
Role: ${roleFocus || 'Software Engineer'}

Evaluate the answer and return JSON:
{
  "communicationScore": <0-10>,
  "logicScore": <0-10>,
  "toThePointScore": <0-10>,
  "score": <0-100>,
  "feedback": "detailed constructive feedback. EXPLICITLY quote any wrong words, incorrect concepts, or misconceptions the candidate used and explain why they are wrong. Formatted using rich Markdown. DO NOT indent bullet points with 4 spaces (it breaks markdown). MUST USE NEWLINES (\\n) before and after every bullet point!",
  "strengths": ["strength 1", "strength 2"],
  "improvements": ["Point out exact wrong words/concepts used", "specific area to improve 2"],
  "sampleAnswer": "the correct or ideal answer outline, formatted using rich Markdown. DO NOT indent bullet points. MUST USE NEWLINES (\\n) for lists!"
}
Return ONLY valid JSON.`);

  if (aiResult) {
    return { ...aiResult, source: 'gemini-ai' };
  }

  return {
    score: 70,
    feedback: 'Your answer covered the basics. Try to include more specific examples and quantify your impact.',
    strengths: ['Clear communication', 'Relevant experience mentioned'],
    improvements: ['Add specific metrics', 'Elaborate on technical details'],
    sampleAnswer: 'A strong answer would include specific examples, metrics, and a clear structure using the STAR method.',
    source: 'backend-fallback',
  };
}

/**
 * Save a completed mock interview session to the database
 */
async function saveMockSession(data) {
  return prisma.mockInterviewSession.create({
    data: {
      userId: data.userId,
      roleFocus: data.roleFocus,
      level: data.level,
      interviewType: data.interviewType,
      questions: data.questions || [],
      answers: data.answers || [],
      overallScore: data.overallScore || 0,
      feedback: data.feedback || '',
      status: data.status || 'COMPLETED',
    },
  });
}

async function listMockSessions(userId) {
  const where = {};
  if (userId) where.userId = userId;

  return prisma.mockInterviewSession.findMany({
    where,
    orderBy: { createdAt: 'desc' },
    include: {
      user: { select: { id: true, name: true } },
    },
  });
}

async function getJobRecommendations({ resumeSkills = [], resumeText = '' }) {
  const jobs = await prisma.jobPosting.findMany({
    orderBy: { createdAt: 'desc' },
    take: 20,
  });

  const remote = await safeFetchJson(`${env.jobRecommenderUrl}/recommend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ resumeSkills, resumeText, jobs }),
  });
  if (remote && Array.isArray(remote.recommendations)) {
    return { ...remote, jobsAnalyzed: jobs.length };
  }

  const normalizedSkills = new Set(resumeSkills.map((skill) => String(skill).toLowerCase()));
  const recommendations = jobs
    .map((job) => {
      const matchedSkills = job.requiredSkills.filter((skill) => {
        const normalized = String(skill).toLowerCase();
        return normalizedSkills.has(normalized) || resumeText.toLowerCase().includes(normalized);
      });

      return {
        jobId: job.id,
        jobTitle: job.title,
        matchScore: Math.round((matchedSkills.length / Math.max(job.requiredSkills.length, 1)) * 100),
        matchedSkills,
        missingSkills: job.requiredSkills.filter((skill) => !matchedSkills.includes(skill)).slice(0, 5),
        reason: matchedSkills.length
          ? `Matched ${matchedSkills.length} of ${job.requiredSkills.length} required skills`
          : 'No direct skill overlap detected',
      };
    })
    .sort((a, b) => b.matchScore - a.matchScore);

  return {
    recommendations,
    source: 'backend-fallback',
    jobsAnalyzed: jobs.length,
  };
}

async function retrieveRagContext(payload) {
  const remote = await safeFetchJson(`${env.ragEngineUrl}/v1/retrieve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (remote) {
    return remote;
  }

  return {
    service: 'rag-engine',
    strategy: 'fallback-keyword',
    query: payload.query,
    weights: {
      semantic: payload.semantic_weight || 0.7,
      keyword: Number((1 - (payload.semantic_weight || 0.7)).toFixed(2)),
    },
    chunks: [],
    prompt_context: 'RAG engine unavailable, returning empty context.',
  };
}

async function upsertVector(payload) {
  const remote = await safeFetchJson(`${env.vectorDbUrl}/v1/upsert`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (remote) {
    return remote;
  }

  return {
    service: 'vector-db-hub',
    vector_id: payload.vector_id,
    source: payload.source,
    embedding_model: payload.embedding_model || 'local-fallback',
    dimension: payload.dimension || 0,
    replication: 'local fallback only',
  };
}

async function getPipelinePlan() {
  const remote = await safeFetchJson(`${env.aiOrchestratorUrl}/v1/pipeline/plan`);
  if (remote) {
    return remote;
  }

  return {
    platform: 'HireFlow AI',
    workflow: [
      'Resume and job description are normalized',
      'Embeddings are written to the vector layer',
      'RAG retrieves relevant hiring context',
      'Scoring and interview intelligence are computed',
    ],
    service_map: {
      ats: env.atsScoringUrl,
      mockInterview: env.mockInterviewUrl,
      jobRecommender: env.jobRecommenderUrl,
      rag: env.ragEngineUrl,
      vectorDb: env.vectorDbUrl,
    },
  };
}

async function runPipeline(payload) {
  const remote = await safeFetchJson(`${env.aiOrchestratorUrl}/v1/pipeline/run`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (remote) {
    return remote;
  }

  return {
    candidate_id: payload.candidate_id,
    role_id: payload.role_id,
    execution: {
      ats: { status: 'available', target: env.atsScoringUrl },
      mockInterview: { status: 'available', target: env.mockInterviewUrl },
      recommendation: { status: 'available', target: env.jobRecommenderUrl },
      rag: { status: 'available', target: env.ragEngineUrl },
      vectorDb: { status: 'available', target: env.vectorDbUrl },
    },
    next: 'Wire async task queues for long-running production execution.',
  };
}

/**
 * DSA Debugger - Analyzes code and output to provide detailed hints
 */
async function getDSADebugHint({ code, language, problem, testOutput }) {
  const prompt = `
    You are an expert DSA instructor and technical interviewer.
    A student is trying to solve the following problem:
    "${problem}"
    
    They wrote this code in ${language}:
    \`\`\`
    ${code}
    \`\`\`
    
    And they got this output/error from the compiler/test cases:
    \`\`\`
    ${testOutput}
    \`\`\`
    
    Help the student in detail if they are not getting the right approach. Tell them exactly what concepts or logic they need to include to pass the test cases in the code engine. Be thorough and specific, explaining why their current approach fails and how to fix it, while still encouraging them.
    
    Respond STRICTLY in JSON format matching this schema:
    {
      "hint": "Your detailed, personalized explanation helping them with the approach and what they must include to pass the test cases.",
      "conceptToReview": "Name of a specific concept they should brush up on (e.g., 'Two Pointers', 'Hash Maps', 'Time Complexity')"
    }
  `;

  const aiResult = await generateJSON(prompt);
  if (aiResult && aiResult.hint) {
    return aiResult;
  }

  return {
    hint: "I couldn't analyze the code right now, but double check your loops and ensure you're handling edge cases like empty arrays or null values.",
    conceptToReview: "Syntax and Edge Cases"
  };
}

module.exports = {
  getAtsScore,
  createMockInterviewSession,
  evaluateAnswer,
  saveMockSession,
  listMockSessions,
  getJobRecommendations,
  transcribeAudio,
  retrieveRagContext,
  upsertVector,
  getPipelinePlan,
  runPipeline,
  getDSADebugHint,
};
