'use strict';
// Tests the token rule engine and the rules in .github/config/token-policy.json.
// Kept outside test/ so `npm test` still runs exactly the 40 tests that requirement AC-8 names; CI runs this file separately.
process.env.TOKEN_SAVER_LOG = 'off'; // no state or log files are written by these tests
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const policy = require('../../.github/tools/token-policy.js');
const guard = require('../../.github/hooks/before-hook.js');
const report = require('../../.github/hooks/after-hook.js');

function policyFile(rules) {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'tp-')), 'p.json');
  fs.writeFileSync(f, JSON.stringify({ chars_per_token: 4, rules }));
  return { TOKEN_POLICY_FILE: f };
}
const rule = (operator, value, extra = {}) => ({ name: 'r', when: 'before', tools: '.*', metric: 'payload_tokens', operator, value, action: 'decline', ...extra });
const fires = (operator, value, chars) => policy.evaluate('before', { tool: 'T', input: { x: 'a'.repeat(chars) } }, policyFile([rule(operator, value)])).length === 1;
const call = (toolName, toolArgs) => ({ toolName, toolArgs, sessionId: 'x' });
const rules = (toolName, toolArgs, action) => guard.decide(call(toolName, toolArgs)).filter((f) => f.action === action).map((f) => f.rule);

test('operators compare the measured number with the value', () => {
  assert.ok(fires('>', 24, 92) && !fires('>', 25, 92));
  assert.ok(fires('>=', 25, 92) && !fires('>=', 26, 92));
  assert.ok(fires('<', 26, 92) && !fires('<', 25, 92));
  assert.ok(fires('<=', 25, 92) && !fires('<=', 24, 92));
  assert.ok(fires('==', 25, 92) && !fires('==', 24, 92));
  assert.ok(fires('!=', 24, 92) && !fires('!=', 25, 92));
});

test('a rule switched off, or unless an input is present, does not fire', () => {
  assert.strictEqual(policy.evaluate('before', { tool: 'T', input: { x: 'a'.repeat(400) } }, policyFile([rule('>', 1, { action: 'off' })])).length, 0);
  const r = rule('>', 1, { unless_input_has: ['limit'] });
  assert.strictEqual(policy.evaluate('before', { tool: 'T', input: { x: 'a'.repeat(400), limit: 5 } }, policyFile([r])).length, 0);
});

test('shipped rules: greater-than limits decline oversized Jira writes and comments', () => {
  assert.deepStrictEqual(rules('atlassian-editJiraIssue', { d: 'a b '.repeat(3200) }, 'decline'), ['atlassian_write_too_large']);
  assert.deepStrictEqual(rules('atlassian-addCommentToJiraIssue', { b: 'w '.repeat(1300) }, 'decline'), ['atlassian_comment_too_large']);
  assert.deepStrictEqual(rules('atlassian-addCommentToJiraIssue', { b: 'Done, see PR.' }, 'decline'), []);
});

test('shipped rules: a read window smaller than the minimum is declined', () => {
  assert.deepStrictEqual(rules('view', { path: __filename, limit: 5 }, 'decline'), ['read_window_too_small']);
  assert.deepStrictEqual(rules('view', { path: __filename, limit: 50 }, 'decline'), []);
});

test('shipped rules: lockfiles and unbounded shell output are declined, a limited command is not', () => {
  assert.deepStrictEqual(rules('view', { path: 'package-lock.json' }, 'decline'), ['lockfiles']);
  assert.deepStrictEqual(rules('powershell', { command: 'git log --oneline' }, 'decline'), ['bash_unbounded_output']);
  assert.deepStrictEqual(rules('powershell', { command: 'git log -n 5' }, 'decline'), []);
});

test('human approval: commits, Jira writes, pull requests and deletes ask first', () => {
  assert.deepStrictEqual(rules('powershell', { command: 'git commit -m x' }, 'ask'), ['approve_git_commit_push']);
  assert.deepStrictEqual(rules('atlassian-editJiraIssue', { f: 'x' }, 'ask'), ['approve_atlassian_write']);
  assert.deepStrictEqual(rules('powershell', { command: 'gh pr create' }, 'ask'), ['approve_pull_request_cli']);
  assert.deepStrictEqual(rules('github-create_pull_request', { t: 1 }, 'ask'), ['approve_pull_request_tool']);
  assert.deepStrictEqual(rules('powershell', { command: 'git status' }, 'ask'), []);
  assert.deepStrictEqual(rules('atlassian-getJiraIssue', { k: 'S' }, 'ask'), []);
});

test('repeated calls and the session budget are measured from state', () => {
  const env = policyFile([{ name: 'dup', when: 'before', tools: '.*', metric: 'call_count', operator: '>', value: 2, action: 'decline' }, { name: 'budget', when: 'before', tools: '.*', metric: 'session_tokens', operator: '>=', value: 100, action: 'decline' }]);
  assert.strictEqual(policy.evaluate('before', { tool: 'rg', input: {}, callCount: 3, state: { tokens: 0 } }, env).length, 1);
  assert.strictEqual(policy.evaluate('before', { tool: 'rg', input: {}, callCount: 2, state: { tokens: 0 } }, env).length, 0);
  assert.strictEqual(policy.evaluate('before', { tool: 'rg', input: {}, callCount: 1, state: { tokens: 100 } }, env).length, 1);
});

test('after rules only warn in Copilot: large, huge and empty results are flagged', () => {
  const r = (text) => report.report({ toolName: 'powershell', toolResult: text, sessionId: 'x' }).fired;
  assert.ok(r('x'.repeat(20000)).some((f) => f.rule === 'tool_result_large' && f.action === 'warn'));
  assert.ok(r('x'.repeat(52000)).some((f) => f.rule === 'tool_result_huge' && f.action === 'warn'));
  assert.ok(r('').some((f) => f.rule === 'empty_result' && f.action === 'warn'));
});
