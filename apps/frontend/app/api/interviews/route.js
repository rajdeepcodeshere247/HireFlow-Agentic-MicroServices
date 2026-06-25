import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth/next';

const prisma = new PrismaClient();

export async function GET(req) {
  try {
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    let where = {};
    if (session.user.role === 'CANDIDATE') where.candidateId = session.user.id;
    else if (session.user.role === 'RECRUITER') where.interviewerId = session.user.id;

    const interviews = await prisma.interview.findMany({
      where,
      include: {
        candidate: true,
        interviewer: true,
        feedback: true
      },
      orderBy: { scheduledAt: 'desc' }
    });

    return NextResponse.json({ interviews });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch interviews' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const newInterview = await prisma.interview.create({
      data: {
        candidateId: body.candidateId,
        interviewerId: body.interviewerId,
        scheduledAt: new Date(body.scheduledAt),
        status: 'SCHEDULED',
        roomId: `room-${Date.now()}`
      },
      include: { candidate: true }
    });
    return NextResponse.json({ interview: newInterview });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to schedule interview' }, { status: 500 });
  }
}
