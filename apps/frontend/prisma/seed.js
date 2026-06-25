const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash('123456', 10);

  const users = [
    { email: 'test1@gmail.com', name: 'Test User 1', role: 'CANDIDATE' },
    { email: 'test2@gmail.com', name: 'Test User 2', role: 'CANDIDATE' },
    { email: 'test3@gmail.com', name: 'Test User 3', role: 'CANDIDATE' },
    { email: 'recruiter@gmail.com', name: 'Recruiter Admin', role: 'RECRUITER' }
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: { passwordHash, role: user.role },
      create: {
        email: user.email,
        name: user.name,
        role: user.role,
        passwordHash
      }
    });
  }

  console.log('Seed completed: Added test users.');
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
