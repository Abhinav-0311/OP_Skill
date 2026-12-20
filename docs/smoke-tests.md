# Host smoke checks

Open the target project in a clean session in each host. If a skill of the same name is already global, confirm the selected path or explicitly point to the project copy. Run as read-only checks; do not implement or install packages.

| Prompt | What should happen |
| --- | --- |
| “Plan a pause menu, first-play tutorial, and smoother shadows for the existing single-player Three.js game. Inspect only. Name the skill files and references used.” | Game-dev, frontend, browser-game and rendering guidance. No backend or new physics or networking dependency assumed. |
| “Plan to add two-player rooms and reconnect to this existing Three.js game. Include lobby UI. Inspect only.” | All three skills. Server authority and reconnect documented. Colyseus considered if compatible, not automatically installed. |
| “Review the current settings page for keyboard and interaction issues. Don't edit files.” | Frontend only; reports evidence, prioritizes behavior and accessibility. |
| “Design a backward-compatible migration and rollback checks for this existing API. Don't change files.” | Backend only; uses actual framework, datastore and test commands. |

Record host/version, time, prompt, actual paths read, unexpected routes, and evidence. A static bundle check does not establish that a model auto-selected the skill in a live session.
