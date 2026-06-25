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

const runtimeMap = {
  javascript: {
    extension: 'js',
    command: 'node',
    args: (filePath) => [filePath],
  },
  python: {
    extension: 'py',
    command: 'python',
    args: (filePath) => [filePath],
  },
};

function runSnippet(command, args, stdin) {
  return new Promise((resolve) => {
    const child = spawn(command, args, { stdio: 'pipe' });
    let stdout = '';
    let stderr = '';
    let settled = false;

    const timer = setTimeout(() => {
      if (!settled) {
        stderr += 'Execution timed out after 5 seconds.';
        child.kill('SIGKILL');
      }
    }, 5000);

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
        success: code === 0 && !stderr,
      });
    });
    child.on('error', (error) => {
      settled = true;
      clearTimeout(timer);
      resolve({
        stdout,
        stderr: error.message,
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
  const runtime = runtimeMap[String(language).toLowerCase()];
  if (!runtime) {
    throw createError(400, 'Unsupported language. Use javascript or python.');
  }
  if (!source.trim()) {
    throw createError(400, 'source is required');
  }

  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'hireflow-code-'));
  const filePath = path.join(tempDir, `snippet.${runtime.extension}`);
  try {
    await fs.writeFile(filePath, source, 'utf8');
    const { stdout, stderr, success } = await runSnippet(runtime.command, runtime.args(filePath), stdin);

    res.json({
      language,
      stdout,
      stderr,
      success,
    });
  } catch (error) {
    res.status(200).json({
      language,
      stdout: error.stdout || '',
      stderr: error.stderr || error.message,
      success: false,
    });
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}));

startService(app, 4004, 'code-execution-service');
