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
