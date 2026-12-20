# Host capabilities and optional catalogs

- [Codex skills](https://developers.openai.com/codex/skills): shared workspace skills under `.agents/skills`; use `$frontend`, `$backend`, or `$game-dev` for an explicit route.
- [Claude Code skills](https://code.claude.com/docs/en/skills): the generated `.claude/skills` wrappers point to the matching canonical skill. Use `/frontend`, `/backend`, or `/game-dev`. New sessions are best for smoke checks.
- [Antigravity skills](https://antigravity.google/docs/skills/): project skills under `.agents/skills`; explicitly invoke with the host's slash command or skill selector. Use its Customizations view to check which skill source won if older globals exist.

Use the official host docs for Codex CLI, plugins, and [OpenAI's skills catalog](https://github.com/openai/skills). For an Antigravity-specific gap, [Agentic Awesome Skills](https://github.com/sickn33/agentic-awesome-skills) (formerly Antigravity Awesome Skills) is a discovery index, and [Antigravity Kit](https://github.com/vudovn/ag-kit) is a source of optional workflow patterns. Neither is a runtime dependency. Inspect individual entries, not entire packs. Never run catalog installers, enable hooks, or copy permissions as part of this pack's setup.
