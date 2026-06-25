import chromadb
from chromadb.config import Settings

# Initialize persistent ChromaDB store
client = chromadb.Client(Settings(
    chroma_db_impl="duckdb+parquet",
    persist_directory="database/vector/chromadb/data"
))

collection = client.get_or_create_collection(name="resume_chunks")

def add_resume_chunk(chunk_id: str, document_text: str, embedding: list, metadata: dict):
    collection.add(
        embeddings=[embedding],
        documents=[document_text],
        metadatas=[metadata],
        ids=[chunk_id]
    )

def search_resume_chunks(query_embedding: list, n_results: int = 3):
    return collection.query(
        query_embeddings=[query_embedding],
        n_results=n_results
    )
