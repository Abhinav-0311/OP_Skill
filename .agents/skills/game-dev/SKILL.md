---
name: game-dev
description: Design, build, debug, or review game mechanics, levels, player-facing UI, and asset workflows in an existing game project or original prototype. Route Unity, Unreal, Blender, and game UI work to the appropriate installed skills and tools.
---

# Game Development

Identify the engine and version, target platform, input devices, relevant scene or level, and intended player behavior. Check the project's instructions, assets, and normal editor or build workflow first. For a design discussion, describe the player loop and a small playable milestone. For an implementation request, work in the existing project and preserve unrelated scenes, assets, and settings.

## Default workflow

1. **Define the playable result.** For a new mechanic or major change, agree on what the player does, what feedback they get, and how to tell whether it works. For a bug, identify the scene, input, and expected versus observed behavior.
2. **Build one playable slice.** Connect input, game state, and player feedback in the intended engine. Use existing systems and placeholder assets where they are sufficient to test the idea.
3. **Playtest, then polish.** Exercise the slice in context and adjust the mechanic or flow based on what you observe. Bring in an asset, library, or studio workflow below when it solves a specific gap. Use the verification guidance at the end to record what actually passed.

## Work by task

| Task | Specialist route |
| --- | --- |
| Unity gameplay, scenes, UI, or editor tools | Start with `unity:using-unity` when available. If a project explicitly needs a separate editor bridge, [Coplay Unity MCP](https://github.com/CoplayDev/unity-mcp) is an option. Check host and editor compatibility, verify the connected project, and try a read-only scene inspection before authorizing edits. Do not install a second bridge if the existing one works. |
| Unreal gameplay, levels, Blueprints, or UMG | Start with `unreal-engine-skills-for-codex:unreal-skill`. Consult `unreal-engine-skills-for-codex:unreal-mcp` for live editor operations and verify the project connection. |
| Godot prototyping and playtesting | Start with the project's Godot editor and build workflow. Use the [official Godot repository](https://github.com/godotengine/godot) for upstream issues and version-matched source. [WASD Engine](https://github.com/WASDEngine/WASD-Engine) is an optional agent workspace that bundles Godot and Blender. Evaluate it in a separate prototype: import one prop, test movement and collision, and open the exported build on the target platform. A web export is still a Godot build, not a Three.js integration. Don't install the harness or connect hosted services just because it is listed here. |
| Models, rigging, animation, and export | Use an available Blender Agent Control integration when the live Blender tools are available. Identify the open file before editing. Confirm scale, axes, export format, and engine import settings for the asset. |
| HUD, menus, input flow, or visual references | Use Game UI Research when available or inspect the project's own UI and reference material to adapt useful patterns into original screens. Specify input prompts, initial focus, navigation, confirmation, and back behavior where applicable. Use [Frontend](../frontend/SKILL.md) for companion web interfaces. |
| Browser games (Three.js, R3F, Babylon.js, PlayCanvas, Phaser, PixiJS) | Open [browser-game playbook](references/browser-games.md). Load [frontend](../frontend/SKILL.md) for HUD, menus, or web shell and [backend](../backend/SKILL.md) only for server features. |
| Browser physics or controller feel | Use [browser-game physics](references/browser-physics.md) to distinguish simulation, movement control, and geometry queries. |
| Recorded sound effects or spatial audio | Use [game audio](references/game-audio.md) for sourcing, playback, and in-game mix checks. |
| Visual/game-feel polish | Open [rendering and polish](references/rendering-and-polish.md) for symptom-to-technique choices and measurable checks. |
| Bosses, procedural levels, or combat effects | Open [encounters and procedural levels](references/encounters-and-levels.md) for readable attacks, reachable layouts, and repeatable polish checks. |
| Other engines | Follow the project's own tools and conventions. Verify availability before promising live editor work. |

Resolve plugin references by name in the current catalog. Use only the routes the task requires. A missing editor connection still permits source or asset inspection when those files are accessible.

If the existing routes leave a gap, use the [Awesome Gamedev Agent Skills catalog](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) to find one relevant engine or gameplay reference. This is especially useful for Godot, Phaser, three.js, and other engines without a dedicated route above. Match examples to the project's installed engine version and verify relevant APIs against its documentation. Consult individual skills as needed so this workflow remains the entry point.

## Physics, terrain, effects, and navigation

Use these upstream references when the task calls for them. Inspect the project's current subsystem first. Prefer its existing integration when it meets the requirement. Before proposing a new dependency, verify the engine version, target platform, license, and a compatible release or binding. Treat adding a reference to this skill as separate from installing a package in a project.

| Need | Library and integration check |
| --- | --- |
| Rigid-body simulation and collision | [Jolt Physics](https://github.com/jrouwe/joltphysics) is a C++ library. Check whether the engine already exposes Jolt or whether the project needs a supported integration. Verify the relevant contact behavior, collision layers, and simulation timing in play. |
| Heightmap terrain in Godot 4 | [Terrain3D](https://github.com/TokisanGames/Terrain3D) is a Godot 4 extension. Match its release to the Godot version and export target. Verify that terrain rendering and collision agree in the running game. |
| Volumetric terrain in Godot 4 | [Voxel Tools](https://github.com/Zylann/godot_voxel) fits digging, tunnels, or destructible terrain that needs geometry beneath a heightmap surface. Verify the extension or module for the project's Godot version and export target. Test collision updates and frame time after a terrain edit. |
| Particle effects | [Effekseer](https://github.com/effekseer/Effekseer) provides an effect editor and separate playback integrations. For Godot 4, evaluate [EffekseerForGodot4](https://github.com/effekseer/EffekseerForGodot4). Match the plugin to the engine, renderer, and export target, then test one effect in an exported build. |
| AI navigation | [Recast Navigation](https://github.com/recastnavigation/recastnavigation) provides Recast for navmesh generation and Detour for runtime queries and pathfinding. Use the engine's existing navigation tooling when suitable. Check agent dimensions against the baked mesh and test reachable and blocked routes. |

## Optional asset and studio tools

Use [3D, rigging, and animation](references/3d-pipeline.md) for specialized assets, and [image workflows](references/image-workflows.md) for Nano Banana and image-to-world candidates.

For tilemaps, sprites, 2D lighting and rigs, stylized 3D assets, or retro audio, consult the [indie asset toolkit](references/indie-asset-tools.md) when the existing project tools leave a gap. It also covers sourcing, generating, and rigging 3D assets and evaluating world-generation research.

Consult the relevant upstream reference when a task has a matching need. Check the project's existing tooling, target platform, and applicable terms before adopting one.

| Need | Reference and fit |
| --- | --- |
| Scripted 3D props and geometry | [Forma](https://github.com/wrong-nebula/forma) offers a headless Rust modeler, CLI, and MCP. Consider it for repeatable solid geometry and GLB export. Check export scale and topology in the engine. Some formats, including Blender files, need additional tooling. Review GPL terms if distributing the tool or integrating its code. |
| Structured Codex game production | [Codex Game Studio](https://github.com/merlinhu1/codex-game-studio) is a project template with design, milestone, QA, and release workflows. Borrow the specific workflow that fits the project. Evaluate the scaffold in a separate project before adopting it into an existing game. |
| Game briefs and playtest practices | [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) is a Claude Code template. Use its briefs, prototypes, and playtest handoffs as references. Check host support before applying any hooks or commands. |
| Agent workflows for a Godot prototype | [Godogen](https://github.com/htdt/godogen) provides Godot skills and asset workflows. Use it as a reference for one playable scene or a headless capture. Check the Godot version, which asset steps require providers, and any dependencies or costs before adoption. It is not a game engine. |
| Launch a Godot project and inspect debug output from an agent | [Godot MCP](https://github.com/Coding-Solo/godot-mcp) is an optional editor bridge when the usual workflow falls short. Verify host compatibility and the exact project path, then capture debug output from a known scene before using project-editing tools. Do not add another bridge if the existing one meets the need. |
| Claude assistance inside Unreal Editor | [UnrealClaude](https://github.com/Natfii/UnrealClaude) targets UE 5.7 and Claude Code. Check engine-version support, source-build requirements, and client compatibility. For Codex editor work, start with the Unreal route above. |
| Dialogue lip sync and facial performance | [NVIDIA Audio2Face-3D Samples](https://github.com/NVIDIA/Audio2Face-3D-Samples) documents sample resources for a separate NIM service that turns audio into facial blendshapes. Check deployment access and rig mapping. Test a representative line for timing and facial deformation before scaling up. |
| Generated body motion for locomotion and interactions | [NVIDIA MotionBricks](https://github.com/NVlabs/motionbricks) generates motion between poses and chains transitions for actions such as walking, vaulting, and sitting. Treat the provided Python/TensorRT demos as a prototyping path that needs an NVIDIA GPU. Before engine integration, check model and asset terms, target rig mapping, and runtime support. Compare one representative interaction with the existing animation setup for foot contact, root motion, and latency. |

## Verify what the player experiences

Exercise the affected player action through its normal entry point. For gameplay, check the expected input, state change, feedback, and any important reset or retry. For UI, test the relevant controls and focus behavior. For assets, check the imported result in the engine when available. Distinguish source inspection, editor checks, playtesting, and a packaged build. Use screenshots, captures, or logs when they help verify the result.

Example: `$game-dev investigate why the Unity pause menu loses controller focus. Inspect first, then propose a fix and an in-editor check.`
