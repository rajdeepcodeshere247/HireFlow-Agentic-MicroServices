# HireFlow Platform Roadmap

This document outlines the milestones, plans, and planned upgrades for the HireFlow monorepo.

---

## Milestone 1: Core System & Decoupling (v1.0.0) - Completed
* [x] Express API Gateway setup and client dashboards.
* [x] Event-driven decoupling of scheduler and alerts using NATS.
* [x] Multi-language code compilation sandbox.
* [x] Detailed architectural guides and Mermaid mappings.

---

## Milestone 2: Enterprise Scaling & Vault integrations (v1.5.0) - Scheduled
* [ ] Integrate HashiCorp Vault secrets dynamic injection in runtime containers.
* [ ] Implement distributed transactional Sagas across boundary contexts.
* [ ] Integrate code sandbox namespaces validation via gVisor.

---

## Milestone 3: AI Sourcing, GraphRAG & Agentic Intelligence (v2.0.0) - Completed
* [x] Scaled Neo4j Cypher query generator scoring candidate proximity matches and hybrid score fusion.
* [x] Direct Preference Optimization (DPO) pairwise training datasets for recruitment alignment.
* [x] Semantic caching engine and token cost optimizer with cosine similarity thresholding.
* [x] OpenTelemetry and Langfuse-compatible trace telemetry with step duration and token metrics.
* [x] Evaluator-Optimizer multi-agent state graph with human-in-the-loop (HITL) approval gates.
* [x] Automatic model evaluations checking fairness and biases using SHAP values.
* [x] Custom fine-tuned resume classification models deployment with LoRA and 4-bit quantization.

