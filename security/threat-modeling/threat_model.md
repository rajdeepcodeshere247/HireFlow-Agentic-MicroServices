# STRIDE Threat Modeling Audit - HireFlow Engine

This document details the security threat analysis conducted for the HireFlow distributed microservice cluster.

## Architecture Boundaries
1. **External Boundary**: Client Next.js App -> API Gateway (TLS Terminated).
2. **Internal Service Mesh**: Istio-enforced Service-to-Service traffic (mTLS, JWT authentication).
3. **Database Layer**: Locked behind zero-trust NetworkPolicies.

## STRIDE Audit Matrix

| Threat Category | Potential Risk | Mitigation Applied | Status |
|-----------------|----------------|--------------------|--------|
| **S**poofing | Client spoofing headers to bypass auth | JWT token validation at gateway and service level | Verified |
| **T**ampering | Tampering with recording files in transit | S3 private buckets, pre-signed AWS URLs with SHA256 hashes | Verified |
| **R**epudiation | Admin claiming audit log actions were not taken | Audit logs pushed to read-only ElasticSearch cluster with append-only logs | Verified |
| **I**nformation Leak | Debug parameters leaked in production responses | Express exception parser stripping call stack in production modes | Verified |
| **D**enial of Service | API flooded with candidate resume uploads | Rate limits (redis token buckets) defined at Gateway proxies | Verified |
| **E**levation of Privilege | Candidate modifying routing parameters | Strict RBAC checking inside services using user metadata scopes | Verified |
