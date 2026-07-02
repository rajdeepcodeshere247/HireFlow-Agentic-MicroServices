# Deployment Architecture Diagram

This diagram displays the cloud boundary, Kubernetes ingress gates, Istio virtual routing rules, and the monitoring stack layout.

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart TD
    Internet[Public HTTP Traffic] -->|Port 80/443| Ingress[AWS Application Load Balancer]
    
    subgraph VPC ["AWS VPC Network"]
        subgraph Cluster ["EKS Kubernetes Cluster"]
            Ingress -->|Ingress-Gateway| Istio[Istio Ingress Gateway]
            
            subgraph Mesh ["Istio Service Mesh Boundary"]
                Istio -->|VirtualService Routes| GatewayPod[hireflow-gateway pod]
                GatewayPod -->|Envoy Sidecar mTLS| AuthPod[auth-service pod]
                GatewayPod -->|Envoy Sidecar mTLS| UserPod[user-service pod]
                GatewayPod -->|Envoy Sidecar mTLS| IntPod[interview-service pod]
            end
            
            subgraph Data ["Data Stateful Sets"]
                PG[PostgreSQL Pod]
                NATS[NATS Alpine Pod]
                Redis[Redis StatefulSet]
            end
            
            UserPod --> PG
            IntPod --> NATS
            AuthPod --> PG
        end
        
        subgraph Management ["DevOps Monitoring Namespace"]
            Prom[Prometheus Server Pod] -.->|Scrape metrics| UserPod
            Prom -.->|Scrape metrics| IntPod
            Prom --> Grafana[Grafana Dashboards]
        end
    end
```
