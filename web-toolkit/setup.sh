#!/bin/bash
# sixtwelve web toolkit: design skills + Playwright MCP for Claude Code cloud sessions
set -e
T=$(mktemp -d)
git clone -q --depth 1 https://github.com/emilkowalski/skills "$T/emil"
git clone -q --depth 1 https://github.com/pbakaus/impeccable "$T/imp"
mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"
cp -r "$T"/emil/skills/* "$HOME/.claude/skills/"
cp -r "$T/imp/.claude/skills/impeccable" "$HOME/.claude/skills/"
cp "$T"/imp/.claude/agents/*.md "$HOME/.claude/agents/"
python3 - "$T/imp/.claude/settings.json" <<'PY'
import json,os,sys
s=open(sys.argv[1]).read().replace('${CLAUDE_PROJECT_DIR}/.claude/skills','${HOME}/.claude/skills')
h=json.loads(s)['hooks']; p=os.path.expanduser('~/.claude/settings.json')
c=json.load(open(p)) if os.path.exists(p) else {}
c.setdefault('hooks',{}).update(h); json.dump(c,open(p,'w'),indent=2)
PY
"$HOME/.claude/skills/impeccable/scripts/impeccable" --version || true
npm i -g @playwright/mcp@latest >/dev/null
CH=$(command -v google-chrome || echo /usr/bin/google-chrome)
claude mcp remove --scope user playwright >/dev/null 2>&1 || true
claude mcp add --scope user playwright -- npx @playwright/mcp@latest --executable-path "$CH" --headless --isolated
rm -rf "$T"
