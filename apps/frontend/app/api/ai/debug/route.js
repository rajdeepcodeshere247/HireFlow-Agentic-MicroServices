import { NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';
import { getServerSession } from 'next-auth/next';

export async function POST(req) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { code, language, problem, testOutput } = await req.json();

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
      
      Analyze their code and the error. Provide a helpful, personalized hint to guide them towards the correct solution WITHOUT giving away the exact code. Be encouraging. Focus on logical flaws, syntax errors, or edge cases they might have missed.
      
      Respond STRICTLY in JSON format matching this schema:
      {
        "hint": "Your supportive, personalized hint explaining what went wrong and where to look",
        "conceptToReview": "Name of a single concept they should brush up on (e.g., 'Array Bounds', 'Hash Maps', 'Time Complexity')"
      }
    `;

    const result = await generateJSON(prompt);

    return NextResponse.json(result);
  } catch (error) {
    console.error('Debug AI Error:', error);
    return NextResponse.json({ error: 'Failed to generate hint' }, { status: 500 });
  }
}
