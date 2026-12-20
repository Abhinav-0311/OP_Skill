# Motion and design discovery

- [GSAP](https://gsap.com/docs/v3/) for complex, coordinated timelines or scroll-linked sequences. Prefer existing CSS or motion primitives for ordinary feedback. Scope and clean up timelines and listeners.
- [Lenis](https://github.com/darkroomengineering/lenis) for deliberate smooth-scroll experiences. Preserve anchor navigation, focus, nested scroll and reduced-motion behavior. Verify only one owner for the scroll container.
- [Vanta.js](https://github.com/tengbao/vanta) for an optional animated background. Provide a static fallback and keep it separate from the primary experience. Don't add a second 3D loop to a game shell by default.

Use the [existing component library guide](ui-libraries.md) first. Optional tools from the supplied screenshot are sorted by the decisions they might help with; star counts and promotional claims are not evidence.

| Decision | Candidates |
| --- | --- |
| Sketch or review a direction | [Excalidraw](https://github.com/excalidraw/excalidraw), [Superdesign](https://github.com/superdesigndev/superdesign), [Impeccable](https://github.com/pbakaus/impeccable), UI UX Pro Max and Taste Skill (see core workflow); Open Design (exact source pending) |
| Components and icon feedback | shadcn and Magic UI (see component guide), [itshover](https://github.com/itshover/itshover), [Fluent Emoji](https://github.com/microsoft/fluentui-emoji); screenshot entries beUI and Animated Icons (exact sources pending) |
| Typography and palettes | [Maple Mono](https://github.com/subframe7536/maple-font), [Recursive](https://github.com/arrowtype/recursive), [0xProto](https://github.com/0xType/0xProto), [Pastel](https://github.com/sharkdp/pastel) |
| Background or export | [css-doodle](https://github.com/css-doodle/css-doodle), [SnapDOM](https://github.com/zumerlab/snapdom); Pattern Craft (exact source pending) |
| Targeted quality pass | [Unslop Anything](https://github.com/erkamyaman/unslop-anything) is already an optional reference; the screenshot's separate “unslop” label is not assumed to be that repository. |

Before adopting anything, confirm source, license, compatibility, accessibility, and actual need. Compare a rendered flow, not just a demo component.
