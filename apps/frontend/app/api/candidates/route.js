import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth/next';

const prisma = new PrismaClient();

export async function GET(req) {
  try {
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const candidates = await prisma.user.findMany({
      where: { role: 'CANDIDATE' },
      include: {
        resumes: true,
        interviewsAsCandidate: {
          include: { feedback: true }
        }
      }
    });

    return NextResponse.json({ candidates });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch candidates' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const newCandidate = await prisma.user.create({
      data: {
        name: body.name,
        email: body.email,
        role: 'CANDIDATE',
        targetRole: body.targetRole || 'Software Engineer'
      }
    });
    return NextResponse.json({ candidate: newCandidate });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add candidate' }, { status: 500 });
  }
}
