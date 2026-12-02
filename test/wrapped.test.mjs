import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'scripts', 'wrapped.mjs');

function run(...flags) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'wrapped-'));
  const dir = path.join(tmp, 'projects', 'demo');
  fs.mkdirSync(dir, { recursive: true });
  const session = (file, entrypoint, text) => fs.writeFileSync(path.join(dir, file), [
    { type: 'user', timestamp: '2026-03-01T10:00:00Z', entrypoint, cwd: '/x/secret-client', uuid: file + 'u', message: { content: text } },
    { type: 'assistant', timestamp: '2026-03-01T10:02:00Z', entrypoint, uuid: file + 'a', message: { id: file, model: 'claude-opus-5-5', usage: { input_tokens: 1000, output_tokens: 1000 }, content: [{ type: 'text', text: 'ok' }] } },
  ].map(o => JSON.stringify(o)).join('\n'));
  session('a.jsonl', 'cli', "please build the secret thing $& </script>");
  session('b.jsonl', 'sdk-ts', 'automated observer prompt');
  session('c.jsonl', 'cli', '<command-name>/model</command-name><command-args></command-args>');
  const html = execFileSync('node', [script, '--year', '2026', '--no-open', '--out', tmp, ...flags], { env: { ...process.env, CLAUDE_CONFIG_DIR: tmp }, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  const data = JSON.parse(fs.readFileSync(html.replace(/\.html$/, '.json'), 'utf8'));
  const page = fs.readFileSync(html, 'utf8');
  fs.rmSync(tmp, { recursive: true, force: true });
  return { data, page };
}

test('counts human prompts only', () => {
  const { data, page } = run();
  assert.equal(data.totals.prompts, 1);        // SDK session and bare /model are not prompts
  assert.equal(data.totals.automatedSessions, 1);
  assert.equal(data.firstPrompt.project, 'secret-client');
  assert.ok(page.includes('$& \\u003c/script>')); // prompt text cannot break out of the script tag
});

test('--include-automated counts SDK sessions', () => {
  assert.equal(run('--include-automated').data.totals.prompts, 2);
});

test('--safe leaves no prompt or project name in the page', () => {
  const { page } = run('--safe');
  assert.ok(!page.includes('secret'));
});
