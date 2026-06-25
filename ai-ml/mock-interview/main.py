from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import random, re

app = FastAPI(title="HireFlow Mock Interview Microservice", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

QUESTION_BANK = {
    "frontend engineer": {
        "technical": [
            {"question": "Explain virtual DOM and reconciliation in React.", "difficulty": "Medium", "hints": ["Diffing algorithm", "Performance"]},
            {"question": "How would you optimize a slow React app with large lists?", "difficulty": "Hard", "hints": ["Virtualization", "React.memo"]},
            {"question": "What are Web Vitals and how do you improve them?", "difficulty": "Medium", "hints": ["LCP, FID, CLS"]},
            {"question": "Explain CSS Box Model and flexbox vs Grid.", "difficulty": "Easy", "hints": ["1D vs 2D"]},
            {"question": "How do you handle state management at scale?", "difficulty": "Hard", "hints": ["Local vs global", "Zustand/Redux"]},
        ],
        "behavioral": [
            {"question": "Tell me about refactoring a large codebase.", "difficulty": "Medium", "hints": ["Strategy", "Testing"]},
            {"question": "How do you handle designer disagreements?", "difficulty": "Easy", "hints": ["Communication"]},
        ],
    },
    "backend engineer": {
        "technical": [
            {"question": "SQL vs NoSQL — when to use each?", "difficulty": "Medium", "hints": ["ACID vs BASE"]},
            {"question": "Design a rate limiter for an API.", "difficulty": "Hard", "hints": ["Token bucket", "Redis"]},
            {"question": "What is the N+1 problem and how to fix it?", "difficulty": "Medium", "hints": ["Eager loading"]},
            {"question": "Explain event-driven architecture trade-offs.", "difficulty": "Hard", "hints": ["Message queues"]},
        ],
        "behavioral": [
            {"question": "Tell me about a production incident you handled.", "difficulty": "Medium", "hints": ["Root cause", "Post-mortem"]},
        ],
    },
}

DEFAULT_QUESTIONS = [
    {"question": "Describe a complex technical challenge you solved.", "difficulty": "Medium", "category": "Technical", "hints": ["Approach", "Outcome"]},
    {"question": "How do you approach learning new technologies?", "difficulty": "Easy", "category": "Behavioral", "hints": ["Resources"]},
    {"question": "Explain clean code and SOLID principles.", "difficulty": "Medium", "category": "Technical", "hints": ["Examples"]},
    {"question": "Tell me about tight deadline pressure.", "difficulty": "Easy", "category": "Behavioral", "hints": ["Prioritization"]},
    {"question": "Design a simple chat application.", "difficulty": "Medium", "category": "System Design", "hints": ["Real-time", "Storage"]},
]

class GenerateRequest(BaseModel):
    roleFocus: str = "Software Engineer"
    level: str = "Mid-Level"
    interviewType: str = "Technical"
    count: int = 5

class EvaluateRequest(BaseModel):
    question: str
    answer: str
    roleFocus: str = "Software Engineer"

@app.get("/health")
def health():
    return {"status": "ok", "service": "mock-interview"}

@app.post("/generate")
def generate_questions(req: GenerateRequest):
    role_lower = req.roleFocus.lower()
    role_qs = None
    for key in QUESTION_BANK:
        if key in role_lower or role_lower in key:
            role_qs = QUESTION_BANK[key]
            break

    pool = []
    if role_qs:
        for cat, qs in role_qs.items():
            for q in qs:
                pool.append({**q, "category": cat.title()})
    if len(pool) < req.count:
        pool.extend(DEFAULT_QUESTIONS)

    random.shuffle(pool)
    selected = pool[:req.count]
    questions = [{"id": i+1, **q} for i, q in enumerate(selected)]

    return {
        "questions": questions,
        "sessionTips": ["Use STAR method for behavioral Qs.", "Think aloud for technical Qs.", "Ask clarifying questions."],
        "source": "mock-interview-microservice",
    }

@app.post("/evaluate")
def evaluate_answer(req: EvaluateRequest):
    answer = req.answer.strip()
    words = answer.split()
    wc = len(words)

    clarity = min(100, 40 + (wc // 10) * 8) if wc > 10 else 30
    tech_terms = ["algorithm", "architecture", "design", "pattern", "database", "api", "performance", "testing", "scalability"]
    depth = min(100, 40 + sum(10 for t in tech_terms if t in answer.lower()))
    has_nums = bool(re.search(r'\d+', answer))
    examples = min(100, 40 + (25 if has_nums else 0) + (20 if wc > 50 else 0))
    communication = min(100, 50 + (20 if any(w in answer.lower() for w in ["first", "second", "for example"]) else 0) + (15 if wc > 30 else 0))

    overall = round(clarity * 0.25 + depth * 0.30 + examples * 0.25 + communication * 0.20)

    strengths, improvements = [], []
    if clarity >= 65: strengths.append("Clear response")
    else: improvements.append("Structure your answer better")
    if depth >= 65: strengths.append("Good technical depth")
    else: improvements.append("Add more technical details")
    if examples >= 65: strengths.append("Good use of examples")
    else: improvements.append("Add specific metrics and examples")
    if not strengths: strengths.append("Addressed the question")

    fb = "Excellent!" if overall >= 80 else "Good, with room to improve." if overall >= 60 else "Needs more depth and examples."

    return {"score": overall, "feedback": fb, "strengths": strengths, "improvements": improvements,
            "criteriaScores": {"clarity": clarity, "depth": depth, "examples": examples, "communication": communication},
            "source": "mock-interview-microservice"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8110)
