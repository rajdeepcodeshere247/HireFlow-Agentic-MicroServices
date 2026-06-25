import { GoogleGenerativeAI } from '@google/generative-ai';

const getKeys = (prefix) => {
  const keys = Object.keys(process.env)
    .filter(k => k.startsWith(prefix) && k !== prefix && process.env[k])
    .sort()
    .map(k => process.env[k]);
  
  if (keys.length === 0 && process.env[prefix]) {
    keys.push(process.env[prefix]);
  } else if (process.env[prefix] && !keys.includes(process.env[prefix])) {
    keys.push(process.env[prefix]);
  }
  return keys;
};

/**
 * Generate text from a prompt using Gemini
 */
export async function generateText(prompt, isJson = false) {
  const geminiKeys = getKeys('GEMINI_API_KEY');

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
 * Generate structured JSON from a prompt
 */
export async function generateJSON(prompt) {
  const text = await generateText(prompt, true);
  if (!text) return null;
  
  try {
    // Clean up markdown fences
    const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error('Gemini JSON Error:', error.message);
    return null;
  }
}

