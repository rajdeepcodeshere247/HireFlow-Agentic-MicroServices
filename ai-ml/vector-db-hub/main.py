from fastapi import FastAPI
from pydantic import BaseModel, Field
from typing import Dict, List, Optional
from pathlib import Path
import json
import math
import os
import re

app = FastAPI(title="vector-db-hub")

DATA_DIR = Path(__file__).resolve().parent / "data"
DATA_DIR.mkdir(exist_ok=True)
STORE_PATH = Path(os.getenv("VECTOR_STORE_PATH", DATA_DIR / "vector_store.json"))


class VectorWrite(BaseModel):
    vector_id: str
    source: str
    embedding_model: str = "local-keyword-embedding"
    dimension: int = Field(default=256, gt=0)
    text: str = ""
    metadata: Dict = Field(default_factory=dict)


class VectorQuery(BaseModel):
    query: str = Field(..., min_length=2)
    top_k: int = Field(default=5, ge=1, le=20)
    source_filter: Optional[str] = None


def tokenize(text: str) -> List[str]:
    return re.findall(r"[a-z0-9\-\+\.#]+", text.lower())


def load_store() -> Dict[str, Dict]:
    if not STORE_PATH.exists():
        return {}
    return json.loads(STORE_PATH.read_text(encoding="utf-8"))


def save_store(store: Dict[str, Dict]) -> None:
    STORE_PATH.write_text(json.dumps(store, indent=2), encoding="utf-8")


def vectorize(text: str) -> Dict[str, float]:
    tokens = tokenize(text)
    if not tokens:
        return {}

    counts: Dict[str, float] = {}
    for token in tokens:
        counts[token] = counts.get(token, 0.0) + 1.0

    norm = math.sqrt(sum(value * value for value in counts.values()))
    if norm == 0:
        return counts

    return {token: value / norm for token, value in counts.items()}


def cosine_similarity(left: Dict[str, float], right: Dict[str, float]) -> float:
    if not left or not right:
        return 0.0
    return sum(value * right.get(token, 0.0) for token, value in left.items())


@app.get("/health")
def health() -> dict:
    store = load_store()
    return {
        "status": "ok",
        "service": "vector-db-hub",
        "providers": ["local-json", "pinecone", "weaviate", "chroma"],
        "vector_count": len(store),
    }


@app.post("/v1/upsert")
def upsert(payload: VectorWrite) -> dict:
    store = load_store()
    store[payload.vector_id] = {
        "vector_id": payload.vector_id,
        "source": payload.source,
        "embedding_model": payload.embedding_model,
        "dimension": payload.dimension,
        "text": payload.text,
        "metadata": payload.metadata,
        "vector": vectorize(payload.text),
    }
    save_store(store)

    return {
        "service": "vector-db-hub",
        "vector_id": payload.vector_id,
        "source": payload.source,
        "embedding_model": payload.embedding_model,
        "dimension": payload.dimension,
        "replication": "local-json-store",
    }


@app.post("/v1/query")
def query(payload: VectorQuery) -> dict:
    store = load_store()
    query_vector = vectorize(payload.query)

    matches = []
    for item in store.values():
        if payload.source_filter and item["source"] != payload.source_filter:
            continue

        score = cosine_similarity(query_vector, item.get("vector", {}))
        matches.append({
            "vector_id": item["vector_id"],
            "source": item["source"],
            "score": round(score, 4),
            "text": item.get("text", ""),
            "metadata": item.get("metadata", {}),
        })

    matches.sort(key=lambda item: item["score"], reverse=True)

    return {
        "service": "vector-db-hub",
        "query": payload.query,
        "matches": matches[:payload.top_k],
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8140)
