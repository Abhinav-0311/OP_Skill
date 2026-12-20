import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scripts/skills.mjs', import.meta.url));
const run = (...args) => spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
const fixture = t => {
  const dir = mkdtempSync(join(tmpdir(), 'op-skill-test-'));
  t.after(() => rmSync(dir, { recursive: true }));
  return dir;
};

test('bundle and adapters validate', () => {
  const result = run('check');
  assert.equal(result.status, 0, result.stderr);
});

test('project install dry run, preserves user instructions, and is idempotent', t => {
  const dir = fixture(t);
  writeFileSync(join(dir, 'AGENTS.md'), 'project rules\n');
  const dry = run('install-project', dir, '--dry-run');
  assert.equal(dry.status, 0, dry.stderr);
  assert.equal(existsSync(join(dir, '.agents')), false);
  const first = run('install-project', dir);
  assert.equal(first.status, 0, first.stderr);
  assert.equal(readFileSync(join(dir, 'AGENTS.md'), 'utf8'), 'project rules\n');
  for (const name of ['frontend', 'backend', 'game-dev']) {
    for (const host of ['.agents', '.claude']) {
      assert.equal(existsSync(join(dir, host, 'skills', name, 'SKILL.md')), true);
    }
  }
  assert.match(run('install-project', dir).stdout, /Added 0 files/);
});

test('preflight blocks conflicting skill content before writing any bundle', t => {
  const dir = fixture(t);
  const path = join(dir, '.agents', 'skills', 'game-dev');
  mkdirSync(path, { recursive: true });
  writeFileSync(join(path, 'SKILL.md'), 'existing\n');
  const result = run('install-project', dir);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /No files written/);
  assert.equal(existsSync(join(dir, '.claude')), false);
  assert.equal(existsSync(join(dir, '.agents', 'skills', 'frontend')), false);
});
