import os
from pinecone import Pinecone, ServerlessSpec

# Initialize Pinecone Client
api_key = os.getenv("PINECONE_API_KEY", "mock-pinecone-key")
pc = Pinecone(api_key=api_key)

INDEX_NAME = "hireflow-candidate-embeddings"

def get_or_create_index():
    if INDEX_NAME not in pc.list_indexes().names():
        pc.create_index(
            name=INDEX_NAME,
            dimension=1536, # Standard Ada-002 / Gemini-embedding dimensionality
            metric="cosine",
            spec=ServerlessSpec(cloud="aws", region="us-east-1")
        )
    return pc.Index(INDEX_NAME)

def upsert_candidate_vector(candidate_id: str, vector: list, metadata: dict):
    idx = get_or_create_index()
    idx.upsert(vectors=[(candidate_id, vector, metadata)])

def query_similar_candidates(vector: list, top_k: int = 5):
    idx = get_or_create_index()
    return idx.query(vector=vector, top_k=top_k, include_metadata=True)
