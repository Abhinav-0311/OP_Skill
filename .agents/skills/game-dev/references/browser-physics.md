# Browser-game physics

Keep the project's working physics engine. Decide whether the gap is in simulation, controller behavior, or geometry queries before adding another tool.

| Need | Option |
| --- | --- |
| A third-person controller or vehicle for React Three Fiber + Rapier | [Ecctrl](https://github.com/pmndrs/ecctrl). Check installed peer versions, input ownership, and camera behavior. It is a controller toolkit, not a separate simulation engine. |
| Evaluate a browser physics engine for joints or vehicles | [JoltPhysics.js](https://github.com/jrouwe/JoltPhysics.js), the browser port of native Jolt, has [interactive examples](https://jrouwe.github.io/JoltPhysics.js/). Compare one scene against the existing engine before considering a switch. |
| Basic 3D rigid bodies in a new pure-JavaScript prototype | [Cannon-es](https://github.com/pmndrs/cannon-es). Choose it only if the project benefits from avoiding a WASM runtime and its required behaviors pass in the target browser. |
| Picking, ground queries, or spatial queries against a detailed mesh | [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh). It accelerates geometry queries; it does not simulate rigid bodies. |

Test on one small scene: a flat surface, a slope or step, a movable prop, and the normal retry path. Confirm believable scale, stable collider contact, correct collision layers, and restart cleanup. Check at different rendered frame rates before tuning mass, friction, or bounce. Prefer simple collider shapes for moving objects; use detailed geometry only where it improves the actual result.
