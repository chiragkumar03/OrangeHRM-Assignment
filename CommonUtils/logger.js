import fs from 'node:fs';
import path from 'node:path';

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function timestamp() {
  return new Date().toISOString();
}

export function createLogger({ runId, logDir = 'api-logs' } = {}) {
  const resolvedDir = path.resolve(process.cwd(), logDir);
  ensureDir(resolvedDir);
  const filePath = path.join(resolvedDir, `${runId || 'run'}.log`);

  function write(level, message, meta) {
    const line = JSON.stringify({
      ts: timestamp(),
      level,
      message,
      ...(meta ? { meta } : {}),
    });
    fs.appendFileSync(filePath, `${line}\n`, 'utf8');
    console.log(`[${level}] ${message}`);
  }

  return {
    filePath,
    info: (msg, meta) => write('INFO', msg, meta),
    step: (msg, meta) => write('STEP', msg, meta),
    error: (msg, meta) => write('ERROR', msg, meta),
  };
}

