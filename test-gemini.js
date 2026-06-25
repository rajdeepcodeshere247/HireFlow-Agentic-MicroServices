const { generateJSON, generateText } = require('./backend/utils/gemini');
(async () => {
  const result = await generateText('Hello! Just return the word YES.');
  console.log('Result:', result);
  const jsonResult = await generateJSON('Return JSON { "status": "ok" }');
  console.log('JSON:', jsonResult);
})();
