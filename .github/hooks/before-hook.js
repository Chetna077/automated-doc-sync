#!/usr/bin/env node
'use strict';
// BEFORE hook (preToolUse, every tool). The only before hook. Two checks, in order:
//   1. Risky operation: a shell `git commit` whose staged changes contain a secret is declined.
//   2. Token rules: the "before" rules in .github/config/token-policy.json (decline | ask | warn).
// No limit or pattern for tokens lives here. Any problem with the input allows the call.
// Disable the token rules with TOKEN_SAVER=off; point TOKEN_POLICY_FILE at another policy file.
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const policy = require('../tools/token-policy.js');

const nameOf = (i) => String(i.toolName || i.tool_name || '');
const sid = (i) => i.sessionId || i.session_id;
function argsOf(input) {
  const raw = input.toolArgs !== undefined ? input.toolArgs : input.tool_input;
  if (raw && typeof raw === 'object') return raw;
  try { return JSON.parse(raw || '{}'); } catch { return {}; }
}

// Risky operation 1: committing a secret. Returns a reason, or null.
function commitSecretBlock(input) {
  if (!input || !/^(bash|powershell|shell)$/i.test(nameOf(input))) return null;
  if (!/\bgit\s+commit\b/.test(String(argsOf(input).command || ''))) return null;
  const staged = spawnSync('git', ['diff', '--cached', '-U0'], { encoding: 'utf8' }).stdout || '';
  const pattern = policy.load().secret_pattern; // the pattern lives in token-policy.json, never here
  return pattern && new RegExp(pattern).test(staged) ? 'possible secret in staged changes; remove it before committing' : null;
}

// Stateless token evaluation: the first decline as { rule, reason }, or null.
function check(input, env = process.env) {
  if (env.TOKEN_SAVER === 'off' || !input) return null;
  const fired = policy.evaluate('before', { tool: nameOf(input), input: argsOf(input), callCount: 0, state: { tokens: 0 } }, env).filter((f) => f.action === 'decline');
  return fired.length ? fired[0] : null;
}

// Full token evaluation, including rules that need memory (repeats, session total).
function decide(input, env = process.env) {
  if (env.TOKEN_SAVER === 'off' || !input) return [];
  const tool = nameOf(input);
  const state = policy.readState(sid(input));
  const key = crypto.createHash('sha1').update(tool + JSON.stringify(argsOf(input))).digest('hex');
  state.calls[key] = (state.calls[key] || 0) + 1;
  policy.writeState(sid(input), state);
  return policy.evaluate('before', { tool, input: argsOf(input), callCount: state.calls[key], state }, env);
}

if (require.main === module) {
  let raw = '';
  process.stdin.on('data', (c) => (raw += c));
  process.stdin.on('end', () => {
    try {
      const input = JSON.parse(raw);
      const secret = commitSecretBlock(input);
      if (secret) {
        policy.logEvent(sid(input), 'secret_in_commit', 'decline', nameOf(input), secret);
        process.stdout.write(JSON.stringify({ permissionDecision: 'deny', permissionDecisionReason: `Declined (secret-guard): ${secret}` }));
        process.exit(0);
      }
      let block = null; let ask = null;
      for (const f of decide(input)) {
        policy.logEvent(sid(input), f.rule, f.action, nameOf(input), f.reason);
        if (f.action === 'decline' && !block) block = f;
        else if (f.action === 'ask' && !ask) ask = f;
        else if (f.action === 'warn') process.stderr.write(`token-policy ${f.rule} (warn): ${f.reason}\n`);
      }
      if (block) process.stdout.write(JSON.stringify({ permissionDecision: 'deny', permissionDecisionReason: `Declined (token-policy ${block.rule}): ${block.reason}` }));
      else if (ask) process.stdout.write(JSON.stringify({ permissionDecision: 'ask', permissionDecisionReason: `Human approval needed (${ask.rule}): ${ask.reason}` }));
    } catch { /* never block on our own error */ }
    process.exit(0);
  });
} else {
  module.exports = { check, decide, commitSecretBlock };
}
