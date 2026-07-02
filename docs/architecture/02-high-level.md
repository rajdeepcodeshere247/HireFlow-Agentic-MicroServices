# High-Level Architecture Diagram

This diagram displays the technology boundaries layered from top to bottom (ingress down to persistent systems).

```mermaid
%%{init: {'theme': 'neutral', 'themeVariables': { 'primaryColor': '#F1F5F9', 'edgeColor': '#475569', 'nodeBorder': '#64748B' }}}%%
flowchart TD
    subgraph UI ["1. Ingress & Client"]
        Browser[Next.js Client Engine]
    end
    
    subgraph Route ["2. Routing Proxy"]
        Gateway[Express API Gateway / BFF]
    end
    
    subgraph Logic ["3. Microservice Core"]
        Auth[Auth Service]
        User[User Service]
        Interview[Interview Service]
        Code[Code Execution]
        Notify[Notification Svc]
    end
    
    subgraph Bus ["4. Event Broker"]
        NATS[NATS JetStream Broker]
    end
    
    subgraph Persistence ["5. Polyglot Databases"]
        Postgres[(PostgreSQL)]
        Redis[(Redis Cache)]
        ES[(Elasticsearch)]
        Neo4j[(Neo4j Graph)]
        Cass[(Cassandra Store)]
    end
    
    subgraph AI ["6. Cognitive Agent Layer"]
        CrewAI[CrewAI Multi-Agents]
        LangGraph[LangGraph State Router]
        Llama[LlamaIndex Knowledge Graph]
    end

    Browser -->|HTTP / WS| Gateway
    Gateway -->|REST Calls| Logic
    Logic -->|Decoupled Events| Bus
    Logic -->|SQL/NoSQL Reads| Persistence
    Logic -.->|AI evaluation calls| AI
    AI -.->|Skills relations| Neo4j
```
