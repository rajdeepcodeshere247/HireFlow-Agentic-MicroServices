import { PrismaClient, Role } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const candidate = await prisma.user.upsert({
    where: { email: 'candidate@hireflow.dev' },
    update: { targetRole: 'Product Designer' },
    create: {
      email: 'candidate@hireflow.dev',
      name: 'Avery Johnson',
      role: Role.CANDIDATE,
      targetRole: 'Product Designer'
    }
  });

  const interviewer = await prisma.user.upsert({
    where: { email: 'interviewer@hireflow.dev' },
    update: {},
    create: { email: 'interviewer@hireflow.dev', name: 'Noah Patel', role: Role.INTERVIEWER }
  });

  await prisma.jobPosting.upsert({
    where: { id: 'seed-job-product-designer' },
    update: {},
    create: {
      id: 'seed-job-product-designer',
      title: 'Product Designer',
      department: 'Product',
      description: 'Design user experiences for hiring workflows.',
      requiredSkills: ['Design systems', 'Figma', 'Accessibility', 'Collaboration']
    }
  });

  await prisma.interview.upsert({
    where: { roomId: 'seed-room-1' },
    update: { status: 'Final round' },
    create: {
      candidateId: candidate.id,
      interviewerId: interviewer.id,
      scheduledAt: new Date(),
      status: 'Final round',
      roomId: 'seed-room-1'
    }
  });
}

main().finally(async () => {
  await prisma.$disconnect();
});
