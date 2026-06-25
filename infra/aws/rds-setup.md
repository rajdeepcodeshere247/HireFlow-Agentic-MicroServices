# RDS PostgreSQL Setup (Free Tier)

1. Create PostgreSQL instance (`db.t3.micro`, free-tier eligible).
2. Enable public access only for bootstrap; then lock with SG.
3. Create database `hireflow` and user with least privilege.
4. Replace `DATABASE_URL` in environment.
5. Run Prisma migration from CI or bastion host.
