from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import re
import math

app = FastAPI(title="HireFlow ATS Scoring Microservice", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Role-specific keyword banks ───
ROLE_KEYWORDS = {
    "frontend engineer": {
        "technical": ["react", "javascript", "typescript", "css", "html", "next.js", "vue", "angular", "webpack", "vite", "tailwind", "sass", "redux", "graphql", "rest api", "responsive design", "web performance", "accessibility", "testing", "jest", "cypress"],
        "soft": ["collaboration", "communication", "mentoring", "agile", "scrum", "code review", "documentation"],
    },
    "backend engineer": {
        "technical": ["node.js", "express", "python", "java", "postgresql", "mysql", "mongodb", "redis", "docker", "kubernetes", "rest", "graphql", "microservices", "api design", "sql", "nosql", "aws", "gcp", "ci/cd", "testing", "security"],
        "soft": ["system design", "scalability", "reliability", "monitoring", "debugging", "architecture"],
    },
    "product designer": {
        "technical": ["figma", "sketch", "adobe xd", "design systems", "prototyping", "wireframing", "user research", "usability testing", "interaction design", "visual design", "typography", "color theory", "responsive design", "accessibility", "information architecture"],
        "soft": ["empathy", "stakeholder management", "presentation", "iteration", "feedback", "collaboration"],
    },
    "data analyst": {
        "technical": ["sql", "python", "r", "tableau", "power bi", "excel", "statistics", "a/b testing", "data modeling", "etl", "data visualization", "machine learning", "pandas", "numpy", "jupyter", "data warehousing"],
        "soft": ["analytical thinking", "storytelling", "business acumen", "communication", "problem-solving"],
    },
    "devops engineer": {
        "technical": ["docker", "kubernetes", "terraform", "ansible", "aws", "gcp", "azure", "ci/cd", "jenkins", "github actions", "linux", "bash", "monitoring", "prometheus", "grafana", "elk", "security", "networking", "load balancing", "infrastructure as code"],
        "soft": ["automation", "reliability", "incident response", "documentation", "collaboration"],
    },
    "full stack developer": {
        "technical": ["react", "node.js", "javascript", "typescript", "python", "sql", "nosql", "rest api", "graphql", "docker", "aws", "git", "testing", "ci/cd", "html", "css", "mongodb", "postgresql"],
        "soft": ["problem-solving", "communication", "agile", "full lifecycle", "collaboration"],
    },
    "ml engineer": {
        "technical": ["python", "tensorflow", "pytorch", "scikit-learn", "deep learning", "machine learning", "nlp", "computer vision", "data pipeline", "model deployment", "mlops", "feature engineering", "statistics", "numpy", "pandas", "docker", "aws", "gcp"],
        "soft": ["research", "experimentation", "communication", "problem-solving", "collaboration"],
    },
}

# ─── Action verbs for resume quality ───
ACTION_VERBS = [
    "led", "built", "designed", "implemented", "developed", "created", "managed",
    "improved", "increased", "reduced", "optimized", "architected", "delivered",
    "launched", "spearheaded", "mentored", "established", "automated", "streamlined",
    "scaled", "migrated", "integrated", "analyzed", "resolved", "transformed",
]


class ScoreRequest(BaseModel):
    resumeText: str
    targetRole: str = "Software Engineer"


class ScoreResponse(BaseModel):
    score: int
    summary: str
    matchedKeywords: List[str]
    missingKeywords: List[str]
    suggestions: List[str]
    categoryScores: dict
    source: str = "ats-microservice"


def get_keywords_for_role(role: str) -> dict:
    role_lower = role.lower().strip()
    for key, keywords in ROLE_KEYWORDS.items():
        if key in role_lower or role_lower in key:
            return keywords
    # Default generic keywords
    return {
        "technical": ["programming", "software", "development", "testing", "api", "database", "cloud", "git", "agile"],
        "soft": ["communication", "teamwork", "problem-solving", "leadership"],
    }


def detect_sections(text: str) -> dict:
    """Detect resume sections for formatting score."""
    text_lower = text.lower()
    sections = {
        "experience": any(w in text_lower for w in ["experience", "work history", "employment"]),
        "education": any(w in text_lower for w in ["education", "degree", "university", "college"]),
        "skills": any(w in text_lower for w in ["skills", "technologies", "proficiency"]),
        "summary": any(w in text_lower for w in ["summary", "objective", "profile", "about"]),
        "projects": any(w in text_lower for w in ["projects", "portfolio"]),
    }
    return sections


def count_metrics(text: str) -> int:
    """Count quantified metrics (numbers, percentages) in resume."""
    patterns = [
        r'\d+%',           # percentages
        r'\$[\d,]+',       # dollar amounts
        r'\d+\+?\s*years', # years of experience
        r'\d+x',           # multipliers
        r'\d{2,}',         # significant numbers
    ]
    count = 0
    for pattern in patterns:
        count += len(re.findall(pattern, text))
    return count


@app.get("/health")
def health():
    return {"status": "ok", "service": "ats-scoring", "version": "1.0.0"}


@app.post("/score", response_model=ScoreResponse)
def score_resume(req: ScoreRequest):
    text = req.resumeText.lower()
    role_keywords = get_keywords_for_role(req.targetRole)

    all_keywords = role_keywords["technical"] + role_keywords["soft"]
    matched = [kw for kw in all_keywords if kw in text]
    missing = [kw for kw in all_keywords if kw not in text]

    # ─── Category Scores ───

    # 1. Keyword density (how many role keywords are present)
    keyword_score = min(100, round((len(matched) / max(len(all_keywords), 1)) * 100))

    # 2. Formatting (section detection)
    sections = detect_sections(req.resumeText)
    sections_found = sum(1 for v in sections.values() if v)
    formatting_score = min(100, round((sections_found / 5) * 100))

    # 3. Action verbs
    verbs_found = [v for v in ACTION_VERBS if v in text]
    action_verb_score = min(100, round((len(verbs_found) / 8) * 100))

    # 4. Metrics/quantification
    metrics_count = count_metrics(req.resumeText)
    metrics_score = min(100, round((metrics_count / 5) * 100))

    # ─── Overall Score (weighted) ───
    overall = round(
        keyword_score * 0.35 +
        formatting_score * 0.20 +
        action_verb_score * 0.25 +
        metrics_score * 0.20
    )

    # ─── Summary ───
    if overall >= 85:
        summary = "Excellent match — resume is well-optimized for this role."
    elif overall >= 70:
        summary = "Strong match — minor improvements could boost your score."
    elif overall >= 50:
        summary = "Moderate match — consider adding more relevant keywords and metrics."
    else:
        summary = "Needs improvement — review the suggestions below to optimize."

    # ─── Suggestions ───
    suggestions = []
    if keyword_score < 70:
        top_missing = missing[:3]
        suggestions.append(f"Add these high-impact keywords: {', '.join(top_missing)}")
    if action_verb_score < 70:
        suggestions.append("Use stronger action verbs like 'Architected', 'Spearheaded', 'Optimized'.")
    if metrics_score < 60:
        suggestions.append("Quantify your achievements with specific numbers, percentages, or dollar amounts.")
    if formatting_score < 60:
        suggestions.append("Ensure your resume has clear sections: Summary, Experience, Skills, Education.")
    if not suggestions:
        suggestions.append("Your resume is well-optimized! Consider tailoring it further for specific job descriptions.")

    return ScoreResponse(
        score=overall,
        summary=summary,
        matchedKeywords=matched[:15],
        missingKeywords=missing[:10],
        suggestions=suggestions,
        categoryScores={
            "keywordDensity": keyword_score,
            "formattingFit": formatting_score,
            "actionVerbs": action_verb_score,
            "quantifiedMetrics": metrics_score,
        },
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8101)
