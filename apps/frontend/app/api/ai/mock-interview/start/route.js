import { NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';
import { getServerSession } from 'next-auth/next';

export async function POST(req) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { roleFocus, level, interviewType, count } = await req.json();

    const prompt = `
      You are an expert technical interviewer.
      Generate ${count || 5} mock interview questions for a ${level} ${roleFocus} position.
      The interview type is ${interviewType}.
      
      Respond strictly in JSON format matching this schema:
      {
        "questions": [
          {
            "category": "e.g., Technical, System Design, Behavioral",
            "difficulty": "e.g., Medium, Hard",
            "question": "The interview question itself",
            "hints": ["Hint 1", "Hint 2"]
          }
        ],
        "sessionTips": ["Tip 1", "Tip 2"]
      }
    `;

    const result = await generateJSON(prompt);

    if (!result || !result.questions) {
      throw new Error('Failed to generate questions');
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Generate Questions AI Error:', error);
    return NextResponse.json({ error: 'Failed to start session' }, { status: 500 });
  }
}
