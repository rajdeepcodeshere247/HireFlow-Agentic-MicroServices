# Event-Driven Architecture Diagram

This diagram displays the flow of asynchronous recruitment events through NATS JetStream.

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart TD
    classDef pub fill:#eff6ff,stroke:#2563eb,stroke-width:1px;
    classDef sub fill:#f5f3ff,stroke:#7c3aed,stroke-width:1px;
    classDef broker fill:#fff7ed,stroke:#d97706,stroke-width:2px;

    Int[Interview Service]:::pub
    
    subgraph Stream ["NATS JetStream (HIREFLOW_STREAM)"]
        NATS[Subject: hireflow.*]:::broker
    end
    
    subgraph Subscribers ["Event Consumers"]
        Notify[Notification Service]:::sub
        Record[Recording Service]:::sub
        Analytics[Analytics Service]:::sub
    end

    Int -->|Publish: `hireflow.interview.scheduled`| NATS
    Int -->|Publish: `hireflow.interview.feedback_posted`| NATS
    
    NATS -->|Subscribe: `hireflow.interview.scheduled`| Notify
    NATS -->|Subscribe: `hireflow.interview.scheduled`| Record
    
    NATS -->|Subscribe: `hireflow.interview.feedback_posted`| Notify
    NATS -->|Subscribe: `hireflow.interview.feedback_posted`| Analytics

    Notify -->|Action| Alert[Send User Alert]
    Record -->|Action| Video[Initialize S3 Stream]
    Analytics -->|Action| Score[Recalculate Averages]
```
