# Monorepo Folder Structure

This diagram displays the high-level organization of code directories in this repository.

```mermaid
%%{init: {'theme': 'neutral'}}%%
graph TD
    Root[hireflow-monorepo root]
    
    Root --> Apps[apps/]
    Apps --> Frontend[frontend/ - Next.js UI dashboards]
    Apps --> Gateway[gateway/ - Express route routing gateway proxy]
    
    Root --> Services[services/]
    Services --> AuthSvc[auth-service/ - JWT keys]
    Services --> UserSvc[user-service/ - Candidate profiles]
    Services --> IntSvc[interview-service/ - Scheduling loops]
    Services --> CodeExec[code-execution-service/ - Sandboxed compiler executor]
    Services --> Shared[shared/ - Prisma schemas and platforms helper modules]
    
    Root --> AIML[ai-ml/]
    AIML --> Crew[agentic-ai/ - CrewAI multi-agent tools]
    AIML --> GraphRAG[graph-rag/ - LlamaIndex Neo4j construct]
    AIML --> FT[fine-tuning/ - LoRA and quantization weights]
    
    Root --> Docs[docs/]
    Docs --> Arch[architecture/ - Detailed Mermaid diagrams suite]
    
    Root --> Infra[infra/]
    Infra --> Docker[docker/ - Dockerfiles stack]
    Infra --> K8s[kubernetes/ - Deployments and virtual service settings]
    
    Root --> Scripts[scripts/ - Operational developer shell scripts]
    Root --> Postman[postman/ - Postman Collections]
```
