const crypto = require('crypto');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

function hashPassword(password, salt = 'hireflow-demo-salt') {
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

async function main() {
  console.log('Seeding HireFlow database...');

  await prisma.notification.deleteMany();
  await prisma.recording.deleteMany();
  await prisma.feedback.deleteMany();
  await prisma.mockInterviewSession.deleteMany();
  await prisma.resume.deleteMany();
  await prisma.application.deleteMany();
  await prisma.interview.deleteMany();
  await prisma.jobPosting.deleteMany();
  await prisma.user.deleteMany();

  const defaultPasswordHash = hashPassword('HireFlow@123');

  const recruiter1 = await prisma.user.create({
    data: {
      email: 'sarah.chen@hireflow.io',
      name: 'Sarah Chen',
      role: 'RECRUITER',
      passwordHash: defaultPasswordHash,
    },
  });

  const recruiter2 = await prisma.user.create({
    data: {
      email: 'marcus.wright@hireflow.io',
      name: 'Marcus Wright',
      role: 'RECRUITER',
      passwordHash: defaultPasswordHash,
    },
  });

  const candidateData = [
    { email: 'avery.johnson@gmail.com', name: 'Avery Johnson', targetRole: 'Frontend Engineer' },
    { email: 'noah.patel@gmail.com', name: 'Noah Patel', targetRole: 'Backend Engineer' },
    { email: 'sophia.kim@gmail.com', name: 'Sophia Kim', targetRole: 'Product Designer' },
    { email: 'liam.garcia@gmail.com', name: 'Liam Garcia', targetRole: 'Data Analyst' },
    { email: 'emma.wilson@gmail.com', name: 'Emma Wilson', targetRole: 'Full Stack Developer' },
    { email: 'james.brown@gmail.com', name: 'James Brown', targetRole: 'DevOps Engineer' },
    { email: 'olivia.martinez@gmail.com', name: 'Olivia Martinez', targetRole: 'ML Engineer' },
  ];

  const candidates = [];
  for (const candidate of candidateData) {
    candidates.push(await prisma.user.create({
      data: {
        ...candidate,
        role: 'CANDIDATE',
        passwordHash: defaultPasswordHash,
      },
    }));
  }

  const jobData = [
    {
      id: 'senior-frontend-engineer',
      title: 'Senior Frontend Engineer',
      department: 'Engineering',
      description: 'Build and maintain high-performance React applications.',
      requiredSkills: ['React', 'TypeScript', 'Next.js', 'CSS', 'Testing', 'Performance Optimization'],
      location: 'San Francisco, CA (Hybrid)',
      salaryRange: '$140,000 - $180,000',
    },
    {
      id: 'product-designer',
      title: 'Product Designer',
      department: 'Design',
      description: 'Design intuitive user experiences for our hiring platform.',
      requiredSkills: ['Figma', 'Design Systems', 'User Research', 'Prototyping', 'Accessibility', 'Interaction Design'],
      location: 'Remote (US)',
      salaryRange: '$120,000 - $160,000',
    },
    {
      id: 'backend-engineer',
      title: 'Backend Engineer',
      department: 'Engineering',
      description: 'Design and build scalable microservices for our recruiting platform.',
      requiredSkills: ['Node.js', 'PostgreSQL', 'Docker', 'Kubernetes', 'REST APIs', 'Microservices'],
      location: 'New York, NY (On-site)',
      salaryRange: '$150,000 - $190,000',
    },
    {
      id: 'data-analyst',
      title: 'Data Analyst',
      department: 'Analytics',
      description: 'Analyze hiring funnel metrics and build dashboards.',
      requiredSkills: ['SQL', 'Python', 'Tableau', 'Statistical Analysis', 'A/B Testing', 'Data Modeling'],
      location: 'Austin, TX (Hybrid)',
      salaryRange: '$100,000 - $130,000',
    },
    {
      id: 'devops-engineer',
      title: 'DevOps Engineer',
      department: 'Infrastructure',
      description: 'Build and maintain CI/CD pipelines and Kubernetes clusters.',
      requiredSkills: ['Docker', 'Kubernetes', 'Terraform', 'AWS', 'CI/CD', 'Monitoring'],
      location: 'Remote (Global)',
      salaryRange: '$130,000 - $170,000',
    },
  ];

  for (const job of jobData) {
    await prisma.jobPosting.create({ data: job });
  }

  const now = new Date();
  const interviews = await Promise.all([
    prisma.interview.create({
      data: {
        title: 'Frontend Technical Screen',
        status: 'SCHEDULED',
        scheduledAt: new Date(now.getTime() + 24 * 60 * 60 * 1000),
        candidateId: candidates[0].id,
        interviewerId: recruiter1.id,
      },
    }),
    prisma.interview.create({
      data: {
        title: 'Backend System Design',
        status: 'SCHEDULED',
        scheduledAt: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000),
        candidateId: candidates[1].id,
        interviewerId: recruiter1.id,
      },
    }),
    prisma.interview.create({
      data: {
        title: 'Design Portfolio Review',
        status: 'COMPLETED',
        scheduledAt: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000),
        candidateId: candidates[2].id,
        interviewerId: recruiter2.id,
      },
    }),
    prisma.interview.create({
      data: {
        title: 'DevOps Infrastructure Review',
        status: 'SCHEDULED',
        scheduledAt: new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000),
        candidateId: candidates[5].id,
        interviewerId: recruiter2.id,
      },
    }),
  ]);

  await prisma.feedback.create({
    data: {
      interviewId: interviews[2].id,
      rating: 4,
      verdict: 'Strong Yes',
      comments: 'Excellent presentation, strong communication, and thoughtful design trade-offs.',
    },
  });

  await prisma.resume.create({
    data: {
      userId: candidates[0].id,
      title: 'Frontend Engineer Resume',
      contentJson: {
        name: 'Avery Johnson',
        summary: 'Frontend engineer with strong React, TypeScript, and performance optimization experience.',
        skills: ['React', 'TypeScript', 'Next.js', 'Node.js', 'Testing'],
      },
    },
  });

  await prisma.resume.create({
    data: {
      userId: candidates[2].id,
      title: 'Product Designer Resume',
      contentJson: {
        name: 'Sophia Kim',
        summary: 'Product designer focused on accessible systems and user research.',
        skills: ['Figma', 'Design Systems', 'Accessibility', 'Research'],
      },
    },
  });

  await prisma.application.create({
    data: {
      userId: candidates[0].id,
      jobId: 'senior-frontend-engineer',
    },
  });

  await prisma.mockInterviewSession.create({
    data: {
      userId: candidates[0].id,
      roleFocus: 'Frontend Engineer',
      level: 'Senior',
      interviewType: 'Technical',
      questions: [
        'Explain the Virtual DOM and reconciliation in React.',
        'How would you optimize a React application for performance?',
      ],
      answers: [
        'The Virtual DOM is a lightweight representation of the DOM used to compute efficient updates.',
        'I use code splitting, memoization, profiling, and virtualization for large lists.',
      ],
      overallScore: 82,
      feedback: 'Strong practical React knowledge with good optimization instincts.',
      status: 'COMPLETED',
    },
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: candidates[0].id,
        type: 'SYSTEM',
        title: 'Welcome to HireFlow',
        message: 'Your workspace is ready and seeded with demo data.',
      },
      {
        userId: recruiter1.id,
        type: 'PIPELINE',
        title: 'Daily pipeline summary',
        message: '4 interviews are active across the recruiting team.',
      },
    ],
  });

  await prisma.recording.create({
    data: {
      interviewId: interviews[2].id,
      storageKey: `recordings/${interviews[2].id}.mp4`,
      recordingUrl: `https://example-bucket.s3.amazonaws.com/recordings/${interviews[2].id}.mp4`,
      durationSec: 1740,
    },
  });

  console.log('Seed completed successfully.');
  console.log('Demo login password for all seeded users: HireFlow@123');
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
