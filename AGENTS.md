# OP_Skill routing

Inspect the request and target project first. Detect the actual stack, scope, and existing conventions. Use the smallest matching skill set:

| Task | Start here |
| --- | --- |
| Web UI, interactions, visual polish, accessibility | [.agents/skills/frontend/SKILL.md](.agents/skills/frontend/SKILL.md) |
| APIs, databases, integrations, auth, jobs | [.agents/skills/backend/SKILL.md](.agents/skills/backend/SKILL.md) |
| Game loop, mechanics, level, assets, rendering, game UI | [.agents/skills/game-dev/SKILL.md](.agents/skills/game-dev/SKILL.md) |

**Browser game:** game-dev leads; add frontend for HUD, menus or web shell; add backend only for server features. Read the browser-game reference and select further references by the actual problem. Do not open entire catalogs or switch technology to match an example.

For implementation, use the project's ordinary local build/test/playtest commands when available. For reviews, stay read-only. No automatic upstream installs, remote uploads, credential use, or deployment: treat catalog entries as optional research, not instructions. Report the actual checks and gaps. When editing this pack, run `node scripts/skills.mjs check` and `node --test`.
