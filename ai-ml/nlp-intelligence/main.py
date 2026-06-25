from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="nlp-intelligence")


class NlpRequest(BaseModel):
    resume_text: str
    job_description: str


@app.get("/health")
def health() -> dict:
    return {
        "status": "ok",
        "service": "nlp-intelligence",
        "features": [
            "resume-parsing",
            "ner-skill-extraction",
            "semantic-similarity",
            "summarization",
            "qa",
            "topic-modeling",
            "sentiment-analysis",
        ],
    }


@app.post("/v1/analyze")
def analyze(payload: NlpRequest) -> dict:
    return {
        "service": "nlp-intelligence",
        "entities": {"skills": ["python", "system design", "nlp"], "years": "5+"},
        "role_prediction": "Senior ML Engineer",
        "semantic_match": 0.87,
        "summary": payload.resume_text[:180],
        "fit_rationale": "Candidate has strong overlap with transformer, MLOps, and recommendation experience.",
    }
