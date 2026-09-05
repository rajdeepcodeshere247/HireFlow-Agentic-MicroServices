from fastapi import FastAPI
from pydantic import BaseModel
import json
import urllib.request

from observability import OrchestratorTracer

app = FastAPI(title="hireflow-ai-orchestrator")

SERVICE_MAP = {
    "rag": "http://rag-engine:8130/v1/retrieve",
    "vector_db": "http://vector-db-hub:8140/v1/upsert",
    "ats": "http://ats-scoring:8101/score",
    "mock_interview": "http://mock-interview:8110/generate",
    "job_recommender": "http://job-recommender:8120/recommend",
}


class CandidatePipelineRequest(BaseModel):
    candidate_id: str
    role_id: str
    resume_text: str
    job_description: str
    interview_session_id: str


def post_json(url: str, payload: dict) -> dict:
    request = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=4) as response:
            return json.loads(response.read().decode("utf-8"))
    except Exception as exc:
        return {"status": "unavailable", "target": url, "error": str(exc)}


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "service": "hireflow-ai-orchestrator", "connected_services": SERVICE_MAP}


@app.get("/v1/pipeline/plan")
def pipeline_plan() -> dict:
    return {
        "platform": "HireFlow AI",
        "workflow": [
            "1. Ingest resume and JD into vector storage",
            "2. Retrieve context with RAG hybrid search",
            "3. Score ATS fit",
            "4. Prepare mock interview question plan",
            "5. Return orchestrated candidate intelligence contract",
        ],
        "service_map": SERVICE_MAP,
    }


@app.post("/v1/pipeline/run")
def run_pipeline(payload: CandidatePipelineRequest) -> dict:
    tracer = OrchestratorTracer(workflow_name="candidate-orchestration-pipeline")

    # Step 1: Vector storage ingestion span
    s_vec = tracer.start_span("vector_db_ingest", span_type="retrieval", input_payload={"candidate_id": payload.candidate_id})
    vector_write = post_json(SERVICE_MAP["vector_db"], {
        "vector_id": f"candidate-{payload.candidate_id}",
        "source": "candidate-profile",
        "text": f"{payload.resume_text}\n{payload.job_description}",
        "metadata": {
            "candidate_id": payload.candidate_id,
            "role_id": payload.role_id,
            "title": f"Candidate {payload.candidate_id} profile",
        },
    })
    s_vec.prompt_tokens = len(payload.resume_text.split()) * 2
    s_vec.finish(status="success" if vector_write.get("status") != "unavailable" else "error", output=vector_write)

    # Step 2: RAG Retrieval span
    s_rag = tracer.start_span("rag_hybrid_retrieval", span_type="retrieval", input_payload={"query": payload.job_description})
    rag_context = post_json(SERVICE_MAP["rag"], {
        "query": payload.job_description,
        "top_k": 4,
        "semantic_weight": 0.7,
    })
    s_rag.prompt_tokens = len(payload.job_description.split()) * 2
    s_rag.finish(status="success" if rag_context.get("status") != "unavailable" else "error", output=rag_context)

    # Step 3: ATS Scoring span
    s_ats = tracer.start_span("ats_scoring_evaluation", span_type="llm", input_payload={"role": payload.role_id})
    ats_score = post_json(SERVICE_MAP["ats"], {
        "resumeText": payload.resume_text,
        "targetRole": payload.role_id,
    })
    s_ats.prompt_tokens = 300
    s_ats.completion_tokens = 80
    s_ats.finish(status="success" if ats_score.get("status") != "unavailable" else "error", output=ats_score)

    # Step 4: Mock Interview Question Generation span
    s_mock = tracer.start_span("mock_interview_generator", span_type="agent", input_payload={"focus": payload.role_id})
    mock_plan = post_json(SERVICE_MAP["mock_interview"], {
        "roleFocus": payload.role_id,
        "level": "Mid-Level",
        "interviewType": "Technical",
        "count": 4,
    })
    s_mock.prompt_tokens = 450
    s_mock.completion_tokens = 220
    s_mock.finish(status="success" if mock_plan.get("status") != "unavailable" else "error", output=mock_plan)

    return {
        "candidate_id": payload.candidate_id,
        "role_id": payload.role_id,
        "execution": {
            "vector_db": vector_write,
            "rag": rag_context,
            "ats": ats_score,
            "mock_interview": mock_plan,
        },
        "summary": {
            "ats_score": ats_score.get("score"),
            "recommended_question_count": len(mock_plan.get("questions", [])),
            "context_chunks": len(rag_context.get("chunks", [])),
        },
        "telemetry_trace": tracer.to_langfuse_trace(),
        "next": "Persist results to downstream ranking and decision-support workflows.",
    }

