from llama_index.core import SimpleDirectoryReader, KnowledgeGraphIndex
from llama_index.core.graph_stores import SimpleGraphStore
from llama_index.core.storage.storage_context import StorageContext

def build_knowledge_graph():
    # Parse candidate documentation and build relational entities network (GraphRAG)
    documents = SimpleDirectoryReader("ai-ml/rag-engine/data/").load_data()
    graph_store = SimpleGraphStore()
    
    storage_context = StorageContext.from_defaults(graph_store=graph_store)
    
    index = KnowledgeGraphIndex.from_documents(
        documents,
        max_triplets_per_chunk=3,
        storage_context=storage_context,
        include_embeddings=True
    )
    
    # Save index for queries
    index.storage_context.persist(persist_dir="ai-ml/graph-rag/storage")
    print("GraphRAG knowledge graph context successfully generated.")
    return index
