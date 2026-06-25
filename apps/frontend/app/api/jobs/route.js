import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET() {
  try {
    const jobs = await prisma.jobPosting.findMany({
      include: {
        applications: {
          select: { id: true, userId: true, status: true, createdAt: true },
        },
      },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json({ jobs });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const newJob = await prisma.jobPosting.create({
      data: {
        title: body.title,
        department: body.department,
        description: body.description,
        requiredSkills: body.requiredSkills || [],
        location: body.location || 'Remote',
        salaryRange: body.salaryRange || null,
        salaryCurrency: body.salaryCurrency || 'USD',
        status: body.status || 'OPEN',
      },
      include: {
        applications: {
          select: { id: true, userId: true, status: true, createdAt: true },
        },
      },
    });
    return NextResponse.json({ job: newJob }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create job' }, { status: 500 });
  }
}
