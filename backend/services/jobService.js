const prisma = require('../utils/prisma');
const env = require('../config/env');

async function listJobs(filters = {}) {
  const where = {};
  if (filters.status) where.status = filters.status;
  if (filters.department) where.department = filters.department;

  return prisma.jobPosting.findMany({
    where,
    include: {
      applications: {
        select: { id: true, userId: true, status: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
}

async function getJobById(id) {
  return prisma.jobPosting.findUnique({
    where: { id },
    include: {
      applications: {
        include: {
          user: { select: { id: true, name: true, email: true, targetRole: true } },
        },
      },
    },
  });
}

async function createJob(data) {
  return prisma.jobPosting.create({
    data: {
      title: data.title,
      department: data.department,
      description: data.description,
      requiredSkills: data.requiredSkills || [],
      location: data.location || 'Remote',
      salaryRange: data.salaryRange || null,
      status: 'OPEN',
    },
  });
}

async function updateJob(id, data) {
  return prisma.jobPosting.update({
    where: { id },
    data,
  });
}

async function applyToJob(jobId, userId) {
  if (env.enableMockData) {
    return {
      alreadyApplied: false,
      application: {
        id: `mock-app-${Date.now()}`,
        jobId,
        userId,
        status: 'APPLIED',
        createdAt: new Date().toISOString()
      }
    };
  }

  // Check if already applied
  const existing = await prisma.application.findFirst({
    where: { jobId, userId },
  });
  if (existing) {
    return { alreadyApplied: true, application: existing };
  }

  const application = await prisma.application.create({
    data: { jobId, userId },
    include: {
      job: true,
      user: { select: { id: true, name: true, email: true } },
    },
  });

  return { alreadyApplied: false, application };
}

module.exports = { listJobs, getJobById, createJob, updateJob, applyToJob };
