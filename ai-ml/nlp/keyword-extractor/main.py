from fastapi import FastAPI

app = FastAPI(title="nlp/keyword-extractor")

@app.get('/health')
def health():
    return {'status': 'ok', 'service': 'nlp/keyword-extractor'}

@app.post('/v1/analyze')
def analyze(payload: dict):
    return {'service': 'nlp/keyword-extractor', 'result': payload}
