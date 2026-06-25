import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { getServerSession } from 'next-auth/next';

const prisma = new PrismaClient();

export const dynamic = 'force-dynamic';

export async function GET(req) {
  try {
    const session = await getServerSession();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const candidateCount = await prisma.user.count({ where: { role: 'CANDIDATE' } });
    const openJobs = await prisma.jobPosting.count();
    
    // Calculate interviews this week
    const today = new Date();
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay()));
    const endOfWeek = new Date(today.setDate(today.getDate() - today.getDay() + 6));
    
    const interviewsThisWeek = await prisma.interview.count({
      where: {
        scheduledAt: { gte: startOfWeek, lte: endOfWeek }
      }
    });

    const completedInterviews = await prisma.interview.count({ where: { status: 'COMPLETED' } });
    const mockSessionCount = await prisma.mockInterviewSession.count();
    const resumeCount = await prisma.resume.count();
    const applicationCount = await prisma.application.count();

    const upcomingInterviews = await prisma.interview.findMany({
      where: { status: 'SCHEDULED', scheduledAt: { gte: new Date() } },
      orderBy: { scheduledAt: 'asc' },
      take: 5,
      include: { candidate: true }
    });

    const recentCompletedInterviews = await prisma.interview.findMany({
      where: { status: 'COMPLETED' },
      orderBy: { scheduledAt: 'desc' },
      take: 5,
      include: { candidate: true, feedback: true }
    });

    return NextResponse.json({
      candidateCount,
      interviewsThisWeek,
      openJobs,
      resumeCount,
      completedInterviews,
      hireRate: 68, // Placeholder
      mockSessionCount,
      applicationCount,
      upcomingInterviews,
      recentCompletedInterviews
    });
  } catch (error) {
    console.error('Dashboard Error:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard data' }, { status: 500 });
  }
}
