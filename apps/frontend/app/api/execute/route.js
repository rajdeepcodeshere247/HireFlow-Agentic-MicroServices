import { NextResponse } from 'next/server';

const compilerToLang = {
  'nodejs-': 'javascript',
  'cpython-': 'python',
  'gcc-': 'c++',
  'openjdk-': 'java',
};

function getLanguageFromCompiler(compiler) {
  const comp = String(compiler || '').toLowerCase();
  for (const [prefix, lang] of Object.entries(compilerToLang)) {
    if (comp.startsWith(prefix)) {
      return lang;
    }
  }
  if (comp.includes('node') || comp.includes('js') || comp.includes('javascript')) return 'javascript';
  if (comp.includes('python') || comp.includes('py')) return 'python';
  if (comp.includes('gcc') || comp.includes('cpp') || comp.includes('c++')) return 'c++';
  if (comp.includes('java') || comp.includes('openjdk')) return 'java';
  return null;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const language = getLanguageFromCompiler(body.compiler);

    if (language) {
      try {
        let serviceUrl = 'http://code-execution-service:4004/execute';
        let execRes;
        
        try {
          execRes = await fetch(serviceUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ language, source: body.code, stdin: '' }),
            signal: AbortSignal.timeout(6000),
          });
        } catch (e) {
          // Fallback to localhost if running outside docker network (e.g. next dev locally)
          serviceUrl = 'http://localhost:4004/execute';
          execRes = await fetch(serviceUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ language, source: body.code, stdin: '' }),
            signal: AbortSignal.timeout(6000),
          });
        }

        if (execRes && execRes.ok) {
          const data = await execRes.json();
          return NextResponse.json({
            status: data.success ? '0' : '1',
            compiler_error: data.compile_stderr || '',
            compiler_message: '',
            program_output: data.stdout || '',
            program_error: data.stderr || '',
          });
        }
      } catch (err) {
        console.warn('[Frontend Runner] Local execution service failed, falling back to Wandbox:', err.message);
      }
    }
    
    // Fallback to Wandbox
    const res = await fetch('https://wandbox.org/api/compile.json', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        compiler: body.compiler,
        code: body.code
      })
    });
    
    if (!res.ok) {
      return NextResponse.json({ error: 'Wandbox API returned ' + res.status }, { status: res.status });
    }
    
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

