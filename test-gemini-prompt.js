const { generateJSON, generateText } = require('./backend/utils/gemini');

(async () => {
  const prompt = `You are a professional resume writer. Based on the following information from the user, generate structured resume content.

Target Role: Software Engineer
Current Input: I worked at Google for 5 years as a backend engineer.

Return a JSON object with this exact structure:
{
  "bullets": ["3-5 impactful bullet points for the experience"],
  "suggestions": ["2-3 actionable suggestions to improve the resume"],
  "keywords": ["3-5 relevant ATS keywords based on the target role and input"],
  "response": "A conversational and encouraging message (2-3 sentences) acknowledging their input and suggesting what they should add next."
}

Return ONLY valid JSON, no markdown.`;

  const text = await generateText(prompt);
  console.log("RAW TEXT RESPONSE:");
  console.log(text);

  try {
    const cleaned = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
    const parsed = JSON.parse(cleaned);
    console.log("\nPARSED SUCCESSFULLY");
  } catch (err) {
    console.log("\nPARSE ERROR:", err.message);
  }
})();
