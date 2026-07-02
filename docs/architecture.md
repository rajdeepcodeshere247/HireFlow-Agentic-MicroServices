# HireFlow System Architecture

This document describes the high-throughput, AI-augmented recruitment orchestration engine running inside the HireFlow platform.

## Architecture Model

```mermaid
%%{init: {'theme': 'dark'}}%%
graph TD
    Client[Next.js Client Shell] -->|HTTP / WS| Gateway[API Gateway Proxy]
    Gateway -->|mTLS gRPC| Auth[Auth Service :4001]
    Gateway -->|mTLS gRPC| User[User Service :4002]
    Gateway -->|mTLS gRPC| Interview[Interview Service :4003]
    
    Interview -->|Events| NATS[NATS JetStream]
    NATS -->|Events| Notification[Notification Service :4005]
    
    Interview -->|AI API| Orchestrator[AI Orchestrator :8200]
    Orchestrator -->|Analyze| ATS[ATS Scoring :8101]
    Orchestrator -->|Retrieve| RAG[RAG Engine :8130]
    RAG -->|Similarity| VectorDB[Vector DB :8140]
```

## Key Infrastructure Layers

### 1. API Gateway Routing
Requests enter the system through the Express-based API Gateway (port 8080). The gateway handles route-matching, maps paths to internal microservice hosts, intercepts headers, and terminates external requests cleanly.

### 2. Event-Driven Messaging (NATS JetStream)
Instead of monolithic synchronous API routing, domain events (e.g. `interview.scheduled`, `interview.feedback_posted`) are dispatched asynchronously using NATS JetStream. 
* The **Interview Service** acts as an event producer.
* The **Notification Service** acts as a subscriber, persisting notifications when events arrive.

### 3. Agentic AI Recruiter Crew
Intelligent resume screening and interview planning use a collaborative multi-agent loop managed by **CrewAI** and **LangGraph**:
1. **ATS Matcher Agent**: Evaluates resume credentials against target job skills.
2. **Interview Designer Agent**: Identifies technical experience gaps and generates custom coding problems.
3. **LangGraph Router**: Governs transitions between evaluation, code execution checks, and final reviews.
