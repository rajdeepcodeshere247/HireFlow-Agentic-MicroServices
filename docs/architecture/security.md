# Security Architecture Diagram

This diagram displays the secure boundary gates, authentication pipelines, HashiCorp Vault integrations, and internal proxy encryption (mTLS).

```mermaid
%%{init: {'theme': 'neutral'}}%%
flowchart TD
    classDef secure fill:#fee2e2,stroke:#dc2626,stroke-width:1px;

    Client[Candidate Browser] -->|1. Request with Authorization: Bearer JWT| Gateway[API Gateway / BFF]
    
    subgraph SecureBoundary ["Zero-Trust Cluster Boundary"]
        Gateway -->|2. Verify Signatures| Auth[Auth Service]
        Auth -->|3. Return JWT validation| Gateway
        
        Gateway -->|4. Authenticated Request| ProxyA[Envoy Proxy A]:::secure
        
        subgraph VaultGroup ["Secrets Injection"]
            Vault[HashiCorp Vault Service] -->|Dynamic Injection| PodA[Service Pod A]
            Vault -->|Dynamic Injection| PodB[Service Pod B]
        end

        ProxyA -->|5. Mutual TLS Handshake| ProxyB[Envoy Proxy B]:::secure
        ProxyB -->|6. Unpack cleartext| PodB
        PodA <-->|Network Intercept| ProxyA
    end
```
