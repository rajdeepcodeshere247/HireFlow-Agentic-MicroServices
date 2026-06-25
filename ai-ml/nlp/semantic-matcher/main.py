from fastapi import FastAPI

app = FastAPI(title="nlp/semantic-matcher")

@app.get('/health')
def health():
    return {'status': 'ok', 'service': 'nlp/semantic-matcher'}

@app.post('/v1/analyze')
def analyze(payload: dict):
    return {'service': 'nlp/semantic-matcher', 'result': payload}
