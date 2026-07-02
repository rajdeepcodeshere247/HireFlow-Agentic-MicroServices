# HireFlow Database & Persistence Layer Design

This document details the database engines, schemas, and indexing formats deployed in the HireFlow monorepo.

## Storage Matrix

| Engine | Purpose | Tech Stack / Tooling |
| :--- | :--- | :--- |
| **PostgreSQL** | Primary transactional metadata store (User, Application, Interview, Feedback, Notifications) | Prisma ORM, RDS Cloud Instance |
| **Redis** | Code compiler output queues, WebSocket state caching | Redis CLI, Redis Client |
| **Apache Cassandra** | Time-series speech metrics, emotion analytics telemetry logs | CQL Schemas |
| **Neo4j** | Graph-RAG relational skill trees and experience overlap indices | Cypher Query Language |
| **Elasticsearch** | Tokenized full-text candidate resume and profile indexing | Mapping Schemas |

---

## 1. Transactional Database Schema (PostgreSQL)

Transactional records are mapped using Prisma ORM. Key tables include:
* **User**: Stores roles (`CANDIDATE`, `INTERVIEWER`, `RECRUITER`, `ADMIN`), target positions, and password hashes.
* **Resume**: Stores parsed JSON profiles and markdown latex outputs.
* **Interview**: Tracks scheduled dates, room tokens, and completed verdicts.
* **Feedback**: Records numerical ratings and text commentary.
* **JobPosting**: Stores title, description, and list of required skills.

---

## 2. Graph Relations (Neo4j)

Skill networks and overlaps are queried using Cypher queries:
```cypher
MATCH (c:Candidate {id: $candidateId})-[:HAS_SKILL]->(s:Skill)
MATCH (j:JobPosting {id: $jobId})-[:REQUIRES_SKILL]->(s)
RETURN s.name, count(s) as SkillOverlap;
```

---

## 3. Full-Text Search (Elasticsearch)

Resumes are searched using custom tokenizers:
```json
{
  "settings": {
    "analysis": {
      "analyzer": {
        "resume_analyzer": {
          "type": "custom",
          "tokenizer": "standard",
          "filter": ["lowercase", "stop", "snowball"]
        }
      }
    }
  }
}
```
