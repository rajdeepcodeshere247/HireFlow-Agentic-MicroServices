const env = require('../config/env');

const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * Generate text from a prompt using Gemini
 * @param {string} prompt
 * @returns {Promise<string>}
 */
async function generateText(prompt, isJson = false) {
  const geminiKeys = env.geminiApiKeys || [];

  for (let i = 0; i < geminiKeys.length; i++) {
    try {
      const genAI = new GoogleGenerativeAI(geminiKeys[i]);
      const model = genAI.getGenerativeModel({ 
        model: 'gemini-2.5-flash',
        generationConfig: isJson ? { responseMimeType: "application/json" } : undefined
      });
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (err) {
      console.warn(`[Gemini Engine] Key ${i + 1}/${geminiKeys.length} error: ${err.message}`);
    }
  }

  console.error('[Gemini Engine] CRITICAL: All Gemini API keys have failed.');
  return null;
}

/**
 * Generate structured JSON from a prompt using Gemini
 * @param {string} prompt - Must instruct to return JSON
 * @returns {Promise<object|null>}
 */
async function generateJSON(prompt) {
  const text = await generateText(prompt, true);
  if (!text) return null;

  try {
    // Strip markdown code fences if present
    const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
    return JSON.parse(cleaned);
  } catch (err) {
    console.error('Gemini JSON parse error:', err.message);
    return null;
  }
}

module.exports = { generateText, generateJSON };

