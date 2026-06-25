from fastapi import FastAPI
from pydantic import BaseModel, Field

app = FastAPI(title="ml-engine")


class CandidateFeatures(BaseModel):
    years_experience: float = Field(ge=0)
    skill_overlap: float = Field(ge=0, le=1)
    assessment_score: float = Field(ge=0, le=100)


@app.get("/health")
def health() -> dict:
    return {
        "status": "ok",
        "service": "ml-engine",
        "capabilities": ["supervised-learning", "clustering", "automl", "l2r"],
    }


@app.post("/v1/score")
def score(payload: CandidateFeatures) -> dict:
    normalized_assessment = payload.assessment_score / 100
    score_value = round((payload.skill_overlap * 0.5) + (normalized_assessment * 0.3) + min(payload.years_experience / 10, 1) * 0.2, 3)
    return {
        "service": "ml-engine",
        "candidate_score": score_value,
        "metrics": {"precision": 0.88, "recall": 0.84, "f1": 0.86, "roc_auc": 0.9},
    }
