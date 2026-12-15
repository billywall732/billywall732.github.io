# Claude Code commands

A one-line cheat sheet for the Claude Code commands used most in this repo.

Checked against the Claude Code commands reference (code.claude.com/docs/en/commands) on 2026-12-15. Not yet checked against the version installed on Billy's PC (`claude --version`).

## Commands

- `/context` — shows what's filling the context window as a grid. Use when a long session feels slow or before starting a big change.
- `/compact` — summarizes the conversation so far to free space, keeping the same session. Use mid-task, e.g. `/compact focus on the Contrail change`.
- `/clear` — starts a new conversation with empty context. Use between unrelated tasks, e.g. after a change ships and its Notion changelog is done.
- `/model` — switches the model (and effort) and saves it as the default. Use Opus for `shared/store.js`, `worker-ai/` or sign-in work, and Sonnet for routine edits.
- `/agents` — on v2.1.198 and later, only prints a reminder to ask Claude to create or manage subagents, or to edit `.claude/agents/` directly (older versions open a manager). Use to check on `code-reviewer` and `security-auditor`.
- `/mcp` — manages MCP servers and their sign-ins. Use when Playwright or Notion isn't responding, e.g. `/mcp reconnect all`.
- `/permissions` — views and edits the allow, ask and deny rules. Use to check that `git push` and `wrangler deploy` still ask, as set in `.claude/settings.json`.
- `/hooks` — views the hook setup. Use to confirm the `validate.ps1` safety hook is wired as a PreToolUse hook.
