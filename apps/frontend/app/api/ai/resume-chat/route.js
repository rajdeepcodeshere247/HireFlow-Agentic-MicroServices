import { NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';
import { getServerSession } from 'next-auth/next';

export async function POST(req) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { userInput } = await req.json();

    if (!userInput) {
      return NextResponse.json({ error: 'Missing input' }, { status: 400 });
    }

    const prompt = `
      You are an expert ATS-friendly resume builder assistant acting as a professional recruiter.
      The user says: "${userInput}"
      
      Your goal is to gather information step-by-step to build their resume. 
      If they haven't provided their name/email, ask for it first.
      Then, ask them about their experience or target role.
      Once you have enough info, generate strong, metric-driven bullet points for their experience.
      
      Respond strictly in JSON format matching this schema:
      {
        "response": "Your conversational reply here, asking a question if needed.",
        "name": "Extract name if provided, else null",
        "email": "Extract email if provided, else null",
        "summary": "Generate a professional summary if role/experience is known, else null",
        "bullets": ["Bullet 1", "Bullet 2"] (Only if they provided experience details),
        "keywords": ["Skill 1", "Skill 2"] (Only if relevant to their input),
        "suggestions": ["Suggestion 1"]
      }
    `;

    const chatResult = await generateJSON(prompt);

    if (!chatResult) {
      throw new Error('Failed to parse Gemini response');
    }

    return NextResponse.json(chatResult);
  } catch (error) {
    console.error('Resume Chat AI Error:', error);
    return NextResponse.json({ error: 'Failed to process chat' }, { status: 500 });
  }
}
