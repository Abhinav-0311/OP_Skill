# Optional 3D, rigging, and animation

| Need | Candidates and integration gate |
| --- | --- |
| Reusable art | [Kenney](https://kenney.nl/assets), [Quaternius](https://quaternius.com), [Poly Pizza](https://poly.pizza), [Poly Haven](https://polyhaven.com). Record per-asset terms, attribution, source, scale, and import settings. Polyfork: exact upstream link pending; don't substitute a similarly named repo. |
| Model creation, reconstruction, and export | Blender or a reviewed Blender MCP already connected to the intended file; [PoBruno mcp-blender-agent](https://github.com/PoBruno/mcp-blender-agent) is a named option. [Hunyuan3D](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) for generative prototyping; [MapAnything](https://github.com/facebookresearch/map-anything) for reconstruction research, not a ready-made world generator. Inspect topology, texture/UVs, axes, collision, and the imported result. |
| Rigging | [UniRig](https://github.com/VAST-AI-Research/UniRig), [SkinTokens](https://github.com/VAST-AI-Research/SkinTokens), [Make-It-Animatable](https://github.com/jasongzy/Make-It-Animatable). Check bones, mesh weights, deformation, retargeting, and export. |
| Animation | [Kimodo](https://github.com/nv-tlabs/kimodo), [ozz-animation](https://github.com/guillaumeblanc/ozz-animation), [Epic Game Animation Sample](https://dev.epicgames.com/documentation/en-us/unreal-engine/game-animation-sample-project-in-unreal-engine) for Unreal Motion Matching. Evaluate the Yarvix Smart Rig candidate only for an explicit Unreal rig task after verifying the exact source and supported version. |
| Asset and runtime tooling | [meshoptimizer](https://github.com/zeux/meshoptimizer) when delivery or geometry size is measured; [Wicked Engine](https://github.com/turanszkij/WickedEngine) only if it is the selected engine. Use the installed Unity editor's supported command-line flags, project asset tools and official package/import workflow instead of assuming there is one universal Unity CLI or asset-library plugin. |
| Pixel art | [PixelCore](https://github.com/xikhar/pixelcore) as an optional specialist workflow; see the [indie tools list](indie-asset-tools.md) first. |

Check asset provenance and service terms before import or distribution. Test one small representative asset end to end before bulk conversion.
