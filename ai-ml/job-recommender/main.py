from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(title="HireFlow Job Recommender Microservice", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

class RecommendRequest(BaseModel):
    resumeSkills: List[str] = []
    resumeText: str = ""
    jobs: List[dict] = []

@app.get("/health")
def health():
    return {"status": "ok", "service": "job-recommender"}

@app.post("/recommend")
def recommend(req: RecommendRequest):
    results = []
    resume_skills = set(s.lower() for s in req.resumeSkills)
    resume_lower = req.resumeText.lower()

    for job in req.jobs:
        required = [s.lower() for s in job.get("requiredSkills", [])]
        if not required:
            continue
        matched = [s for s in required if s in resume_skills or s in resume_lower]
        match_score = round((len(matched) / len(required)) * 100) if required else 0
        reason_parts = []
        if matched:
            reason_parts.append(f"Matched skills: {', '.join(matched[:5])}")
        missing = [s for s in required if s not in matched]
        if missing:
            reason_parts.append(f"Missing: {', '.join(missing[:3])}")

        results.append({
            "jobId": job.get("id"),
            "jobTitle": job.get("title"),
            "matchScore": match_score,
            "matchedSkills": matched,
            "missingSkills": missing[:5],
            "reason": ". ".join(reason_parts) if reason_parts else "No skill data available.",
        })

    results.sort(key=lambda x: x["matchScore"], reverse=True)
    return {"recommendations": results, "source": "job-recommender-microservice"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8120)
