import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req) {
  try {
    const session = await getServerSession();
    if (!session || !session.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { role } = await req.json();
    if (!['CANDIDATE', 'RECRUITER'].includes(role)) {
      return NextResponse.json({ error: 'Invalid role' }, { status: 400 });
    }

    // Update user role in DB, and set targetRole to indicate they've completed onboarding
    await prisma.user.update({
      where: { email: session.user.email },
      data: { role, targetRole: role },
    });

    return NextResponse.json({ success: true, role });
  } catch (error) {
    console.error('Role Update Error:', error);
    return NextResponse.json({ error: 'Failed to update role' }, { status: 500 });
  }
}
