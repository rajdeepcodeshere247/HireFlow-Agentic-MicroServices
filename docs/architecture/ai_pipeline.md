# Agentic AI Recruiter Pipeline

This diagram shows the asynchronous Multi-Agent Crew loop, LangGraph state routers, and Graph-RAG skill indexing.

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart TD
    classDef graph fill:#f5f3ff,stroke:#7c3aed,stroke-width:1px;
    classDef agent fill:#eff6ff,stroke:#2563eb,stroke-width:1px;
    classDef action fill:#fff7ed,stroke:#d97706,stroke-width:1px;

    Source[Candidate Resume File] -->|Input| Llama[LlamaIndex Parse]:::action
    Llama -->|Extract entities| Neo4j[(Neo4j Graph Database)]
    
    subgraph LangGraph_Loop ["LangGraph Decision State Graph"]
        InitState[State: Initialize Match]:::graph --> EvaluateATS[State: Run CrewAI Scan]:::graph
        EvaluateATS --> EvaluateSandbox[State: Sandbox Code Match]:::graph
        
        EvaluateSandbox -->|Passes| ReviewState[State: Recruit Review]:::graph
        EvaluateSandbox -->|Fails compiling| FailState[State: flag exception]:::graph
    end

    subgraph CrewAI_Team ["CrewAI Recruiter Agent Crew"]
        Scanner[ATS Matcher Agent]:::agent
        Planner[Interview Designer Agent]:::agent
        
        Scanner -->|Task 1: Evaluate skills match| Planner
        Planner -->|Task 2: Design gap exercises| EvaluateATS
    end
    
    EvaluateATS -.-> Scanner
    
    ReviewState -->|Generate Profile| LLM[Gemini Pro LLM Engine]:::action
    LLM -->|Output| Dashboard[Render Sourcing Recommendation]
```
