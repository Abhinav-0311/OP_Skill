# Rendering and polish by visible problem

Before adding effects, define an art direction, readable gameplay silhouettes, material separation, meaningful lighting, and feedback for key actions. Capture a baseline screenshot or short clip from a representative camera. Define platform and performance targets from the project, then add only effects that improve that shot or playtest.

| Problem | Candidate techniques | Verify |
| --- | --- | --- |
| Flat or sterile surfaces | Procedural textures, displacement mapping where silhouettes matter, restrained edge wear | Readability, repetition, geometry and texture budget |
| Cutouts look wrong | Alpha masks | Sorting, mip transitions, cutout edges |
| Weak grounding and light direction | Soft shadows, ambient occlusion; baked or real-time global illumination only where supported and useful | Contact, no over-dark outlines, frame time |
| Water or glossy planar surface looks static | Planar reflection where camera and platform justify it; flow-map distortion for directional movement | Reflections under camera motion, cheaper fallback |
| Smoke, magic, or impacts don't read | Particle systems, turbulence textures, selective volumetric lighting | Timing, overdraw, gameplay visibility, lower-tier fallback |
| Terrain or props repeat mechanically | Poisson-disk sampling for spacing, texture splatting for terrain blends | Density, seams, collisions, deterministic generation where required |
| Skin, wax, or foliage looks unnaturally opaque | Subsurface scattering where materials and target renderer justify it | Scale, lighting response, cheaper material alternative |

Pick a small set; do not sprinkle effects across the scene. Verify against the same camera, input, and target device. Consider [Material Maker](https://github.com/RodZill4/material-maker), [FastNoise Lite](https://github.com/Auburn/FastNoiseLite), [Effekseer](https://github.com/effekseer/Effekseer), or [PixelFX](https://github.com/patch-gg/pixelfx) only when their output/runtime fits the project.

## Three.js diagnostics

Use the matching Mergestorm guide as a reference; don't install the skill pack or replace the renderer for a single issue.

- [Rendering performance](https://github.com/marginsystems/threejs-game-rendering/blob/main/skills/threejs-performance/SKILL.md): When reflections or post-processing slow a scene, measure frame time and draw calls with the same camera, resolution, and anti-aliasing. Isolate the main, reflection, and post-processing passes before changing quality settings.
- [Lighting and reflections](https://github.com/marginsystems/threejs-game-rendering/blob/main/skills/threejs-game-rendering/SKILL.md): For weak bounce lighting or unconvincing reflections, compare one baked-light or reflection test scene against the baseline before adopting its Blender or rendering workflow.
- [Character animation](https://github.com/marginsystems/threejs-game-rendering/blob/main/skills/threejs-character-animation/SKILL.md): If feet slide or transitions pop, inspect one gait cycle and one interrupted transition at gameplay speed and in slow motion. Validate foot contact and movement speed together.
