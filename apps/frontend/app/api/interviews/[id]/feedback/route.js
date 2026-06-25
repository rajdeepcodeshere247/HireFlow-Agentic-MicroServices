import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req, { params }) {
  try {
    const feedback = await prisma.feedback.findUnique({
      where: { interviewId: params.id }
    });
    return NextResponse.json({ feedback });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch feedback' }, { status: 500 });
  }
}

export async function POST(req, { params }) {
  try {
    const body = await req.json();
    const feedback = await prisma.feedback.upsert({
      where: { interviewId: params.id },
      update: { rating: body.rating, comments: body.comments },
      create: { interviewId: params.id, rating: body.rating, comments: body.comments }
    });
    
    // Also mark interview as COMPLETED
    await prisma.interview.update({
      where: { id: params.id },
      data: { status: 'COMPLETED' }
    });

    return NextResponse.json({ feedback });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit feedback' }, { status: 500 });
  }
}
