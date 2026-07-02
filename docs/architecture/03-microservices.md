# Microservices Architecture Diagram

This diagram displays the synchronous HTTP routes versus asynchronous NATS JetStream event publishing channels inside our service cluster.

```mermaid
%%{init: {'theme': 'neutral'}}%%
graph LR
    classDef sync fill:#ecfdf5,stroke:#059669,stroke-width:1px;
    classDef async fill:#faf5ff,stroke:#7c3aed,stroke-width:1px;

    GW[API Gateway Proxy]
    
    subgraph Sync ["Synchronous HTTP Boundaries"]
        Auth[Auth Service]:::sync
        User[User Service]:::sync
        Code[Code Execution]:::sync
        Int[Interview Service]:::sync
    end
    
    subgraph Async ["Asynchronous Event Loop"]
        NATS[NATS JetStream Stream]
        Notify[Notification Service]:::async
        Record[Recording Service]:::async
    end

    GW -->|POST /auth| Auth
    GW -->|GET /candidates| User
    GW -->|POST /execute| Code
    GW -->|POST /interviews| Int

    Int -->|Publish `interview.scheduled`| NATS
    Int -->|Publish `interview.feedback`| NATS
    
    NATS -->|Subscribe| Notify
    NATS -->|Subscribe| Record
```
