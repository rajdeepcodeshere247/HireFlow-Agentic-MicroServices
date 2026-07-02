const os = require('os');
const path = require('path');
const fs = require('fs/promises');
const { spawn } = require('child_process');
const {
  createServiceApp,
  asyncHandler,
  startService,
  createError,
} = require('../../shared/platform');

const app = createServiceApp('code-execution-service');

/**
 * Executes a subprocess with stdin and timeout options
 */
function execProcess(command, args, stdin, cwd, timeoutMs = 5000) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { stdio: 'pipe', cwd });
    let stdout = '';
    let stderr = '';
    let settled = false;

    const timer = setTimeout(() => {
      if (!settled) {
        stderr += `\nExecution timed out after ${timeoutMs / 1000} seconds.`;
        child.kill('SIGKILL');
      }
    }, timeoutMs);

    child.stdout.on('data', (chunk) => {
      stdout += chunk.toString();
    });
    child.stderr.on('data', (chunk) => {
      stderr += chunk.toString();
    });
    child.on('close', (code) => {
      settled = true;
      clearTimeout(timer);
      resolve({
        stdout,
        stderr,
        code,
        success: code === 0,
      });
    });
    child.on('error', (error) => {
      settled = true;
      clearTimeout(timer);
      resolve({
        stdout,
        stderr: error.message,
        code: -1,
        success: false,
      });
    });

    if (stdin) {
      child.stdin.write(stdin);
    }
    child.stdin.end();
  });
}

app.post('/execute', asyncHandler(async (req, res) => {
  const { language = 'javascript', source = '', stdin = '' } = req.body || {};
  const langKey = String(language).toLowerCase().trim();

  if (!source.trim()) {
    throw createError(400, 'source is required');
  }

  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'hireflow-code-'));
  
  try {
    let result = {
      stdout: '',
      stderr: '',
      compile_stderr: '',
      success: false,
    };

    if (langKey === 'javascript' || langKey === 'js') {
      const filePath = path.join(tempDir, 'solution.js');
      await fs.writeFile(filePath, source, 'utf8');
      const runRes = await execProcess('node', [filePath], stdin, tempDir);
      result.stdout = runRes.stdout;
      result.stderr = runRes.stderr;
      result.success = runRes.success;
    } else if (langKey === 'python' || langKey === 'py') {
      const filePath = path.join(tempDir, 'solution.py');
      await fs.writeFile(filePath, source, 'utf8');
      // Attempt running python3 first, fallback to python
      let runRes = await execProcess('python3', [filePath], stdin, tempDir);
      if (runRes.code === -1 && runRes.stderr.includes('spawn python3 ENOENT')) {
        runRes = await execProcess('python', [filePath], stdin, tempDir);
      }
      result.stdout = runRes.stdout;
      result.stderr = runRes.stderr;
      result.success = runRes.success;
    } else if (langKey === 'c++' || langKey === 'cpp') {
      const srcPath = path.join(tempDir, 'solution.cpp');
      const binPath = path.join(tempDir, 'solution.out');
      await fs.writeFile(srcPath, source, 'utf8');

      // Compile step
      const compRes = await execProcess('g++', ['-O3', 'solution.cpp', '-o', 'solution.out'], '', tempDir, 10000);
      if (!compRes.success) {
        result.compile_stderr = compRes.stderr || 'Compilation failed';
        result.success = false;
      } else {
        // Execute step
        const runRes = await execProcess(binPath, [], stdin, tempDir);
        result.stdout = runRes.stdout;
        result.stderr = runRes.stderr;
        result.success = runRes.success;
      }
    } else if (langKey === 'java') {
      const srcPath = path.join(tempDir, 'Main.java');
      await fs.writeFile(srcPath, source, 'utf8');

      // Compile step
      const compRes = await execProcess('javac', ['Main.java'], '', tempDir, 10000);
      if (!compRes.success) {
        result.compile_stderr = compRes.stderr || 'Compilation failed';
        result.success = false;
      } else {
        // Execute step
        const runRes = await execProcess('java', ['Main'], stdin, tempDir);
        result.stdout = runRes.stdout;
        result.stderr = runRes.stderr;
        result.success = runRes.success;
      }
    } else {
      throw createError(400, `Unsupported language "${language}". Supported: javascript, python, c++, java`);
    }

    res.json({
      language,
      stdout: result.stdout,
      stderr: result.stderr,
      compile_stderr: result.compile_stderr,
      success: result.success,
    });
  } catch (error) {
    res.status(200).json({
      language,
      stdout: '',
      stderr: error.message,
      compile_stderr: '',
      success: false,
    });
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}));

startService(app, 4004, 'code-execution-service');

