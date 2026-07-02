# Changelog

All notable changes to the HireFlow recruitment monorepo will be documented in this file.

---

## [1.0.0] - 2026-07-02
### Added
* Custom `Dockerfile.code-execution` running Python, GCC, and Javac compilers inside Alpine.
* Re-implemented `apps/frontend/app/api/execute/route.js` to run code locally via the sandbox microservice.
* Added NATS broker container service to the docker-compose stack.
* Decoupled notification records publishing NATS JetStream events from `interview-service` to `notification-service`.
* Automated CI/CD workflows for lint validation, code quality checks, and docker container releases.
* Complete architecture diagram blueprints and sequence indices under `docs/`.
