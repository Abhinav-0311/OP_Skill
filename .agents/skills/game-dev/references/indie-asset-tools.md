# Indie asset toolkit

Use the tool that addresses a specific asset need. Keep editable sources and test one export in the target engine before producing a batch. Confirm the import path, format, and reuse terms for any third-party assets or runtimes.

| Need | Tool and engine check |
| --- | --- |
| Author tile-based 2D levels | [LDtk](https://ldtk.io/) for maps, layers, and entities. Check that the importer preserves tiles, entity data, and collision conventions. |
| Draw and animate pixel art | [Pixelorama](https://orama-interactive.itch.io/pixelorama) for sprites and frame animation. Check atlas slicing, frame timing, and pixel filtering. |
| Build procedural textures | [Material Maker](https://www.materialmaker.org/) for node-based texture authoring. Verify map channels, tiling, and normal-map orientation in the engine. |
| Light flat pixel sprites | [Pixel Art Lighter](https://www.moonfell-rpg.com/pixel-lighter) for generating sprite normal maps and previewing lighting. Check moving lights and normal-map orientation in the target renderer. |
| Model and paint low-poly assets | [Blockbench](https://www.blockbench.net/) for stylized models and texture painting. Verify export format, scale, pivots, and material import. |
| Sculpt voxel art | [Goxel](https://goxel.xyz/) for voxel props and scenes. Check the exported mesh, palette, and scale. |
| Rig and animate 2D characters | [Rigby2D](https://rigby2d.com/) for skeletal animation. Verify runtime compatibility and test one loop with its textures, events, and constraints. |
| Generate short game sound effects | [Bfxr](https://www.bfxr.net/) for pickup, UI, and arcade-style cues. Check loudness and clipping in the game mix. |
| Compose chiptune music | [Furnace](https://github.com/tildearrow/furnace) for multi-system tracker composition. Test the exported audio and loop seam in-engine. |
| Block out low-poly characters | [Dust3D](https://dust3d.org/) for sketch-based modeling. Inspect the mesh and confirm what cleanup or rigging it needs before using it in-game. |

## 3D sourcing, generation, and rigging

Start with an existing asset when it fits. For a new asset, test one mesh through cleanup, optional rigging, and engine import. Check triangle count, scale, UVs, and material maps before committing to a batch.

| Need | Tool and engine check |
| --- | --- |
| Source an environment asset | [Poly Haven](https://polyhaven.com/license) supplies CC0 HDRIs, textures, and models. Select a resolution and mesh size appropriate to the target. |
| Generate a textured prop from an image | [Tencent Hunyuan3D-2.1](https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1) covers image-to-3D and PBR texture synthesis. Check model terms and hardware requirements. Review geometry and material channels before import. |
| Create a first-pass 3D character rig | [UniRig](https://github.com/VAST-AI-Research/UniRig) predicts skeletons and skin weights. Inspect bone placement and deformation in representative poses, then verify retargeting in the engine. |
| Explore text-to-world generation | [Meta WorldGen](https://arxiv.org/abs/2511.16825) is research on generating traversable 3D scenes from text. Verify current access and export support before choosing it for a pipeline. Test traversal, collisions, and frame time in the target engine before treating a scene as playable. |
