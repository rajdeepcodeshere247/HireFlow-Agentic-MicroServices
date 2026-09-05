import json
from typing import Dict, List, Set, Any, Tuple
from dataclasses import dataclass, field

@dataclass
class GraphEntity:
    entity_id: str
    entity_type: str # 'Candidate' | 'Skill' | 'Company' | 'Role' | 'Domain'
    properties: Dict[str, Any] = field(default_factory=dict)

@dataclass
class GraphRelationship:
    source_id: str
    target_id: str
    rel_type: str # 'HAS_SKILL' | 'APPLIED_FOR' | 'WORKED_AT' | 'REQUIRES_SKILL' | 'BELONGS_TO'
    weight: float = 1.0

class RecruitmentKnowledgeGraph:
    """
    Advanced GraphRAG Knowledge Graph Engine for HireFlow.
    Executes Cypher query generation, multi-hop entity traversal, and hybrid
    Graph + Vector ranking for candidate-job matching.
    """
    def __init__(self):
        self.entities: Dict[str, GraphEntity] = {}
        self.adjacency: Dict[str, List[GraphRelationship]] = {}

    def add_entity(self, entity_id: str, entity_type: str, properties: Dict[str, Any] = None):
        self.entities[entity_id] = GraphEntity(
            entity_id=entity_id,
            entity_type=entity_type,
            properties=properties or {}
        )
        if entity_id not in self.adjacency:
            self.adjacency[entity_id] = []

    def add_relationship(self, source_id: str, target_id: str, rel_type: str, weight: float = 1.0):
        if source_id not in self.entities or target_id not in self.entities:
            return
        rel = GraphRelationship(source_id=source_id, target_id=target_id, rel_type=rel_type, weight=weight)
        self.adjacency[source_id].append(rel)

    def generate_cypher_query(self, role_title: str, required_skills: List[str]) -> str:
        """
        Generates Neo4j Cypher query to retrieve candidates with multi-hop skill links.
        """
        skills_str = json.dumps(required_skills)
        cypher = (
            f"MATCH (c:Candidate)-[r:HAS_SKILL]->(s:Skill)\n"
            f"WHERE s.name IN {skills_str}\n"
            f"WITH c, count(s) AS matched_skills, collect(s.name) AS skills\n"
            f"MATCH (j:Role {{title: '{role_title}'}})\n"
            f"RETURN c.id AS candidate_id, c.name AS candidate_name, matched_skills, skills\n"
            f"ORDER BY matched_skills DESC\n"
            f"LIMIT 10;"
        )
        return cypher

    def multi_hop_traversal(self, start_id: str, max_depth: int = 2) -> List[Dict[str, Any]]:
        """
        Traverses knowledge graph starting from candidate or job node.
        """
        visited: Set[str] = set()
        queue: List[Tuple[str, int, List[str]]] = [(start_id, 0, [start_id])]
        paths = []

        while queue:
            current_id, depth, path = queue.pop(0)
            if depth >= max_depth:
                continue

            for rel in self.adjacency.get(current_id, []):
                next_id = rel.target_id
                new_path = path + [f"--({rel.rel_type})-->", next_id]
                paths.append({
                    "source": current_id,
                    "target": next_id,
                    "relationship": rel.rel_type,
                    "weight": rel.weight,
                    "path": " ".join(new_path)
                })
                if next_id not in visited:
                    visited.add(next_id)
                    queue.append((next_id, depth + 1, new_path))

        return paths

    def hybrid_graph_vector_score(self, vector_sim: float, candidate_id: str, target_role_id: str) -> Dict[str, Any]:
        """
        Fuses dense vector similarity with graph degree centrality & skill overlap.
        Score = alpha * vector_sim + beta * graph_overlap_score
        """
        candidate_skills = {
            rel.target_id for rel in self.adjacency.get(candidate_id, [])
            if rel.rel_type == "HAS_SKILL"
        }
        role_skills = {
            rel.target_id for rel in self.adjacency.get(target_role_id, [])
            if rel.rel_type == "REQUIRES_SKILL"
        }

        intersection = candidate_skills.intersection(role_skills)
        graph_score = (len(intersection) / max(len(role_skills), 1)) if role_skills else 0.5
        
        # 60% Vector semantic similarity + 40% Knowledge Graph verifiable proof
        hybrid_score = round(0.6 * vector_sim + 0.4 * graph_score, 4)

        return {
            "candidate_id": candidate_id,
            "target_role_id": target_role_id,
            "vector_similarity": vector_sim,
            "graph_overlap_score": round(graph_score, 4),
            "matched_skills": list(intersection),
            "hybrid_fused_score": hybrid_score
        }

if __name__ == "__main__":
    kg = RecruitmentKnowledgeGraph()
    
    # 1. Add Candidate, Skills & Roles
    kg.add_entity("cand_101", "Candidate", {"name": "Alice Johnson", "experience_years": 5})
    kg.add_entity("role_ai_eng", "Role", {"title": "Senior AI Systems Engineer"})
    
    kg.add_entity("skill_python", "Skill", {"name": "Python"})
    kg.add_entity("skill_langgraph", "Skill", {"name": "LangGraph"})
    kg.add_entity("skill_k8s", "Skill", {"name": "Kubernetes"})
    kg.add_entity("skill_distributed", "Skill", {"name": "Distributed Systems"})

    # 2. Add Candidate skills
    kg.add_relationship("cand_101", "skill_python", "HAS_SKILL", 1.0)
    kg.add_relationship("cand_101", "skill_langgraph", "HAS_SKILL", 0.95)
    kg.add_relationship("cand_101", "skill_distributed", "HAS_SKILL", 0.90)

    # 3. Add Role requirements
    kg.add_relationship("role_ai_eng", "skill_python", "REQUIRES_SKILL", 1.0)
    kg.add_relationship("role_ai_eng", "skill_langgraph", "REQUIRES_SKILL", 0.95)
    kg.add_relationship("role_ai_eng", "skill_k8s", "REQUIRES_SKILL", 0.85)

    print("--- GraphRAG Cypher Query Plan ---")
    cypher = kg.generate_cypher_query("Senior AI Systems Engineer", ["Python", "LangGraph", "Kubernetes"])
    print(cypher)

    print("\n--- Multi-Hop Path Traversal ---")
    traversals = kg.multi_hop_traversal("cand_101", max_depth=2)
    for t in traversals:
        print(f"Path: {t['path']}")

    print("\n--- Hybrid Graph + Vector Scoring ---")
    fused = kg.hybrid_graph_vector_score(vector_sim=0.88, candidate_id="cand_101", target_role_id="role_ai_eng")
    print("Fused Result:", json.dumps(fused, indent=2))
    assert fused["hybrid_fused_score"] > 0.75
    print("\n[SUCCESS] GraphRAG Knowledge Graph verified!")
