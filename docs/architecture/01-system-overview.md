# System Overview Diagram

This diagram displays the flow of user actions from client devices through our frontends, gateways, individual microservices, the event bus, and core data engines.

```mermaid
%%{init: {'theme': 'neutral', 'themeVariables': { 'primaryColor': '#E0F2FE', 'edgeColor': '#475569', 'nodeBorder': '#0284C7' }}}%%
graph TD
    classDef client fill:#f0fdf4,stroke:#16a34a,stroke-width:2px;
    classDef gateway fill:#fef2f2,stroke:#dc2626,stroke-width:2px;
    classDef service fill:#eff6ff,stroke:#2563eb,stroke-width:2px;
    classDef msg fill:#faf5ff,stroke:#7c3aed,stroke-width:2px;
    classDef db fill:#fff7ed,stroke:#ea580c,stroke-width:2px;

    User([Recruitment Staff & Candidates]) --> Client[Next.js Frontend Shell]:::client
    Client -->|HTTP / WebSockets| Gateway[Express API Gateway Proxy]:::gateway
    
    Gateway -->|JWT Validate| Auth[Auth Service :4001]:::service
    Gateway -->|Candidate profile| UserSvc[User Service :4002]:::service
    Gateway -->|Scheduler API| Interview[Interview Service :4003]:::service
    Gateway -->|Sandbox runs| CodeExec[Code Execution Service :4004]:::service
    
    Interview -->|Publish events| NATS[NATS JetStream Bus]:::msg
    NATS -->|Subscribe| Notify[Notification Service :4005]:::service
    
    UserSvc -->|Sync read/write| Postgres[(PostgreSQL DB)]:::db
    Auth -->|Credentials| Postgres
    Interview -->|Schedules| Postgres
    Notify -->|Persist alerts| Postgres
    
    CodeExec -->|Cache run state| Redis[(Redis Cache)]:::db
    UserSvc -->|Index resumes| Elasticsearch[(Elasticsearch Engine)]:::db
    
    UserSvc -->|Skills Proximity| Neo4j[(Neo4j Graph Database)]:::db
    Interview -->|Pacing logs| Cassandra[(Cassandra Log Store)]:::db
```
