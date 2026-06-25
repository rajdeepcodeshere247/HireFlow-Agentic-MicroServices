import { NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';
import { getServerSession } from 'next-auth/next';

export async function POST(req) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { question, answer, jobRole } = await req.json();

    if (!question || !answer) {
      return NextResponse.json({ error: 'Missing question or answer' }, { status: 400 });
    }

    const prompt = `
      You are an expert technical interviewer for the role of ${jobRole || 'Software Engineer'}.
      The candidate was asked the following question:
      "${question}"
      
      The candidate provided the following answer:
      "${answer}"
      
      Evaluate the candidate's answer based on technical accuracy, clarity, and completeness.
      Provide a confidence score from 0 to 100.
      Provide detailed constructive feedback on what they did well and what they missed.
      
      Respond strictly in JSON format matching this schema:
      {
        "score": 85,
        "feedback": "Your detailed feedback here.",
        "keyMisses": ["Missed point 1", "Missed point 2"]
      }
    `;

    const evaluation = await generateJSON(prompt);

    if (!evaluation) {
      throw new Error('Failed to parse Gemini response');
    }

    return NextResponse.json(evaluation);
  } catch (error) {
    console.error('Mock Interview AI Error:', error);
    return NextResponse.json({ error: 'Failed to evaluate answer' }, { status: 500 });
  }
}
