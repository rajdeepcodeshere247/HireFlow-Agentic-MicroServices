# CI/CD Pipeline Diagram

This diagram displays the execution states of our automated GitHub Actions workflow pipelines.

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart TD
    Dev[Developer git push] -->|Trigger Push/PR| GHA[GitHub Actions Runner]
    
    subgraph Verify ["1. Verification Jobs"]
        GHA --> NodeInstall[Install Node Modules]
        GHA --> PySetup[Setup Python Env]
        
        NodeInstall --> NPM_Build[Compile & Test TS/JS Services]
        PySetup --> Flake8[Lint with Flake8]
    end
    
    subgraph Quality ["2. Scheduled Audits"]
        GHA --> Audit[NPM Audit]
        GHA --> PyAudit[pip-audit requirements]
    end

    subgraph BuildPush ["3. Release Docker Container (On Release Tag v*)"]
        NPM_Build -->|Tag push `v*`| Buildx[Docker Buildx compile]
        Buildx -->|Matrix builds| Frontend[Build Front-facing Image]
        Buildx -->|Matrix builds| AuthSvc[Build Auth Image]
        Buildx -->|Matrix builds| CodeSvc[Build Code Sandbox Image]
        
        Frontend --> PushCR[Push to ghcr.io Registry]
        AuthSvc --> PushCR
        CodeSvc --> PushCR
    end

    PushCR -->|ArgoCD sync| EKS[Deploy pods to AWS EKS Cluster]
```
