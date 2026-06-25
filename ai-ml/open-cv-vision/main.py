from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="open-cv-vision")


class VisionRequest(BaseModel):
    session_id: str


@app.get("/health")
def health() -> dict:
    return {
        "status": "ok",
        "service": "open-cv-vision",
        "features": [
            "face-detection",
            "emotion-detection",
            "gaze-estimation",
            "gesture-recognition",
            "pose-estimation-mediapipe",
            "behavior-analysis",
        ],
    }


@app.post("/v1/analyze")
def analyze(payload: VisionRequest) -> dict:
    return {
        "service": "open-cv-vision",
        "session_id": payload.session_id,
        "engagement_score": 0.82,
        "signals": {"attention": "high", "confidence": "medium-high", "stress": "low"},
    }
