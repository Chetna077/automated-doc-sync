#!/usr/bin/env node
'use strict';
// `npm run config`: prints every setting the SDLC pipeline will use and the file it came from.
// Nothing is hard-coded here: it only reads pipeline.yml, app-profile.yml, the agent and skill headers and token-policy.json.
// Secrets are never printed: the GitHub token is entered in VS Code and is never stored.
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r/g, '');
const header = (text, key) => {
  const m = text.match(new RegExp('^' + key + ':\\s*(.*)$', 'm'));
  return m ? m[1].replace(/\s+#.*$/, '').replace(/^["']|["']$/g, '').trim() : '(not set)';
};

const pipeline = read('.github/config/pipeline.yml');
const profile = read('config/app-profile.yml');
const stages = [...pipeline.matchAll(/^\s+- (\S+)\s*$/gm)].map((m) => m[1]);

console.log('Pipeline order (.github/config/pipeline.yml):');
for (const [i, s] of stages.entries()) {
  const agent = read(`.github/agents/${s}.agent.md`);
  console.log(`  ${String(i + 1).padStart(2, '0')} ${s}`);
  console.log(`       model ${header(agent, 'model')} | tools ${header(agent, 'tools')}`);
  console.log(`       output ${header(agent, 'output')}`);
}

console.log('\nCommands (config/app-profile.yml, "commands"):');
const cmds = profile.match(/^commands:\n((?:\s+.*\n?)+)/m);
if (cmds) for (const l of cmds[1].split('\n').filter((x) => /^\s+\w+:/.test(x))) console.log('  ' + l.trim());

console.log('\nFolders:');
console.log(`  run output   ${header(profile, 'output_dir')}/<JIRA-ID>/   (00-... to 08-... by stage)`);

console.log('\nAuthorization (values are never printed):');
console.log('  GitHub    Personal Access Token typed into VS Code when the MCP server starts (.vscode/mcp.json, input github-token)');
console.log('  Atlassian sign-in through the Atlassian MCP (no key stored)');
console.log(`  MCP servers   ${Object.keys(JSON.parse(read('.vscode/mcp.json')).servers).join(', ')}   (.vscode/mcp.json)`);

const policy = JSON.parse(read('.github/config/token-policy.json'));
const count = {};
for (const r of policy.rules) { const k = `${r.when}/${r.action}`; count[k] = (count[k] || 0) + 1; }
console.log(`\nToken policy (.github/config/token-policy.json): ${policy.rules.length} rules  ${Object.entries(count).map(([k, v]) => `${k}=${v}`).join('  ')}`);
for (const r of policy.rules.filter((x) => x.metric && x.operator)) console.log(`  ${r.when.padEnd(6)} ${r.name.padEnd(30)} ${r.metric} ${r.operator} ${r.value} -> ${r.action}`);
console.log('  Switches: TOKEN_SAVER=off, TOKEN_SAVER_LOG=off, TOKEN_POLICY_FILE=<other policy file>');

console.log('\nSkills:');
for (const d of fs.readdirSync(path.join(root, '.github/skills'))) {
  console.log(`  ${d.padEnd(26)} allowed-tools ${header(read(`.github/skills/${d}/SKILL.md`), 'allowed-tools')}`);
}
