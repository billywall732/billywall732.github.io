# Claude Code commands

A one-line cheat sheet for the Claude Code commands worth using in this repo: what each does and when to reach for it.

Checked against the Claude Code commands reference (code.claude.com/docs/en/commands) on 2026-12-15. Not yet checked against the version installed on Billy's PC (`claude --version`); `/doctor prompt-audit` needs v2.1.283 or later.

## Core

- `/context` — shows what's filling the context window. Reach for it when a long session feels slow or before a big change.
- `/compact` — summarizes the conversation to free space, keeping the same session. Reach for it before hitting the wall, e.g. `/compact focus on the Contrail change`.
- `/clear` — starts a fresh conversation with empty context. Reach for it between unrelated tasks, after running the handoff skill.
- `/model` — switches the model and effort. Follow the routing rule: Opus for planning, judgment and tricky work (`shared/store.js`, `worker-ai/`, sign-in), Sonnet for routine edits, Haiku for search.
- `/agents` — on v2.1.198 and later, only prints a reminder to ask Claude about subagents or to edit `.claude/agents/` (older versions open a manager). Reach for it to check that `code-reviewer` and `security-auditor` are loaded.
- `/mcp` — lists MCP servers and their sign-ins. Reach for it to check that Playwright and Notion are actually connected, e.g. `/mcp reconnect all`.
- `/permissions` — views the allow, ask and deny rules. Reach for it to audit what runs without asking; `git push` and `wrangler deploy` must stay on ask.
- `/hooks` — views the hook setup. Reach for it to confirm your user-level `validate.sh` safety hook is registered as a PreToolUse hook.

## Keepers

- `/security-review` — checks the branch's diff against `origin`'s default branch for injection, auth issues and data exposure. Run it before shipping anything that touches Supabase, `shared/store.js` or user data.
- `/doctor prompt-audit` — audits CLAUDE.md, skills and instructions for bloat and contradictions. Reach for it after editing CLAUDE.md or `.claude/rules/`.
- `/fewer-permission-prompts` — scans past sessions and adds an allowlist to `.claude/settings.json`. **Guardrail:** keep only read-only commands (`git status`, `git diff`, `ls`, test runs); remove anything that writes, deletes or pushes before accepting.
- `/code-review high` — reviews the current diff for bugs and reports. **Guardrail:** never `--fix` or `--comment`; fixes happen only after Billy approves the findings.

## Use with guardrails

- `/goal <condition>` — keeps Claude working across turns until the condition is met. **Guardrail:** only tight, verifiable conditions (e.g. "tests pass"); an open-ended goal can burn the API budget. Stop it with `/goal clear`.
- `/batch <instruction>` — splits a large change into 5–30 parallel subagents, each in its own git worktree, after you approve the plan. **Guardrail:** read-only work or isolated worktrees only, never two writing agents in the same folder. Each subagent opens a PR, which pushes a branch, so say no to the plan unless you want those branches pushed.
