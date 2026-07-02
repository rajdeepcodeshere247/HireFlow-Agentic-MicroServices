# Request Flow Diagram

This flow diagram maps out what happens step-by-step when a candidate uploads a resume for ATS matching and AI scoring.

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart TD
    Candidate[Candidate Browser] -->|1. Submit Resume File| Gateway[API Gateway / BFF]
    Gateway -->|2. Forward Request| UserSvc[User Service]
    
    subgraph WasmParse ["Client-Side/Local Fast Parsing"]
        UserSvc -->|3. Feed File Buffer| RustWasm[Rust-based WASM Parser]
        RustWasm -->|4. Return Plain Text| UserSvc
    end
    
    UserSvc -->|5. Request Evaluation| AISvc[AI Agent Service]
    
    subgraph AIPipeline ["AI Orchestration Crew"]
        AISvc -->|6. Run ATS Screening Task| ATS[ATS Matcher Agent]
        ATS -->|7. Query Skill Graph| Neo4j[(Neo4j Graph Database)]
        Neo4j -->|8. Return Skill Nodes| ATS
        ATS -->|9. Generate Match Verdict| AISvc
    end
    
    AISvc -->|10. Store Score & Analysis| DB[(PostgreSQL Database)]
    UserSvc -->|11. Index Profile Text| ES[(Elasticsearch Search Engine)]
    
    UserSvc -->|12. Return Final Score & Review| Gateway
    Gateway -->|13. Render Dashboard feedback| Candidate
```
