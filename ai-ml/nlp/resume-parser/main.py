from fastapi import FastAPI

app = FastAPI(title="nlp/resume-parser")

@app.get('/health')
def health():
    return {'status': 'ok', 'service': 'nlp/resume-parser'}

@app.post('/v1/analyze')
def analyze(payload: dict):
    return {'service': 'nlp/resume-parser', 'result': payload}
