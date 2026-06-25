# Infrastructure

`infra` contains runtime and deployment assets.

## `docker`

- `Dockerfile.frontend`: runs the Next.js UI
- `Dockerfile.python`: generic FastAPI image
- `Dockerfile.node-monorepo`: generic monorepo Node image for gateway, backend, and services

## `kubernetes`

- Deployment, service, ingress, configmap, and secret templates for cluster rollout
- Use these as a baseline and align image names, namespaces, and secret references with your target environment

## `aws`

- Runbooks for EC2, RDS, and S3 setup
- In production, move static secrets out of docs and into AWS Secrets Manager or SSM Parameter Store

## Recommended production hardening

- Add CI/CD for image build, Prisma migration, smoke tests, and deployment promotion
- Replace local JSON vector storage with a managed vector provider
- Put the code execution service behind stronger sandboxing before public internet exposure
