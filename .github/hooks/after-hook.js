#!/usr/bin/env node
'use strict';
// AFTER hook (postToolUse, every tool). The only after hook. It never edits a result and never fails.
// Copilot cannot rewrite or block a result after the tool ran, so every finding is a warning. It does:
//   1. Schema validation: the hook input must be an object with a tool name; otherwise it is skipped.
//   2. Token accounting: counts the result toward the session total, logs one line per call to .github/logs/token-usage.log.
//   3. The "after" rules in .github/config/token-policy.json (warn only).
//   4. Risky operation: after a file edit, warns when src/ or bin/ is newer than output/*.md.
// Disable with TOKEN_SAVER=off; TOKEN_SAVER_LOG=off stops the log line.
const fs = require('node:fs');
const path = require('node:path');
const policy = require('../tools/token-policy.js');

const root = path.resolve(__dirname, '..', '..');
const nameOf = (i) => String(i.toolName || i.tool_name || '');
function argsOf(input) {
  const raw = input.toolArgs !== undefined ? input.toolArgs : input.tool_input;
  if (raw && typeof raw === 'object') return raw;
  try { return JSON.parse(raw || '{}'); } catch { return {}; }
}

// Schema check: returns an error text, or null when the input is usable.
function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return 'hook input is not an object';
  if (!nameOf(input)) return 'hook input has no tool name';
  return null;
}

function resultText(input) {
  const r = input.toolResult !== undefined ? input.toolResult : input.tool_response;
  if (typeof r === 'string') return r;
  if (r && typeof r.textResultForLlm === 'string') return r.textResultForLlm;
  try { return JSON.stringify(r || ''); } catch { return ''; }
}

function newest(dir, ext) {
  let t = 0;
  const walk = (d) => { try { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith(ext)) t = Math.max(t, fs.statSync(p).mtimeMs); } } catch { /* folder missing */ } };
  walk(dir);
  return t;
}

// Risky operation 2: documents older than the code. Warns only after a file edit.
// The folders come from config/app-profile.yml (source_dirs, output_dir), not from this file.
function profileValue(key, base) {
  try {
    const m = fs.readFileSync(path.join(base, 'config', 'app-profile.yml'), 'utf8').replace(/\r/g, '').match(new RegExp('^' + key + ':\\s*(.*)$', 'm'));
    return m ? m[1].replace(/\s+#.*$/, '').trim() : '';
  } catch { return ''; }
}
function driftWarning(tool, base = root) {
  if (!/^(edit|create|write|str_replace|apply_patch)/i.test(tool)) return null;
  const out = profileValue('output_dir', base);
  const dirs = profileValue('source_dirs', base).replace(/[\[\]]/g, '').split(',').map((x) => x.trim()).filter(Boolean);
  if (!out || !dirs.length) return null;
  const code = Math.max(0, ...dirs.map((d) => newest(path.join(base, d), '.js')));
  const docs = newest(path.join(base, out), '.md');
  return docs && code > docs ? `source files are newer than ${out}/*.md; update the documents before the PR` : null;
}

function report(input, env = process.env) {
  if (env.TOKEN_SAVER === 'off' || validate(input)) return null;
  const name = nameOf(input);
  const text = resultText(input);
  const sid = input.sessionId || input.session_id;
  const state = policy.readState(sid);
  state.tokens += policy.tokens(text.length, env); policy.writeState(sid, state);
  const fired = policy.evaluate('after', { tool: name, input: argsOf(input), response: text, state }, env);
  return { name, tokens: policy.tokens(text.length, env), fired, sid };
}

if (require.main === module) {
  let raw = '';
  process.stdin.on('data', (c) => (raw += c));
  process.stdin.on('end', () => {
    try {
      const input = JSON.parse(raw);
      const r = report(input);
      if (r) {
        const line = `${new Date().toISOString()} ${r.name} ~${r.tokens} tokens${r.fired.length ? ' [' + r.fired.map((f) => f.rule).join(',') + ']' : ''}`;
        if (process.env.TOKEN_SAVER_LOG !== 'off') { fs.mkdirSync(policy.logsDir(), { recursive: true }); fs.appendFileSync(path.join(policy.logsDir(), 'token-usage.log'), line + '\n'); }
        for (const f of r.fired) policy.logEvent(r.sid, f.rule, f.action, r.name, f.reason);
        const out = r.fired.map((f) => `token-policy ${f.rule} (warn): ${f.reason}`);
        const drift = driftWarning(r.name);
        if (drift) out.push(`doc-drift (warn): ${drift}`);
        if (out.length) process.stderr.write(out.join('\n') + '\n');
      }
    } catch { /* never fail the agent */ }
    process.exit(0);
  });
} else {
  module.exports = { report, validate, driftWarning };
}
