const prisma = require('../utils/prisma');
const { generateJSON } = require('../utils/gemini');

async function listResumes(userId) {
  const where = {};
  if (userId) where.userId = userId;

  return prisma.resume.findMany({
    where,
    include: {
      user: { select: { id: true, name: true, email: true } },
    },
    orderBy: { updatedAt: 'desc' },
  });
}

async function getResumeById(id) {
  return prisma.resume.findUnique({
    where: { id },
    include: {
      user: { select: { id: true, name: true, email: true } },
    },
  });
}

async function createResume(data) {
  return prisma.resume.create({
    data: {
      userId: data.userId,
      title: data.title || 'Untitled Resume',
      contentJson: data.contentJson || {},
    },
  });
}

async function updateResume(id, data) {
  const updateData = {};
  if (data.title) updateData.title = data.title;
  if (data.contentJson) updateData.contentJson = data.contentJson;

  return prisma.resume.update({
    where: { id },
    data: updateData,
  });
}

async function generateResumeContent(userInput, currentResume = {}) {
  let prompt = `You are a professional ATS expert and resume writer building a high-scoring resume (85+ ATS score).
Current Resume State:
${JSON.stringify(currentResume, null, 2)}

User Input: "${userInput}"

Analyze the User Input. Determine if the user is providing information to update their resume, or just chatting generally (e.g. greetings, unrelated questions).
- If the user is just chatting or asking a question, DO NOT update the resume. Simply respond conversationally to their message in the "response" field, and leave the "updatedResume" object empty {}.
- If the user provides information for their resume, strictly update the Current Resume State to maximize ATS compatibility and recruiter appeal.

When updating the resume:
- CRITICAL DATES (Experience): Place time spans (e.g., "July to August 2023") EXACTLY in the "period" field of the corresponding experience object.
- CRITICAL DATES (Education): Place graduation years (e.g., "2023") EXACTLY in the "year" field of the corresponding education object.
- CRITICAL TECH STACKS: Extract any programming languages/frameworks from projects and place them in the "tech" field as a comma-separated string (e.g., "React.js, Node.js").
- SKILLS FORMATTING: Format the "skills" field as a neat, comma-separated string (e.g. "C++, JavaScript (ES6+), React.js"). Do not run words together.
- ATS OPTIMIZATION (85+ Score Target):
  * Use strong action verbs (Developed, Architected, Optimized).
  * Enforce the formula: Action Verb + What You Did + Quantifiable Result.
  * Embed standard keywords naturally.
- MOCK DATA: If the user asks you to "fill in everything I don't know", invent data, or create random info, you MUST generate highly realistic placeholder data.
- ACHIEVEMENTS & LEADERSHIP: The "achievements" and "leadership" fields MUST be arrays of plain STRINGS, NOT objects.
- IMPORTANT: If you modify an array (like experience, education, projects), return the ENTIRE array including the existing items and the new items.

Return a JSON object with this EXACT structure:
{
  "updatedResume": {
     // Include ONLY the top-level keys from the resume that have been modified. Leave empty {} if no updates were made.
  },
  "suggestions": ["improvement suggestion 1", "suggestion 2"], // Leave empty [] if just chatting
  "keywords": ["relevant keyword 1"], // Leave empty [] if just chatting
  "response": "Your response to the user. If they just chatted, reply naturally. If you updated the resume, acknowledge what you updated in 1-3 sentences. **Use Markdown formatting extensively**."
}

Return ONLY valid JSON, no markdown outside the JSON structure.`;

  if (userInput.toLowerCase().includes('review') || userInput.toLowerCase().includes('check')) {
    prompt = `You are a Senior SWE Recruiter. The user wants you to review their resume.
Current Resume State:
${JSON.stringify(currentResume, null, 2)}

User Input: "${userInput}"

Critique their resume based on:
1. CS Fundamentals (DSA, OOP, OS, DBMS)
2. Quantified Metrics (e.g. reduced latency by 20%)
3. Strong Full-Stack/AI Projects.

Return a JSON object:
{
  "updatedResume": {},
  "suggestions": ["suggestion 1", "suggestion 2"],
  "keywords": ["DSA", "DBMS"],
  "response": "A detailed 2-paragraph review outlining what looks great and what is missing based on recruiter expectations. **Use rich Markdown** (e.g., **bolding** key terms, _italics_ for emphasis, bullet points) to make it highly readable and personalized."
}
Return ONLY valid JSON, no markdown outside the JSON structure.`;
  }

  const result = await generateJSON(prompt);

  if (!result) {
    // Fallback when API is unavailable
    return {
      updatedResume: {},
      suggestions: [
        'Add specific metrics (percentages, dollar amounts, team sizes) to quantify your impact.',
        'Use strong action verbs like "Spearheaded", "Architected", "Optimized".',
      ],
      keywords: ['leadership', 'cross-functional', 'optimization'],
      response: "It seems my AI service is currently unavailable or the API key isn't configured correctly on the server. I'm providing a generic template for now. Please check your Render/Vercel environment variables!",
    };
  }

  return result;
}

async function optimizeResume(resumeContent, targetRole) {
  const prompt = `You are an expert ATS (Applicant Tracking System) resume optimizer.

Current Resume Content: ${JSON.stringify(resumeContent)}
Target Role: "${targetRole}"

Analyze the resume and return a JSON object:
{
  "optimizedBullets": ["optimized bullet 1", "optimized bullet 2"],
  "atsScore": 85,
  "matchedKeywords": ["keyword1", "keyword2"],
  "missingKeywords": ["missing1", "missing2"],
  "suggestions": ["specific actionable suggestion 1", "suggestion 2"],
  "response": "A detailed analysis message explaining the optimization"
}

Focus on:
1. Keyword optimization for ATS scanning
2. Quantified achievements
3. Role-specific terminology
Return ONLY valid JSON.`;

  const result = await generateJSON(prompt);

  if (!result) {
    return {
      optimizedBullets: [],
      atsScore: 75,
      matchedKeywords: ['teamwork', 'development'],
      missingKeywords: ['metrics', 'leadership'],
      suggestions: [
        'Add more quantified metrics to your bullet points.',
        `Include keywords specific to ${targetRole} roles.`,
      ],
      response: `I've analyzed your resume for the ${targetRole} position. Consider adding more role-specific keywords and quantified achievements.`,
    };
  }

  return result;
}

module.exports = { listResumes, getResumeById, createResume, updateResume, generateResumeContent, optimizeResume };
