from fastapi import FastAPI
from pydantic import BaseModel, Field
from pathlib import Path
from typing import List, Dict
import json
import os
import re
import urllib.request

app = FastAPI(title="rag-engine")

KNOWLEDGE_PATH = Path(__file__).resolve().parent / "data" / "knowledge_base.json"
VECTOR_QUERY_URL = os.getenv("VECTOR_DB_QUERY_URL", "http://vector-db-hub:8140/v1/query")


class RagQuery(BaseModel):
    query: str = Field(..., min_length=3)
    top_k: int = Field(default=5, ge=1, le=20)
    semantic_weight: float = Field(default=0.7, ge=0.0, le=1.0)


def tokenize(text: str) -> List[str]:
    return re.findall(r"[a-z0-9\-\+\.#]+", text.lower())


def keyword_score(query_tokens: List[str], document_text: str) -> float:
    doc_tokens = set(tokenize(document_text))
    if not query_tokens:
        return 0.0
    overlap = sum(1 for token in query_tokens if token in doc_tokens)
    return overlap / max(len(query_tokens), 1)


def load_knowledge() -> List[Dict]:
    return json.loads(KNOWLEDGE_PATH.read_text(encoding="utf-8"))


def fetch_vector_matches(query: str, top_k: int) -> List[Dict]:
    payload = json.dumps({"query": query, "top_k": top_k}).encode("utf-8")
    request = urllib.request.Request(
        VECTOR_QUERY_URL,
        data=payload,
        headers={"Content-Type": "application/json"},
        method="POST",
    )

    try:
        with urllib.request.urlopen(request, timeout=3) as response:
            body = json.loads(response.read().decode("utf-8"))
            return body.get("matches", [])
    except Exception:
        return []


@app.get("/health")
def health() -> dict:
    return {
        "status": "ok",
        "service": "rag-engine",
        "features": ["hybrid-search", "context-prompting", "rag"],
        "knowledge_chunks": len(load_knowledge()),
    }


@app.post("/v1/retrieve")
def retrieve(payload: RagQuery) -> dict:
    keyword_weight = round(1 - payload.semantic_weight, 2)
    query_tokens = tokenize(payload.query)

    chunks = []
    for item in load_knowledge():
        score = keyword_score(query_tokens, item["text"])
        chunks.append({
            "id": item["id"],
            "score": round(score, 4),
            "source": item["source"],
            "title": item["title"],
            "text": item["text"],
            "match_type": "keyword",
        })

    for match in fetch_vector_matches(payload.query, payload.top_k):
        chunks.append({
            "id": match["vector_id"],
            "score": match["score"],
            "source": match["source"],
            "title": match["metadata"].get("title", match["vector_id"]),
            "text": match.get("text", ""),
            "match_type": "semantic",
        })

    deduped = {}
    for chunk in chunks:
        existing = deduped.get(chunk["id"])
        if not existing or chunk["score"] > existing["score"]:
            deduped[chunk["id"]] = chunk

    ranked = sorted(deduped.values(), key=lambda item: item["score"], reverse=True)[:payload.top_k]
    prompt_context = "\n".join(
        f"- {chunk['title']}: {chunk['text']}" for chunk in ranked
    )

    return {
        "service": "rag-engine",
        "strategy": "hybrid",
        "query": payload.query,
        "weights": {"semantic": payload.semantic_weight, "keyword": keyword_weight},
        "chunks": ranked,
        "prompt_context": prompt_context or "No relevant context found.",
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8130)
