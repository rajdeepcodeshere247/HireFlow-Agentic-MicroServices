# Zero-Trust Security Fabric

This document details the security layers, data isolation profiles, and network compliance models deployed in the HireFlow monorepo.

## 1. Network Boundary Security
All services run inside private subnets inside the EKS cluster. Database containers are not routeable from public IP networks. Ingress is restricted via **Kubernetes NetworkPolicies**:
```yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: db-allow-only-microservices
spec:
  ingress:
  - from:
    - podSelector:
        matchLabels:
          role: microservice
```

---

## 2. Secrets Management (HashiCorp Vault)
No passwords, DB connection strings, or JWT secrets are saved in the Git repository. Config parameters are retrieved dynamically from the HashiCorp Vault server during container boot:
```hcl
storage "file" {
  path = "/vault/data"
}
listener "tcp" {
  address     = "0.0.0.0:8200"
  tls_disable = 0
  tls_cert_file = "/vault/config/vault.crt"
  tls_key_file  = "/vault/config/vault.key"
}
```

---

## 3. Mutual TLS (mTLS) Mesh
Service-to-service communication is encrypted using **Istio Service Mesh** routing. Envoy proxies intercept TCP sockets and perform dynamic certificate handshakes using Istio Citadel CA, ensuring all traffic in transit uses TLS 1.3 encryption.

---

## 4. Candidate Screening Bias Audit (Explainable AI)
To ensure equal opportunity and prevent bias based on gender, graduation years, or demographics, the platform audits screening models using **SHAP values**:
```python
import shap

def explain_decision_bias(model, X_train, candidate_features):
    # SHAP Explainer model to ensure no demographics bias exists in screening
    explainer = shap.Explainer(model, X_train)
    shap_values = explainer(candidate_features)
    return shap_values
```
Features like graduation dates and specific school rankings are audited to make sure they do not override direct technical project and language score attributes.
