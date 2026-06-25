# AI / ML

`ai-ml` contains FastAPI services used by the HireFlow intelligence layer.

## Active services in the local platform

- `ats-scoring`: scores resumes against role keyword banks
- `mock-interview`: generates and evaluates interview questions
- `job-recommender`: ranks jobs against resume skills and text
- `rag-engine`: hybrid retrieval over seeded knowledge and vector matches
- `vector-db-hub`: local JSON-backed vector store with upsert and query endpoints
- `hireflow-ai-orchestrator`: runs a multi-step candidate intelligence pipeline

## Research and extension modules

- `nlp-intelligence`, `ml-engine`, `dl-engine`, `open-cv-vision`, and nested `nlp/*` services are forward-looking modules for deeper production AI expansion

## How to implement more here

- Keep transport contracts small and JSON-native
- Prefer stateless FastAPI request handlers
- Put durable artifacts under service-local `data/` or a mounted volume
- When promoting a prototype to production, add queue-based async execution and managed vector storage
