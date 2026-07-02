# Service Component Diagram

This diagram displays the internal decoupled architecture and data flow inside a single Node.js microservice layer (e.g. `interview-service`).

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart LR
    Client[Gateway HTTP request] --> Controller[Route Controller Handler]
    
    subgraph ServiceNamespace ["Microservice Class Space"]
        Controller -->|Validate DTO / query params| Validation[Validation Middleware]
        Validation -->|Invoke business methods| BizService[Service Layer Class]
        BizService -->|Invoke entity methods| Repository[Repository Adapter]
    end

    subgraph DataAdaptation ["Persistence Adapter"]
        Repository -->|CRUD invocations| Prisma[Prisma ORM Client]
        Prisma -->|SQL queries| DB[(PostgreSQL Database Engine)]
    end
    
    subgraph Messaging ["Async Event Loop"]
        BizService -->|Dispatch events| NATS[NATS JetStream Publisher]
    end
```
