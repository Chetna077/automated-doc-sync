'use strict';
// Proves the hooks really work: the before hook blocks a staged secret, the after hook validates and warns, the skills check passes.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const before = path.join(root, '.github/hooks/before-hook.js');
const skillsCheck = path.join(root, '.github/tools/skills-check.sh');
const hasBash = spawnSync('bash', ['-c', 'true']).status === 0;

function git(cwd, ...args) { return spawnSync('git', args, { cwd, encoding: 'utf8' }); }
function run(cwd, input) { return spawnSync('node', [before], { cwd, input: JSON.stringify(input), encoding: 'utf8' }); }
const commit = { toolName: 'bash', toolArgs: { command: 'git commit -m x' }, sessionId: 'hook-test' };

test('before hook declines a commit with a staged secret and allows a clean one', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hook-'));
  git(dir, 'init');
  fs.writeFileSync(path.join(dir, 'ok.txt'), 'hello\n');
  git(dir, 'add', 'ok.txt');
  assert.doesNotMatch(run(dir, commit).stdout, /secret-guard/);
  fs.writeFileSync(path.join(dir, 'leak.txt'), 'token=ghp_' + 'a'.repeat(36) + '\n');
  git(dir, 'add', 'leak.txt');
  const blocked = JSON.parse(run(dir, commit).stdout);
  assert.strictEqual(blocked.permissionDecision, 'deny');
  assert.match(blocked.permissionDecisionReason, /possible secret/);
});

test('every skill an agent references exists and has valid frontmatter', { skip: !hasBash }, () => {
  const r = spawnSync('bash', [skillsCheck, '.github'], { cwd: root, encoding: 'utf8' });
  assert.strictEqual(r.status, 0, r.stdout + r.stderr);
});

test('after hook rejects malformed input and never fails', () => {
  const after = require('../.github/hooks/after-hook.js');
  assert.ok(after.validate(null));
  assert.ok(after.validate({}));
  assert.strictEqual(after.validate({ toolName: 'bash' }), null);
  const r = spawnSync('node', [path.join(root, '.github/hooks/after-hook.js')], { input: 'not json', encoding: 'utf8' });
  assert.strictEqual(r.status, 0);
});

test('hooks.json uses the Copilot hook format (version 1, camelCase events, bash and powershell), one hook per event', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(root, '.github/hooks/hooks.json'), 'utf8'));
  assert.strictEqual(cfg.version, 1);
  for (const ev of ['preToolUse', 'postToolUse']) {
    assert.strictEqual(cfg.hooks[ev].length, 1, ev);
    for (const h of cfg.hooks[ev]) { assert.ok(h.bash && h.powershell, ev + ' needs bash and powershell'); }
  }
});
