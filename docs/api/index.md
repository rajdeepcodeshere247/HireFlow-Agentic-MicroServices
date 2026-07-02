# API Gateway Routing Map & OpenAPI Specification

This document maps the REST routes, microservice hosts, and default listening ports.

## Service Registry Ports

| Service | Protocol | Default Port | Gateway Path | Description |
| :--- | :--- | :--- | :--- | :--- |
| **gateway** | HTTP | `8080` | `/` | API Gateway Proxy |
| **backend (BFF)** | HTTP | `7070` | `/api/*` | Backend BFF Routes |
| **auth-service** | HTTP | `4001` | `/api/auth/*` | Auth / JWT management |
| **user-service** | HTTP | `4002` | `/api/candidates/*` | Candidate Profiles |
| **interview-service** | HTTP | `4003` | `/api/interviews/*` | Schedule and Feedback |
| **code-execution** | HTTP | `4004` | `/api/code-execution/*` | Code sandbox run |
| **notification** | HTTP | `4005` | `/api/notifications/*` | Notifications |
| **recording** | HTTP | `4006` | `/api/recordings/*` | S3 transcription links |

---

## Key Core Endpoints

### 1. Code Execution (`POST /api/code-execution/execute`)
Runs candidate code snippets inside the isolated sandbox container.
* **Payload**:
```json
{
  "language": "javascript",
  "source": "console.log('Testing...');",
  "stdin": ""
}
```
* **Response**:
```json
{
  "language": "javascript",
  "stdout": "Testing...\n",
  "stderr": "",
  "compile_stderr": "",
  "success": true
}
```

---

### 2. Candidate Match API (`POST /api/ats/score`)
Compares candidate resume content against target roles.
* **Payload**:
```json
{
  "resumeText": "Experienced React developer, typescript...",
  "targetRole": "Frontend Engineer"
}
```
* **Response**:
```json
{
  "score": 92,
  "summary": "Excellent match — resume is well-optimized for this role.",
  "matchedKeywords": ["react", "typescript", "javascript"],
  "missingKeywords": ["next.js"],
  "suggestions": ["Add Next.js keywords to resume."],
  "categoryScores": {
    "keywordDensity": 88,
    "formattingFit": 95,
    "actionVerbs": 90,
    "quantifiedMetrics": 95
  }
}
```
