# OP_Skill

Three reusable workflows for **frontend**, **backend**, and **game-dev**. Codex and Antigravity use the same canonical project skills; Claude Code gets three generated adapters. Optional tools and upstream catalogs are references, not dependencies.

## Use in a project

1. Clone this repository. Inside it, the skills are already in the discovery folders.
2. To add them to another project, run `node scripts/skills.mjs install-project "PATH-TO-PROJECT"` from this checkout (Node.js 20+). Review and commit the generated files in that project so teammates don't need to run setup individually.
3. Open the target as the workspace root. Prompt normally, or invoke a skill by name. Example: “Use game-dev to improve this Three.js game's restart flow, HUD, and shadows. Keep it local-only. Verify the playable flow and report gaps.”

To make the skills available across projects on your machine, run `node scripts/skills.mjs install-global`. It installs the three skills in `~/.agents/skills` for Codex/Antigravity and copies the canonical bundles into `~/.claude/skills` for Claude Code. It won't change other host-specific skill directories. If older skills share these names, host precedence varies; verify the active source before relying on automatic routing. Prefer committed project skills for consistent team use.

Install dry run: append `--dry-run` to either install command. Re-running an install is safe; identical files are skipped and different or unrecognized local files are not overwritten. An existing project `AGENTS.md` or `CLAUDE.md` is preserved. If it lacks routing, optionally add links/imports manually from this repository's templates. To update an installed pack, review the diff and reconcile the changed files explicitly; setup never force-overwrites.

## Maintain the pack

1. Edit `.agents/skills/<name>/SKILL.md` or its matching reference.
2. Run `node scripts/skills.mjs sync` after changing a skill's name or description, then `node scripts/skills.mjs check` and `node --test`.
3. Use the [host smoke prompts](docs/smoke-tests.md) to verify discovery and routing. See [host notes](docs/host-notes.md) for platform behavior and catalog links.

This pack does not install plugins, run third-party code, generate assets, or change agent permissions. Keep source and license checks separate from selecting a workflow.
