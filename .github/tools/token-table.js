#!/usr/bin/env node
'use strict';
// Summarises .github/logs/token-usage.log into a markdown token-utilisation report.
// Usage: node .github/tools/token-table.js [log] [out]
// Each log line is "<timestamp> <tool> ~<N> tokens", where N is the result size estimate (characters / 4).
const fs = require('node:fs');
const logsDir = require('./token-policy.js').logsDir();
const log = process.argv[2] || require('node:path').join(logsDir, 'token-usage.log');
const out = process.argv[3] || '-';
const re = /^(\S+)\s+(\S+)\s+~(\d+) tokens/;
const rows = fs.readFileSync(log, 'utf8').split(/\r?\n/).map((l) => re.exec(l)).filter(Boolean)
  .map((m) => ({ ts: m[1], tool: m[2], tokens: +m[3] }));
const by = {};
for (const r of rows) { const t = (by[r.tool] ||= { calls: 0, tokens: 0, max: 0 }); t.calls++; t.tokens += r.tokens; t.max = Math.max(t.max, r.tokens); }
const total = rows.reduce((a, r) => a + r.tokens, 0);
let md = '# Token utilisation (tool results)\n\n';
md += `Source: \`${log}\`, ${rows.length} tool calls, ${rows[0] ? rows[0].ts.slice(0, 10) : 'n/a'} to ${rows.length ? rows[rows.length - 1].ts.slice(0, 10) : 'n/a'}.\n`;
md += 'Tokens are estimates (characters / 4) of what each tool returned. The log does not include the model conversation itself.\n\n';
md += '| Tool | Calls | Tokens returned | Largest single result |\n|---|---|---|---|\n';
for (const [k, v] of Object.entries(by).sort((a, b) => b[1].tokens - a[1].tokens)) md += `| ${k} | ${v.calls} | ${v.tokens} | ${v.max} |\n`;
md += `| **Total** | **${rows.length}** | **${total}** | |\n\n`;
md += 'Reading: this is a measurement and a warning. The savings come from `before-hook.js`, which blocks lockfile reads, large unbounded reads, images and oversized Jira or Confluence writes before they cost tokens.\n';
const evLog = process.argv[4] || require('node:path').join(logsDir, 'token-events.log');
let events = [];
try { events = fs.readFileSync(evLog, 'utf8').split(/\r?\n/).filter(Boolean).map((l) => l.split(' ')); } catch { /* no events yet */ }
md += '\n## Token-policy events\n\n';
if (!events.length) md += 'None recorded in `' + evLog + '`.\n';
else {
  const c = {};
  for (const e of events) { const k = `${e[1]} (${e[2]})`; c[k] = (c[k] || 0) + 1; }
  md += '| Scenario (action) | Count |\n|---|---|\n' + Object.entries(c).map(([k, v]) => `| ${k} | ${v} |`).join('\n') + '\n';
}
fs.writeFileSync(out, md);
console.log(md);
