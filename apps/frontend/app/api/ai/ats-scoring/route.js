import { NextResponse } from 'next/server';
import { generateJSON } from '@/lib/gemini';
import { getServerSession } from 'next-auth/next';

export async function POST(req) {
  try {
    const session = await getServerSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { resumeText, jobDescription } = await req.json();

    if (!resumeText || !jobDescription) {
      return NextResponse.json({ error: 'Missing resume or job description' }, { status: 400 });
    }

    const prompt = `
      You are an expert Applicant Tracking System (ATS).
      Your task is to evaluate a candidate's resume against a job description.
      
      Job Description:
      "${jobDescription}"
      
      Candidate Resume:
      "${resumeText}"
      
      Evaluate the resume and provide:
      1. A match score from 0 to 100.
      2. A brief summary of why they are a good or bad fit.
      3. A list of key missing skills or keywords from the job description that the resume lacks.
      4. A list of matching skills.
      
      Respond strictly in JSON format matching this schema:
      {
        "score": 85,
        "summary": "The candidate has strong React experience but lacks Python skills.",
        "missingSkills": ["Python", "AWS", "Docker"],
        "matchingSkills": ["React", "JavaScript", "Node.js"]
      }
    `;

    const atsResult = await generateJSON(prompt);

    if (!atsResult) {
      throw new Error('Failed to parse Gemini response');
    }

    return NextResponse.json(atsResult);
  } catch (error) {
    console.error('ATS Scoring AI Error:', error);
    return NextResponse.json({ error: 'Failed to score resume' }, { status: 500 });
  }
}
