# UI libraries and registries

Start with existing components, tokens, and motion primitives. When a gap remains, choose the smallest fitting component from the catalog and adapt it to the project. Use the frontend skill's motion dial, design direction, and accessibility checks to judge fit.

| Need | Library | What to look for |
| --- | --- | --- |
| Design-system foundation | [shadcn/ui](https://ui.shadcn.com/) | Composable controls and accessible primitives copied into the project as editable source. |
| Component discovery | [21st.dev](https://21st.dev/) | Community React components, themes, and templates. Check the selected entry's own dependencies and reuse terms. |
| Animate existing controls | [Animate UI](https://animate-ui.com/) | Animated primitives for Radix, Base UI, and React Aria. Match the control's existing primitive and test its keyboard and focus behavior. |
| Small reusable transitions | [Motion Primitives](https://github.com/ibelick/motion-primitives) | Composable React/Motion patterns for interface transitions and animated content. |
| Custom text, backgrounds, and cards | [React Bits](https://reactbits.dev/) | Copy-in React effects with CSS and Tailwind variants. Check performance for continuously animated backgrounds. |
| Marketing-page effects | [Magic UI](https://magicui.design/) | React, Tailwind, and Motion components for visual emphasis. Check whether a selected block or template requires Pro access. |
| Marketing blocks and templates | [Aceternity UI](https://ui.aceternity.com/) | React/Tailwind/Motion sections and microinteractions. Check availability and terms for the specific item. |
| Specialized shadcn blocks | [Cult UI](https://www.cult-ui.com/docs) | Registry entries for specialized controls, animated blocks, and page sections. |
| Voice and AI feedback | [Libraries.dev](https://libraries.dev/) | Avatars, thinking indicators, voice visualizers, and ML-powered UI. Check the individual entry for React, SwiftUI, or React Native support and any runtime or model requirements. |
| AI agent interfaces | [affectUI](https://github.com/flohoeller/affectui) | Single-file React components for agent runs, tool calls, traces, handoffs, and approvals. Inspect each entry's imports and registry metadata. |

Before adding copied code, review the source, registry metadata, and dependencies. Confirm framework and styling compatibility, client/server placement, and reuse terms. Use the project's package manager if an install is needed. Verify responsive layout, keyboard interaction, focus visibility, and reduced motion for the chosen component.
