# Polyglot Database Architecture

This document diagrams which services communicate with which databases and details the architectural reason for each database choice.

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart LR
    classDef svc fill:#eff6ff,stroke:#2563eb,stroke-width:1px;
    classDef db fill:#fff7ed,stroke:#ea580c,stroke-width:1px;

    Auth[Auth Service]:::svc
    User[User Service]:::svc
    Int[Interview Service]:::svc
    Code[Code Execution]:::svc
    AI[AI Agent Service]:::svc

    Postgres[(PostgreSQL transactional DB)]:::db
    Redis[(Redis Cache & Queue)]:::db
    ES[(Elasticsearch text engine)]:::db
    Neo4j[(Neo4j Skill Graph)]:::db
    Cassandra[(Cassandra timeseries DB)]:::db

    Auth --> Postgres
    User --> Postgres
    Int --> Postgres
    
    Code --> Redis
    User --> ES
    User --> Neo4j
    Int --> Cassandra
```

## Why Different Databases are Used

### 1. PostgreSQL (Transactional Metadata)
* **Used by**: `auth-service`, `user-service`, `interview-service`, `notification-service`.
* **Reason**: Relational schema safety, ACID transactional guarantees, foreign key integrity. Stores users, schedules, feedback, and notification logs.

### 2. Redis (Cache & Queue State)
* **Used by**: `code-execution-service`, `apps/gateway`.
* **Reason**: Low-latency cache, transient execution status, and WebSocket subscription tracking.

### 3. Elasticsearch (Full-Text Profile Search)
* **Used by**: `user-service` / Recruitment Dashboard.
* **Reason**: Tokenized stemming and full-text keyword indexing to search through thousands of raw parsed resume files in milliseconds.

### 4. Neo4j (Graph Relations)
* **Used by**: `ai-ml` agent workflows.
* **Reason**: Rapid graph traversal queries matching candidate skills to job posting prerequisite hierarchies (Skill Graphs).

### 5. Cassandra (Timeseries Analytics)
* **Used by**: `interview-service` analytics.
* **Reason**: Optimized for high-throughput write streams containing audio emotional metrics and video speech logs gathered frame-by-frame during mock interview practices.
