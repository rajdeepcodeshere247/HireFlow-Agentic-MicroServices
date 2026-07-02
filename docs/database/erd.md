# Database Entity-Relationship (ER) Diagram

This diagram maps out our PostgreSQL database schemas, fields, and relational boundaries.

```mermaid
%%{init: {'theme': 'neutral'}}%%
erDiagram
    USER {
        string id PK
        string email UK
        string password
        string role "CANDIDATE | INTERVIEWER | RECRUITER | ADMIN"
        string targetRole
        datetime createdAt
    }
    
    PROFILE {
        string id PK
        string userId FK
        string resumeUrl
        string parsedText
        json atsScreeningData
        datetime updatedAt
    }

    INTERVIEW {
        string id PK
        string candidateId FK
        string interviewerId FK
        string title
        datetime scheduledAt
        string status "PENDING | SCHEDULED | COMPLETED | CANCELLED"
        string roomId
    }

    FEEDBACK {
        string id PK
        string interviewId FK
        int rating
        string verdict "HIRE | NO_HIRE | STRONG_HIRE | LEAN_HIRE"
        string comments
        datetime createdAt
    }

    NOTIFICATION {
        string id PK
        string userId FK
        string type "INTERVIEW_SCHEDULED | INTERVIEW_FEEDBACK | SYSTEM"
        string title
        string message
        json metadata
        boolean read
        datetime createdAt
    }

    USER ||--o| PROFILE : has
    USER ||--o{ INTERVIEW : candidates
    USER ||--o{ INTERVIEW : interviewers
    INTERVIEW ||--o| FEEDBACK : obtains
    USER ||--o{ NOTIFICATION : receives
```
