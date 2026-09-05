import time
import uuid
from typing import Dict, List, Optional, Any
from dataclasses import dataclass, field

@dataclass
class TraceSpan:
    span_id: str = field(default_factory=lambda: str(uuid.uuid4())[:8])
    name: str = "llm_step"
    span_type: str = "tool" # 'agent' | 'llm' | 'tool' | 'retrieval'
    start_time: float = field(default_factory=time.time)
    end_time: Optional[float] = None
    duration_ms: float = 0.0
    input_payload: Optional[Dict[str, Any]] = None
    output_payload: Optional[Dict[str, Any]] = None
    prompt_tokens: int = 0
    completion_tokens: int = 0
    cost_usd: float = 0.0
    status: str = "running" # 'running' | 'success' | 'error'
    error_message: Optional[str] = None

    def finish(self, status: str = "success", error: Optional[str] = None, output: Optional[Dict[str, Any]] = None):
        self.end_time = time.time()
        self.duration_ms = round((self.end_time - self.start_time) * 1000, 2)
        self.status = status
        self.error_message = error
        if output:
            self.output_payload = output
        # Rough estimation: $0.005 per 1K tokens
        self.cost_usd = round(((self.prompt_tokens + self.completion_tokens) / 1000) * 0.005, 6)


class OrchestratorTracer:
    """
    OpenTelemetry & Langfuse compatible trace telemetry collector
    for distributed multi-agent workflows and LLM orchestration.
    """
    def __init__(self, trace_id: Optional[str] = None, workflow_name: str = "candidate-pipeline"):
        self.trace_id = trace_id or str(uuid.uuid4())
        self.workflow_name = workflow_name
        self.start_time = time.time()
        self.end_time: Optional[float] = None
        self.spans: List[TraceSpan] = []

    def start_span(self, name: str, span_type: str = "tool", input_payload: Optional[Dict[str, Any]] = None) -> TraceSpan:
        span = TraceSpan(
            name=name,
            span_type=span_type,
            input_payload=input_payload
        )
        self.spans.append(span)
        return span

    def to_langfuse_trace(self) -> Dict[str, Any]:
        total_duration = round((time.time() - self.start_time) * 1000, 2)
        total_tokens = sum(s.prompt_tokens + s.completion_tokens for s in self.spans)
        total_cost = sum(s.cost_usd for s in self.spans)

        return {
            "trace_id": self.trace_id,
            "workflow": self.workflow_name,
            "total_duration_ms": total_duration,
            "total_tokens": total_tokens,
            "total_cost_usd": round(total_cost, 6),
            "span_count": len(self.spans),
            "spans": [
                {
                    "span_id": s.span_id,
                    "name": s.name,
                    "type": s.span_type,
                    "duration_ms": s.duration_ms,
                    "status": s.status,
                    "cost_usd": s.cost_usd,
                    "error": s.error_message,
                }
                for s in self.spans
            ]
        }

if __name__ == "__main__":
    tracer = OrchestratorTracer(workflow_name="test-interview-orchestration")
    
    # Span 1: Vector Upsert
    s1 = tracer.start_span("vector_upsert", span_type="retrieval", input_payload={"candidate_id": "c123"})
    time.sleep(0.01)
    s1.prompt_tokens = 120
    s1.finish(status="success")
    
    # Span 2: LangGraph Agent Loop
    s2 = tracer.start_span("agent_evaluator", span_type="agent", input_payload={"step": "critique"})
    time.sleep(0.02)
    s2.prompt_tokens = 350
    s2.completion_tokens = 180
    s2.finish(status="success")
    
    report = tracer.to_langfuse_trace()
    print("Observability Report:")
    print(report)
    assert report["span_count"] == 2
    assert report["total_tokens"] == 650
    print("[SUCCESS] Observability tracing verified!")
