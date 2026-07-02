# HireFlow: Enterprise AI-Agent & Graph-RAG Powered Microservice Recruitment Engine

<div align="center">

<img src="./apps/frontend/public/logo.png" width="160" alt="HireFlow Logo" style="border-radius: 24px; margin-bottom: 20px; box-shadow: 0 8px 30px rgba(99, 102, 241, 0.3);" />

[![Build Status](https://github.com/rajdeepcodeshere247/HireFlow-Agentic-MicroServices/actions/workflows/build.yml/badge.svg)](https://github.com/rajdeepcodeshere247/HireFlow-Agentic-MicroServices/actions/workflows/build.yml)
[![Code Quality](https://github.com/rajdeepcodeshere247/HireFlow-Agentic-MicroServices/actions/workflows/quality.yml/badge.svg)](https://github.com/rajdeepcodeshere247/HireFlow-Agentic-MicroServices/actions/workflows/quality.yml)
[![Docker Build](https://github.com/rajdeepcodeshere247/HireFlow-Agentic-MicroServices/actions/workflows/docker.yml/badge.svg)](https://github.com/rajdeepcodeshere247/HireFlow-Agentic-MicroServices/actions/workflows/docker.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node Version](https://img.shields.io/badge/Node-v20.x-green.svg)](https://nodejs.org/)
[![Python Version](https://img.shields.io/badge/Python-3.12-blue.svg)](https://www.python.org/)
[![Java Version](https://img.shields.io/badge/Java-17-red.svg)](https://openjdk.org/)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://hire-flow-microservices-project-fro.vercel.app/)

**An enterprise-grade, high-throughput recruitment orchestration platform powered by Multi-Agent Workflows, Graph-RAG vector reasoning, event-distributed microservices, and Kubernetes-native architecture.**

**🌐 Live Production Link:** [https://hire-flow-microservices-project-fro.vercel.app/](https://hire-flow-microservices-project-fro.vercel.app/)

[Architecture](#system-architecture) • [System Diagrams Index](#system-diagrams-index) • [Agent Workflows](#agentic-ai-sourcing-workflows) • [Tech Stack Matrix](#enterprise-tech-stack-matrix) • [Directory Topology & Features](#directory-topology--implemented-features) • [Zero-Trust Security](#zero-trust-security-fabric) • [Developer Local Quickstart](#developer-local-quickstart)

</div>

---

## Platform Overview

HireFlow is designed as a premium, dual-sided platform, serving both job seekers (candidates) and hiring managers (recruiters) with cutting-edge AI tools. Built as an ultra-scalable talent acquisition and evaluation engine, HireFlow handles thousands of candidate applications, mock interview loops, and live coding executions simultaneously. By leveraging a distributed microservice mesh and stateful AI agent loops powered by Google Gemini, the platform automates cognitive resume evaluations, maps candidate backgrounds using knowledge graphs, conducts audio-pacing sentiment analytics, and safely executes code submissions in isolated sandbox clusters.

### Platform Dashboard Interface Preview
![HireFlow Platform Dashboard](./assets/images/dashboard.png)

### Real-Time Live Sandbox Code Execution
![Coding Sandbox Execution](https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNG5kb3lxZHJpY2U5NnFnd3o1NHQ2aTVlemx6aGVqenJjNGdseGgxciZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/bGgsc5mWoryfgKBx1u/giphy.gif)

---

## Core Features & Google Gemini Cognitive Integrations

HireFlow integrates Google Gemini and other advanced LLMs throughout the core platform logic to deliver recruitment intelligence:

### 1. Premium AI Mock Interview System (Candidate Tool)
*   **Google Gemini Dynamic Question Generator**: Automatically generates technical, behavioral, or system design challenges. The pipeline uses **Google Gemini 1.5 Pro** and **Gemini 1.5 Flash** to adapt questions in real-time based on the candidate's target role (e.g. Frontend, DevOps, AI Engineer) and seniority.
*   **Real-time Voice Transcription (ASR)**: Uses **Google Cloud Speech-to-Text API** (powered by Gemini Multimodal audio processing models) to transcribe spoken answers into formatted markdown text with ultra-low latency.
*   **"HireFlow Interviewer Insights"**: A collaborative evaluation model powered by **Google Gemini 1.5 Pro** and **Meta Llama 3.1 70B** (via Google Vertex AI). It rates responses out of 10, analyzes logic, communications, and pacing, and returns detailed strengths, weaknesses, and a suggested "Ideal Answer".
*   **Revision Notes PDF Export**: Candidates can compile and export their dynamic questions, transcripts, scores, and AI recommendations into a beautifully formatted PDF document.

### 2. Conversational AI Resume Builder (Candidate Tool)
*   **Chat-to-Resume Engine**: Candidates construct professional resumes via an interactive conversational interface powered by **Google Gemini 1.5 Flash**.
*   **ATS Optimization & Validation**: The **Gemini ATS Reviewer** processes input text, refactors experience entries to use industry-standard action verbs, and injects critical skill keywords targeting an 85%+ score on modern Applicant Tracking Systems.
*   **Real-Time State Compilation**: The conversational state updates a live JSON schema in real-time, instantly rendering a professional, downloadable resume on the front-end dashboard.
*   **Contextual Guardrails**: The agent includes custom system prompts ensuring it ignores off-topic chat queries, focusing strictly on valid resume data extraction.

### 3. Recruiter Dashboard & ATS (Recruiter Tools)
*   **Candidate Pipeline Tracking**: A central control board (`/candidates`) helping recruiters monitor applicants, view their parsed resume JSON profiles, and trace their mock interview grades.
*   **Recruitment Postings Management**: Tools to launch target jobs (`/jobs`) and a careers application portal (`/careers`) for candidate intakes.
*   **AI Analytics Studio**: Analytical dashboard monitor panels to evaluate hiring pipeline health and manage API rotations.

### 4. Premium Modern Aesthetics & Infrastructure
*   **Glassmorphism User Experience**: Features a sleek, modern visual design system implementing dark gradients, responsive hover states, micro-animations (Framer Motion), and outfit-styled typography.
*   **Gemini Resilience Engine**: A built-in multi-key rotation and failure recovery subsystem. If a primary Google Gemini API key encounters rate limits, the system instantly switches to backup Google Cloud Vertex AI access lines, maintaining zero downtime.
*   **Secure Authentication**: Fully integrated `NextAuth.js` verifying logins, signups, and user session tokens.

---

## Step-by-Step User Experience Flows

### Flow A: The Candidate Journey
1. **Onboarding**: The candidate signs up (`/signup`), completes onboarding (`/onboarding`), and declares their target skills and engineering tracks.
2. **Resume Building**: The candidate opens the **Resume Builder** (`/resume-builder`) and chats with the Gemini assistant (e.g. *"I built React services at Google for 2 years"*). The AI automatically formats and compiles the resume details.
3. **Interview Preparation**: The candidate starts a practice session (`/mock-interview`).
    * The Gemini model generates target questions.
    * The candidate clicks "Record" and speaks their answer.
    * Gemini Multimodal/STT APIs transcribe the audio, and the evaluation engine (Gemini & Llama 3.1) grades it with detailed "Interviewer Insights".
    * The candidate downloads their compiled PDF revision notes.
4. **Job Application**: Prepped with their optimized resume and grades, the candidate browses open roles at the Careers board (`/careers`) and submits their application.

### Flow B: The Recruiter Journey
1. **Job Posting**: The recruiter logs into the dashboard (`/dashboard`) and posts a new engineering role using the job posting forms.
2. **Reviewing Applications**: The recruiter opens the **Candidates** list (`/candidates`) to inspect ATS scores and credentials submitted by applicants.
3. **Live Interviewing**: The recruiter schedules and runs technical coding assessments in the live **Interview Room** (`/interviews` - utilizing WebRTC/Jitsi integration).
4. **Hiring Verdict**: Recruiter updates status fields across the ATS pipelines to extend offers.

*(Note: The future roadmap includes the **Agentic AI Orchestrator**, which will automatically pre-evaluate incoming resumes and draft customized candidate follow-up emails!)*

---

## System Architecture

The platform operates on a decentralized microservices model, routed through an API Gateway and managed under an **Istio Service Mesh** fabric to enforce strict service-to-service communication.

```mermaid
%%{init: {'theme': 'dark', 'themeVariables': { 'textColor': '#ffffff', 'arrowheadColor': '#ffffff', 'lineColor': '#ffffff' }}}%%
graph TD
    %% Styling
    classDef client fill:#1e4ed8,stroke:#3b82f6,stroke-width:2px,color:#ffffff;
    classDef gateway fill:#047857,stroke:#10b981,stroke-width:2px,color:#ffffff;
    classDef service fill:#6d28d9,stroke:#8b5cf6,stroke-width:2px,color:#ffffff;
    classDef event fill:#d97706,stroke:#f59e0b,stroke-width:2px,color:#ffffff;
    classDef db fill:#be185d,stroke:#ec4899,stroke-width:2px,color:#ffffff;
    classDef ai fill:#4f46e5,stroke:#6366f1,stroke-width:2px,color:#ffffff;

    %% Nodes
    subgraph ClientLayer ["Client Interface (Module Federation Host)"]
        FE[Next.js App Shell / Zustand / Recoil]
        WASM[Resume Parser WebAssembly Module]
        FE --> WASM
    end
    class FE,WASM client;

    subgraph RouterLayer ["Routing & Security Boundary"]
        GW[API Gateway Proxy]
        VAULT[HashiCorp Vault Service]
        GW <--> VAULT
    end
    class GW,VAULT gateway;

    subgraph MeshLayer ["Istio Service Mesh Fabric (gRPC / mTLS)"]
        AUTH[Auth Service - Port 4001]
        USER[User Service - Port 4002]
        INT[Interview Service - Port 4003]
        CODE[Code Execution Runner - Port 4004]
        NOTIF[Notification Service - Port 4005]
        REC[Recording Metadata Service - Port 4006]
    end
    class AUTH,USER,INT,CODE,NOTIF,REC service;

    subgraph MessagingLayer ["Distributed Event Streaming Hub"]
        KAFKA[Kafka Broker - Topic: candidate-events]
        NATS[NATS JetStream - Subject: hireflow.*]
        RABBIT[RabbitMQ Exchange - topic]
    end
    class KAFKA,NATS,RABBIT event;

    subgraph DataLayer ["Heterogeneous Persistence Layer"]
        PG[(PostgreSQL RDS - Prisma ORM)]
        REDIS[(Redis Caching & Queue)]
        CASS[(Apache Cassandra Telemetry)]
        NEO[(Neo4j Skill Network Graph)]
        ELASTIC[(ElasticSearch Resume Index)]
    end
    class PG,REDIS,CASS,NEO,ELASTIC db;

    subgraph AIEngine ["Cognitive Processing & Agent Matrix"]
        CREW[CrewAI Multi-Agent Coordinator]
        LGRAPH[LangGraph Workflow Router]
        GRAG[GraphRAG Knowledge Index]
        VDB[Vector DB Connector - Pinecone / Weaviate]
        LGRAPH --> CREW
        CREW --> GRAG
        GRAG --> VDB
    end
    class CREW,LGRAPH,GRAG,VDB ai;

    %% Connections
    FE -- HTTP/WS --> GW
    GW -- Route Rules --> AUTH
    GW -- Route Rules --> USER
    GW -- Route Rules --> INT

    INT -- Stream Audio --> KAFKA
    INT -- Emit Notifications --> NATS
    USER -- Sync Profile --> RABBIT

    KAFKA --> CASS
    NATS --> NOTIF
    RABBIT --> PG

    INT <--> LGRAPH
    CODE --> REDIS
    INT --> NEO
    GW --> ELASTIC
```

---

## System Diagrams Index

We maintain a comprehensive suite of architectural and sequence blueprints inside [docs/architecture/](./docs/architecture/):

1. **[System Overview](./docs/architecture/01-system-overview.md)**: Platform overall layered blueprint.
2. **[High-Level Architecture](./docs/architecture/02-high-level.md)**: Main component tech stack sequences.
3. **[Microservice Interactions](./docs/architecture/03-microservices.md)**: Synch HTTP vs. Async NATS networks.
4. **[Event-Driven Stream](./docs/architecture/04-event-driven.md)**: NATS JetStream pub-sub route topologies.
5. **[Agent AI Engine](./docs/architecture/05-ai.md)**: CrewAI state matching loops and LangGraph routers.
6. **[Security Zerotrust model](./docs/architecture/06-security.md)**: Vault configurations and mTLS encryption gates.
7. **[Kubernetes Deployment](./docs/architecture/07-deployment.md)**: Istio ingress meshes and cluster topologies.
8. **[Monitoring metrics](./docs/architecture/08-monitoring.md)**: Prometheus scraping setups and Grafana charts.
9. **[Request Flow Paths](./docs/architecture/09-request-flow.md)**: Candidates' resume-to-score pipeline mapping.
10. **[Polyglot Database models](./docs/architecture/databases.md)**: Explains storage options (Postgres, Redis, Cassandra, Neo4j, Elasticsearch).
11. **[CI/CD Workflow pipelines](./docs/architecture/ci_cd.md)**: GitHub Actions stages from compile to push.
12. **[Core Sequence diagrams](./docs/architecture/sequence_diagrams.md)**: Authentication, scheduling, and sandbox executions over time.
13. **[Database ER mappings](./docs/database/erd.md)**: Schema relationships mapping.
14. **[Internal components map](./docs/architecture/component_diagrams.md)**: Controller-to-Prisma code layers inside services.
15. **[Folder topology layout](./docs/architecture/folder_structure.md)**: Directory locations inside the monorepo workspace.

---

## Agentic AI Sourcing Workflows

Automated candidate intake and evaluation loops follow a stateful directed acyclic graph (DAG) compilation mapping resume extraction to dynamic technical question generators.

```mermaid
%%{init: { 'theme': 'dark', 'themeVariables': { 'actorTextColor': '#ffffff', 'signalTextColor': '#ffffff', 'noteTextColor': '#11111b', 'noteBkgColor': '#f9e2af', 'actorBkgColor': '#313244', 'actorBorderColor': '#89b4fa' } } }%%
sequenceDiagram
    autonumber
    actor Candidate
    participant Gateway as API Gateway
    participant AgentRouter as LangGraph Agent Router
    participant Crew as CrewAI Agent Cluster
    participant GraphRAG as GraphRAG Network (LlamaIndex)
    participant VectorStore as Pinecone / ChromaDB
    participant ExecService as WebAssembly / Code Runner

    Candidate->>Gateway: Submit Resume (PDF Document)
    Gateway->>AgentRouter: Forward intake payload
    Note over AgentRouter: Initialize AgentState Graph
    AgentRouter->>AgentRouter: Node: Parse Resume (extract fields)
    AgentRouter->>Crew: Trigger Recruiting Crew (ATS Matcher & Interview Architect)
    Note over Crew: Agent 1 (ATS Matcher) scans skills vs requirements
    Crew->>GraphRAG: Query relational skill trees & overlaps
    GraphRAG->>VectorStore: Vector similarity query (Ada-002 Embeddings)
    VectorStore-->>GraphRAG: Return candidate semantic node records
    GraphRAG-->>Crew: Contextual matches & company timeline overlaps
    Note over Crew: Agent 2 (Interview Architect) calculates background gaps
    Crew-->>AgentRouter: Return Custom Interview Plan and generated questions
    AgentRouter->>Gateway: Expose customized coding assessment
    Gateway->>Candidate: Present IDE & Monaco coding exercises
    Candidate->>ExecService: Submit code implementation
    Note over ExecService: Run in WebAssembly sandbox, capture CPU/Memory profiles
    ExecService-->>Gateway: Return validation assertions results
```

---

## Enterprise Tech Stack Matrix

| Tier | Technologies Utilized | Description |
| :--- | :--- | :--- |
| **Frontend** | Next.js 14, React 18, TypeScript, Redux Toolkit, Zustand, Recoil, Monaco Editor, Three.js, WebGL, Tailwind CSS, Framer Motion | Single Page App shell rendering dynamic 3D scenes (Three.js), client side Recoil/Zustand stores, and Webpack Module Federation microfrontends. |
| **Backend & Services** | Node.js, NestJS, Express.js, Fastify, Bun, gRPC (Protobuf), REST APIs, WebSockets | Web API BFF routes (NestJS/Express), service-to-service gRPC telemetry streams, and decoupled backend services. |
| **Messaging & Streaming** | Apache Kafka, RabbitMQ, NATS JetStream, Redis Streams | High-throughput asynchronous broker interfaces distributing candidate events and speech analytics. |
| **Analytics & Cache** | Apache Cassandra, Neo4j, InfluxDB, ElasticSearch, PostgreSQL (Prisma), Redis | Transaction tracking, time-series speech telemetry buffering, graph relation indexing, and cached session stores. |
| **Vector DB & RAG** | Pinecone, Weaviate, ChromaDB, Milvus, Qdrant, FAISS | High-dimensional embedding storage indexing semantic candidate segments. |
| **GenAI / Agents** | CrewAI, LangGraph, LlamaIndex (Graph RAG), Model Context Protocol (MCP), QLoRA / LoRA (HuggingFace) | Collaborative recruiter agent crews, DAG routing graphs, GraphRAG indices, and custom MCP servers. |
| **DevOps & Infra** | Kubernetes, Docker, Helm, AWS (RDS, S3, EKS), Terraform, Pulumi, ArgoCD, Prometheus, Grafana, Istio, Envoy | Declarative IaC scripts, GitOps pipelines, monitoring scrape configs, and Istio Service Mesh routing rules. |
| **Security & Compliance** | HashiCorp Vault, Kubernetes NetworkPolicies, OAuth2/OIDC, mTLS | Identity scopes authentication, mTLS encryption, Vault configuration, and NetworkPolicy zero-trust rules. |

---

## Directory Topology & Implemented Features

This project is structured as an enterprise microservice monorepo. Here is the implementation breakdown by directory:

### apps/
Contains the front-facing client interfaces and gateway proxies:
*   **[apps/frontend/](./apps/frontend/)**: Next.js client application implementing candidate and admin dashboards.
    *   *Features Implemented*:
        *   **[wasm/src/lib.rs](./apps/frontend/wasm/src/lib.rs)**: Rust-based resume parser compiled to WebAssembly for client-side text processing.
        *   **[microfrontends/federation.config.js](./apps/frontend/microfrontends/federation.config.js)**: Webpack Module Federation configuration decoupling the interview dashboards.
        *   **[store/recoil/atoms.ts](./apps/frontend/store/recoil/atoms.ts)**: Recoil atom store managing the real-time active candidate list states.
        *   **[store/zustand/useStore.ts](./apps/frontend/store/zustand/useStore.ts)**: Zustand state engine maintaining the active interview room video/audio states.
        *   **[components/ThreeCanvas.tsx](./apps/frontend/components/ThreeCanvas.tsx)**: Three.js/WebGL canvas visualizing candidate analytical node metrics in 3D wireframes.
*   **[apps/gateway/](./apps/gateway/)**: Express.js API gateway proxy routing requests to target microservices with security headers.

### services/
Contains backend business services and communication clients:
*   **[services/auth-service/](./services/auth-service/)**: Port 4001. Handles JWT authentication and role-based access validation.
*   **[services/user-service/](./services/user-service/)**: Port 4002. Manages recruiter, admin, and applicant metadata.
*   **[services/interview-service/](./services/interview-service/)**: Port 4003. Orchestrates mock interview sessions, scheduling loops, and reviews.
*   **[services/code-execution-service/](./services/code-execution-service/)**: Port 4004. Safely executes candidate code submissions in isolated Docker environments.
*   **[services/notification-service/](./services/notification-service/)**: Port 4005. Triggers email/sockets notifications for interview updates.
*   **[services/recording-service/](./services/recording-service/)**: Port 4006. Stores interview audio/video transcripts metadata inside S3.
*   **[services/shared/](./services/shared/)**: Shared logic modules utilized across microservices:
    *   *Features Implemented*:
        *   **[grpc/protos/interview.proto](./services/shared/grpc/protos/interview.proto)**: Protobuf declarations supporting low-latency streaming of interview audio chunks.
        *   **[event-streaming/kafka/](./services/shared/event-streaming/kafka/)**: Kafka producer/consumer clients handling real-time ATS candidate updates.
        *   **[event-streaming/nats/jetstream.ts](./services/shared/event-streaming/nats/jetstream.ts)**: low-latency NATS JetStream publisher routing client events.
        *   **[event-streaming/rabbitmq/client.ts](./services/shared/event-streaming/rabbitmq/client.ts)**: RabbitMQ client declaring topic exchanges and publishing events.
        *   **[architecture/cqrs/command-bus.ts](./services/shared/architecture/cqrs/command-bus.ts)**: Decoupled Command Bus routing domain commands to command handlers.
        *   **[architecture/event-sourcing/event-store.ts](./services/shared/architecture/event-sourcing/event-store.ts)**: Event storage engine with aggregate version checks.
        *   **[architecture/hexagonal/ports.ts](./services/shared/architecture/hexagonal/ports.ts)**: Primary (Use Cases) and Secondary (Repositories/AI adapters) Ports definitions.
        *   **[architecture/ddd/aggregate-root.ts](./services/shared/architecture/ddd/aggregate-root.ts)**: Domain Driven Design base aggregate tracking uncommitted events.

### database/
Configured schema formats and connectors for primary and analytical databases:
*   *Features Implemented*:
    *   **[database/cassandra/cassandra.cql](./database/cassandra/cassandra.cql)**: CQL schema mapping speech analysis, sentiment scores, and pacing telemetry.
    *   **[database/neo4j/cypher-queries.txt](./database/neo4j/cypher-queries.txt)**: Cypher queries extracting interviewer experience overlaps and missing skill gaps.
    *   **[database/influxdb/telegraf.conf](./database/influxdb/telegraf.conf)**: Telegraf metrics collector agent configuration for cluster monitoring.
    *   **[database/elasticsearch/mappings.json](./database/elasticsearch/mappings.json)**: Elasticsearch index mappings declaring tokenizers for resume searches.
    *   **[database/vector/pinecone/client.py](./database/vector/pinecone/client.py)**: Python client initializing and upserting embedding vectors to Pinecone indexes.
    *   **[database/vector/chromadb/store.py](./database/vector/chromadb/store.py)**: Chroma client mapping local persistent vector databases.
    *   **[database/vector/weaviate/schema.json](./database/vector/weaviate/schema.json)**: Weaviate vector classes mapping cosine distance indexes.

### infra/
Deployment blueprints and DevOps pipeline configurations:
*   *Features Implemented*:
    *   **[infra/terraform/main.tf](./infra/terraform/main.tf)**: Provisions AWS VPC network nodes, private subnets, EKS Kubernetes clusters, and RDS PostgreSQL databases.
    *   **[infra/argocd/application.yaml](./infra/argocd/application.yaml)**: Declarative ArgoCD GitOps sync application tracking changes in main cluster.
    *   **[infra/prometheus-grafana/prometheus.yml](./infra/prometheus-grafana/prometheus.yml)**: Scraping settings gathering core microservice telemetry.
    *   **[infra/service-mesh/istio-virtualservice.yaml](./infra/service-mesh/istio-virtualservice.yaml)**: Enforces service routing rules and traffic weight assignments within the service mesh.

### ai-ml/
Algorithms and workflows supporting AI candidate scoring and evaluations:
*   *Features Implemented*:
    *   **[ai-ml/fine-tuning/lora_adapter.py](./ai-ml/fine-tuning/lora_adapter.py)**: PEFT/LoRA adapter setup mapping model weight adapters for causal LMs.
    *   **[ai-ml/fine-tuning/quantize.py](./ai-ml/fine-tuning/quantize.py)**: Loads quantized causal LLMs in 4-bit precision (NF4 double quantization).
    *   **[ai-ml/explainable-ai/shap_interpreter.py](./ai-ml/explainable-ai/shap_interpreter.py)**: SHAP value explainer auditing models to prevent evaluation bias.
    *   **[ai-ml/agentic-ai/crew_agents.py](./ai-ml/agentic-ai/crew_agents.py)**: CrewAI recruiter agents (ATS scan agent, Interview designer agent) coordinating task loops.
    *   **[ai-ml/agentic-ai/langgraph_workflow.py](./ai-ml/agentic-ai/langgraph_workflow.py)**: Stateful LangGraph state routing graph coordinating evaluations.
    *   **[ai-ml/graph-rag/knowledge_graph.py](./ai-ml/graph-rag/knowledge_graph.py)**: LlamaIndex KnowledgeGraphIndex constructor parsing unstructured resume files.
    *   **[ai-ml/mcp/mcp_server.py](./ai-ml/mcp/mcp_server.py)**: Model Context Protocol server exposing custom metrics database tools to LLMs.

### data-engineering/
High-volume data pipelines parsing candidate metrics to Snowflake tables:
*   *Features Implemented*:
    *   **[data-engineering/airflow/dags/etl_dag.py](./data-engineering/airflow/dags/etl_dag.py)**: Daily Airflow PythonOperators coordinating staging file extractions.
    *   **[data-engineering/spark/spark_job.py](./data-engineering/spark/spark_job.py)**: PySpark batch job calculating pacing averages and writing to S3 Delta tables.
    *   **[data-engineering/flink/stream_processor.py](./data-engineering/flink/stream_processor.py)**: PyFlink stream pipeline consumer processing messages from Kafka brokers.
    *   **[data-engineering/snowflake/warehouse_schema.sql](./data-engineering/snowflake/warehouse_schema.sql)**: Snowflake database schema defining dimensions and fact tables.

### security/
Zero-Trust architecture audits and threat audit matrices:
*   *Features Implemented*:
    *   **[security/vault/config.hcl](./security/vault/config.hcl)**: HashiCorp Vault server config running on secure ports with TLS certificates enabled.
    *   **[security/zero-trust/network_policy.yaml](./security/zero-trust/network_policy.yaml)**: Kubernetes NetworkPolicy restricting PostgreSQL database access to only authorized microservices.
    *   **[security/threat-modeling/threat_model.md](./security/threat-modeling/threat_model.md)**: Threat modeling audit matrix utilizing the STRIDE framework to document mitigations.

---

## Zero-Trust Security Fabric

Security in HireFlow is built around default deny configurations and strict authentication chains:
1.  **Transport Cryptography**: All data in transit is encrypted using TLS 1.3. Within the EKS cluster, Istio enforces mutual TLS (mTLS) with cryptographically validated identity certificates rotated automatically.
2.  **Edge Decoupling**: Database pods are not routeable from the internet. They reside in private AWS subnets and accept ingress ONLY from designated microservices, governed by Kubernetes NetworkPolicies.
3.  **Audited Configuration**: Secrets (database connection strings, API keys) are not stored in source code. They are stored inside **HashiCorp Vault** engines, resolved dynamically during container startup.

---

## Developer Local Quickstart

To run the platform locally on your host environment:

1. **Install workspace dependencies**:
   ```bash
   ./scripts/build.sh
   ```
2. **Configure environment constants**:
   Create a `.env` file at the root using `.env.example`.
3. **Start the microservices stack**:
   ```bash
   ./scripts/start.sh
   ```
4. **Tear down or reset working containers**:
   ```bash
   ./scripts/stop.sh
   ./scripts/cleanup.sh
   ```

---

## Monorepo Routing Reference

| Service | Port | Description | Documentation Links |
| :--- | :--- | :--- | :--- |
| **API Gateway** | `8080` | External routing entrypoint | [Gateway Docs](./apps/gateway/) |
| **Auth Service** | `4001` | JWT access keys | [Auth Docs](./services/auth-service/) |
| **User Service** | `4002` | Candidate profile index | [User Docs](./services/user-service/) |
| **Interview Service** | `4003` | Scheduling & feedback evaluations | [Interview Docs](./services/interview-service/) |
| **Code Execution Service** | `4004` | Sandbox runner (JS, Py, C++, Java) | [Execution Docs](./services/code-execution-service/) |
| **Notification Service** | `4005` | Decoupled NATS event handler | [Notification Docs](./services/notification-service/) |

For details on configuration and Kubernetes setup, read our [Documentation Index](./docs/setup/guide.md).

---

## Future Improvements

* Implement distributed transaction patterns (Saga Pattern) across interview and scheduler boundary contexts.
* Enhance sandbox container security boundaries using gVisor runtimes.
* Expand Neo4j graph schemas to evaluate candidates' skill proximity values via advanced network centrality indices.

---

## Author & License

* Developed by the **HireFlow Engineering Team**.
* Released under the [MIT License](https://opensource.org/licenses/MIT).
