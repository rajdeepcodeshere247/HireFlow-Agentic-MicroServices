from typing import Dict, TypedDict
from langgraph.graph import StateGraph, END

class AgentState(TypedDict):
    resume_text: str
    job_desc: str
    ats_match: bool
    evaluation_questions: list
    approved_for_interview: bool

def parse_resume_node(state: AgentState) -> Dict:
    # Extract skills
    return {"ats_match": True}

def generate_questions_node(state: AgentState) -> Dict:
    # Ask questions
    return {"evaluation_questions": ["Implement an LRU Cache in Rust", "Explain CAP Theorem"]}

def decide_routing(state: AgentState) -> str:
    if state["ats_match"]:
        return "generate_questions"
    return END

# Build LangGraph DAG state machine
workflow = StateGraph(AgentState)
workflow.add_node("parse_resume", parse_resume_node)
workflow.add_node("generate_questions", generate_questions_node)

workflow.set_entry_point("parse_resume")
workflow.add_conditional_edges(
    "parse_resume",
    decide_routing,
    {
        "generate_questions": "generate_questions",
        END: END
    }
)
workflow.add_edge("generate_questions", END)

app = workflow.compile()
