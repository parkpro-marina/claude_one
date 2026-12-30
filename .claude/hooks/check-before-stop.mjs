// Claude Code Stop hook: runs `npm run check` when Claude finishes with files
// that differ from main, and sends Claude back to work if it fails.
import { execFileSync, spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import process from 'node:process';
import { clearTimeout, setTimeout } from 'node:timers';
import { stripVTControlCharacters } from 'node:util';

const MAX_ATTEMPTS = 3;
const TIMEOUT_MS = 300_000; // Below the hook timeout in .claude/settings.json.

const input = JSON.parse(readFileSync(0, 'utf8'));
const root = resolve(import.meta.dirname, '../..');
process.chdir(root);

function git(args, env = {}) {
  return execFileSync('git', args, {
    encoding: 'utf8',
    env: { ...process.env, ...env },
    stdio: ['ignore', 'pipe', 'ignore'],
  }).trim();
}

/** Hash of every non-ignored file, without touching the real index. */
function currentTree() {
  const dir = mkdtempSync(join(tmpdir(), 'check-before-stop-'));
  try {
    const env = { GIT_INDEX_FILE: join(dir, 'index') };
    git(['add', '--all'], env);
    return git(['write-tree'], env);
  } finally {
    rmSync(dir, { recursive: true });
  }
}

/** Hash of the files where this branch left main, if main is available. */
function mainTree() {
  try {
    const base = git(['merge-base', 'HEAD', 'origin/main']);
    return git(['rev-parse', `${base}^{tree}`]);
  } catch {
    return undefined;
  }
}

function runCheck() {
  return new Promise((done) => {
    // Its own process group, so a timeout also stops the browser and server.
    const child = spawn('npm', ['run', 'check'], {
      detached: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    let output = '';
    const collect = (chunk) => (output += chunk);
    child.stdout.on('data', collect);
    child.stderr.on('data', collect);
    const timer = setTimeout(() => {
      output += `\nStopped: the check took over ${TIMEOUT_MS / 1000} seconds.`;
      process.kill(-child.pid, 'SIGKILL');
    }, TIMEOUT_MS);
    child.on('error', (error) => {
      clearTimeout(timer);
      done({ passed: false, output: String(error) });
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      done({ passed: code === 0, output });
    });
  });
}

const stateFile = resolve(
  git(['rev-parse', '--git-path', 'claude-check.json']),
);

function readState() {
  try {
    return JSON.parse(readFileSync(stateFile, 'utf8'));
  } catch {
    return {};
  }
}

const state = readState();
const tree = currentTree();
if (tree === mainTree() || tree === state.passedTree) process.exit(0);

const { passed, output } = await runCheck();
if (passed) {
  writeFileSync(stateFile, JSON.stringify({ passedTree: tree }));
  process.exit(0);
}

const attempts = (input.stop_hook_active ? (state.attempts ?? 0) : 0) + 1;
writeFileSync(stateFile, JSON.stringify({ ...state, attempts }));

if (attempts > MAX_ATTEMPTS) {
  const systemMessage = `npm run check still fails after ${MAX_ATTEMPTS} attempts to fix it. This work is not verified.`;
  process.stdout.write(JSON.stringify({ systemMessage }));
  process.exit(0);
}

const tail = stripVTControlCharacters(output).trim().split('\n').slice(-60);
process.stderr.write(
  `npm run check failed (attempt ${attempts} of ${MAX_ATTEMPTS}). Fix the cause without weakening the check. ` +
    `If dependencies are missing, run npm ci. If you cannot fix it, tell the user plainly that the check fails and why.\n\n${tail.join('\n')}\n`,
);
process.exitCode = 2;
