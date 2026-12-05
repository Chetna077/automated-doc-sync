#!/usr/bin/env bash
# Proves skills are wired: every skill has valid frontmatter, and every skill an agent names exists.
lf() { tr -d '\r' < "$1"; }
ROOT="${1:-.github}"; SK="$ROOT/skills"; AG="$ROOT/agents"; fail=0
for d in "$SK"/*/; do
  n=$(basename "$d"); f="$d/SKILL.md"
  [ -f "$f" ] || { echo "FAIL: $n has no SKILL.md"; fail=1; continue; }
  lf "$f" | grep -q "^name: $n$" && lf "$f" | grep -q '^description: ' || { echo "FAIL: $n frontmatter invalid"; fail=1; }
  lf "$f" | grep -q '^allowed-tools: ' || { echo "FAIL: $n has no allowed-tools"; fail=1; }
done
for a in "$AG"/*; do
  lf "$a" | grep -q '^output: ' && lf "$a" | grep -q '^instructions:' || { echo "FAIL: $(basename "$a") needs instructions and output in its frontmatter"; fail=1; }
  lf "$a" | grep -q '^tools: ' || { echo "FAIL: $(basename "$a") needs tools in its frontmatter"; fail=1; }
  for s in $(lf "$a" | grep -o 'Use the `[a-z-]*` skill' | sed 's/Use the `\(.*\)` skill/\1/'); do
    [ -f "$SK/$s/SKILL.md" ] || { echo "FAIL: $(basename "$a") references missing skill $s"; fail=1; }
  done
done
for d in "$SK"/*/; do n=$(basename "$d"); grep -rq "\`$n\` skill" "$AG" || { echo "WARN: skill $n is not used by any agent"; }; done
[ $fail -eq 0 ] && echo "skills-check: OK ($(ls "$SK" | wc -l) skills, all referenced skills exist)"
exit $fail
