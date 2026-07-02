# Core Flow Sequence Diagrams

These sequence diagrams map out calls and responses between components over time for key features.

---

## 1. User Authentication & Login Flow

```mermaid
sequenceDiagram
    autonumber
    actor Candidate as User Browser
    participant GW as API Gateway Proxy
    participant Auth as Auth Service
    participant DB as PostgreSQL DB

    Candidate->>GW: POST /api/auth/login {email, password}
    GW->>Auth: Forward /auth/login
    Auth->>DB: Find unique user by email
    DB-->>Auth: Return User Record + PassHash
    Auth->>Auth: Validate password hash matches
    Auth->>Auth: Sign JWT token containing Role/UserId
    Auth-->>GW: Return {jwtToken, user}
    GW-->>Candidate: Return JWT Token response
```

---

## 2. Mock Interview Scheduling (Event-Driven)

```mermaid
sequenceDiagram
    autonumber
    actor Recruiter as Recruiter Dashboard
    participant GW as API Gateway Proxy
    participant Int as Interview Service
    participant NATS as NATS JetStream Bus
    participant Notify as Notification Service
    participant DB as PostgreSQL DB

    Recruiter->>GW: POST /api/interviews {candidateId, scheduledAt}
    GW->>Int: Forward /interviews
    Int->>DB: Write Interview Row in DB (PENDING status)
    DB-->>Int: Return Interview Object
    Int->>NATS: Publish "hireflow.interview.scheduled" event payload
    Int-->>GW: Return interview object confirmation
    GW-->>Recruiter: Render success feedback in UI
    
    Note over NATS, Notify: Asynchronous Subscription Loop
    NATS-->>Notify: Deliver "hireflow.interview.scheduled" event message
    Notify->>DB: Create candidate & interviewer notification rows
    DB-->>Notify: Confirm writes
    Notify->>Notify: Dispatch WS notification alert to user screens
```

---

## 3. Sandboxed Code Snippet Compilation

```mermaid
sequenceDiagram
    autonumber
    actor Candidate as Candidate Workspace (Monaco)
    participant GW as API Gateway Proxy
    participant Sandbox as Code Execution Service
    participant Host as Isolated Docker Runtime / Compilers

    Candidate->>GW: POST /api/execute {compiler, code}
    GW->>Sandbox: Forward /execute {language, source}
    Sandbox->>Host: Create tmp folder + write solution file (e.g. solution.cpp)
    Sandbox->>Host: Exec compiler subprocess (e.g. g++ -O3 solution.cpp)
    alt Compilation Failed
        Host-->>Sandbox: Return compilation stderr
        Sandbox-->>GW: Return {success: false, compile_stderr: err}
        GW-->>Candidate: Display compiler warning details in terminal
    else Compilation Succeeded
        Sandbox->>Host: Run compiled binary (e.g. solution.out)
        Host-->>Sandbox: Return stdout + run stderr
        Sandbox-->>GW: Return {success: true, stdout, stderr}
        GW-->>Candidate: Render execution results in console
    end
    Sandbox->>Host: Remove temp directory recursive
```
