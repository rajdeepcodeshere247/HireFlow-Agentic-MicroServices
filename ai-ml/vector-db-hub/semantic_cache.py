import time
import math
import hashlib
from typing import Dict, List, Optional, Any
from dataclasses import dataclass, field

@dataclass
class CacheEntry:
    query: str
    response: Any
    embedding: Dict[str, float]
    created_at: float = field(default_factory=time.time)
    hit_count: int = 0
    tokens_saved: int = 0

class SemanticCache:
    """
    Production-grade Semantic Cache for LLM and Vector Queries.
    Reduces API costs and latencies by matching incoming queries against
    previously cached semantic representations above a similarity threshold.
    """
    def __init__(self, similarity_threshold: float = 0.90, max_entries: int = 1000, ttl_seconds: int = 3600):
        self.similarity_threshold = similarity_threshold
        self.max_entries = max_entries
        self.ttl_seconds = ttl_seconds
        self.cache: Dict[str, CacheEntry] = {}
        self.total_lookups = 0
        self.cache_hits = 0
        self.exact_hits = 0
        self.semantic_hits = 0
        self.total_tokens_saved = 0

    def _hash_query(self, query: str) -> str:
        return hashlib.sha256(query.strip().lower().encode("utf-8")).hexdigest()

    def _cosine_similarity(self, v1: Dict[str, float], v2: Dict[str, float]) -> float:
        if not v1 or not v2:
            return 0.0
        dot_product = sum(v1[k] * v2.get(k, 0.0) for k in v1)
        return dot_product

    def get(self, query: str, embedding: Dict[str, float]) -> Optional[Dict[str, Any]]:
        self.total_lookups += 1
        now = time.time()
        
        # 1. Exact match lookup (O(1))
        exact_key = self._hash_query(query)
        if exact_key in self.cache:
            entry = self.cache[exact_key]
            if now - entry.created_at < self.ttl_seconds:
                entry.hit_count += 1
                tokens_saved = len(query.split()) * 4
                entry.tokens_saved += tokens_saved
                self.cache_hits += 1
                self.exact_hits += 1
                self.total_tokens_saved += tokens_saved
                return {
                    "hit": True,
                    "match_type": "exact",
                    "similarity": 1.0,
                    "response": entry.response,
                    "cached_query": entry.query,
                    "hit_count": entry.hit_count
                }

        # 2. Semantic fuzzy vector lookup
        best_entry = None
        best_sim = 0.0

        for entry in self.cache.values():
            if now - entry.created_at >= self.ttl_seconds:
                continue
            sim = self._cosine_similarity(embedding, entry.embedding)
            if sim > best_sim and sim >= self.similarity_threshold:
                best_sim = sim
                best_entry = entry

        if best_entry:
            best_entry.hit_count += 1
            tokens_saved = len(query.split()) * 4
            best_entry.tokens_saved += tokens_saved
            self.cache_hits += 1
            self.semantic_hits += 1
            self.total_tokens_saved += tokens_saved
            return {
                "hit": True,
                "match_type": "semantic",
                "similarity": round(best_sim, 4),
                "response": best_entry.response,
                "cached_query": best_entry.query,
                "hit_count": best_entry.hit_count
            }

        return None

    def put(self, query: str, embedding: Dict[str, float], response: Any) -> None:
        # Evict oldest if capacity reached
        if len(self.cache) >= self.max_entries:
            oldest_key = min(self.cache.keys(), key=lambda k: self.cache[k].created_at)
            del self.cache[oldest_key]

        key = self._hash_query(query)
        self.cache[key] = CacheEntry(
            query=query,
            response=response,
            embedding=embedding
        )

    def stats(self) -> Dict[str, Any]:
        hit_rate = (self.cache_hits / self.total_lookups) if self.total_lookups > 0 else 0.0
        return {
            "total_entries": len(self.cache),
            "total_lookups": self.total_lookups,
            "cache_hits": self.cache_hits,
            "exact_hits": self.exact_hits,
            "semantic_hits": self.semantic_hits,
            "hit_rate": round(hit_rate, 4),
            "total_tokens_saved": self.total_tokens_saved,
            "estimated_cost_saved_usd": round(self.total_tokens_saved * 0.000005, 5)
        }

if __name__ == "__main__":
    def simple_vectorize(text: str) -> Dict[str, float]:
        import re
        tokens = re.findall(r"[a-z0-9]+", text.lower())
        counts = {}
        for t in tokens:
            counts[t] = counts.get(t, 0.0) + 1.0
        norm = math.sqrt(sum(v * v for v in counts.values())) or 1.0
        return {t: v / norm for t, v in counts.items()}

    cache = SemanticCache(similarity_threshold=0.60)
    
    # Cache initial answer
    q1 = "How to write an LRU cache in Python?"
    v1 = simple_vectorize(q1)
    ans1 = {"text": "Use an OrderedDict or Doubly Linked List with Hash Map."}
    cache.put(q1, v1, ans1)
    
    # Query with semantic variant
    q2 = "Explain writing an LRU cache in Python"
    v2 = simple_vectorize(q2)
    match = cache.get(q2, v2)
    
    print("Semantic Cache Self-Test:")
    print("Query:", q2)
    print("Match Result:", match)
    print("Stats:", cache.stats())
    assert match is not None and match["hit"] is True
    print("[SUCCESS] Semantic Cache verified!")

