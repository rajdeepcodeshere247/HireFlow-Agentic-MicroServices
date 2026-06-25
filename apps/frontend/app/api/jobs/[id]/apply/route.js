import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req, { params }) {
  try {
    const body = await req.json();
    let userId = body.userId;

    if (!userId && body.email) {
      const user = await prisma.user.findUnique({ where: { email: body.email } });
      userId = user?.id;
    }

    if (!userId) {
      return NextResponse.json({ message: 'userId is required. Please sign in again.' }, { status: 400 });
    }

    const existing = await prisma.application.findUnique({
      where: { jobId_userId: { jobId: params.id, userId } },
    });

    if (existing) {
      return NextResponse.json({ message: 'Already applied', application: existing }, { status: 409 });
    }

    const application = await prisma.application.create({
      data: { jobId: params.id, userId },
      select: { id: true, jobId: true, userId: true, status: true, createdAt: true },
    });

    return NextResponse.json({ application }, { status: 201 });
  } catch (error) {
    if (error.code === 'P2002') {
      return NextResponse.json({ message: 'Already applied' }, { status: 409 });
    }

    if (error.code === 'P2025') {
      return NextResponse.json({ message: 'Job or user not found' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Failed to apply' }, { status: 500 });
  }
}
