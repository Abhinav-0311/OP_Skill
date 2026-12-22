---
name: frontend
description: Design, build, redesign, or audit the visual and interaction layer of web interfaces with product-specific art direction and adjustable 1–10 dials for layout variance, motion, and density. Use for landing pages, dashboards, design systems, components, or studying visual references.
---

# Frontend

## Start with the brief

Identify the audience, primary action, real content, and tone. In an existing project, inspect the target surface, design spec, tokens, components, and dependencies. Explicit user choices and project conventions take precedence over the defaults below. Preserve the existing stack, brand, and working flows within the requested scope.

- **Build:** Make the product's most characteristic content or action the focal point.
- **Redesign:** Work in place within the requested surface. Keep content and functionality unless the brief changes them.
- **Audit:** Rank findings by impact with evidence and suggested fixes. Leave files untouched.
- **Study:** Read a supplied URL or screenshot for hierarchy, typography, spacing, density, imagery, and the motion you can actually observe. Translate those choices into a distinct design for the user's product. A screenshot alone cannot establish motion or behavior.

## Taste dials

Accept three independent integers from 1 to 10, such as `variance=7 motion=3 density=5`. Keep explicit values and infer omitted dials from the brief, reference, or surrounding UI. If no direction exists, start at **8 / 6 / 4** for an expressive new page. A component edit inherits its surroundings. Flag invalid values and infer the affected setting from the brief.

| Dial | 1–3 | 4–7 | 8–10 |
| --- | --- | --- | --- |
| Variance | Predictable grids and alignment | Offset focal points and varied section rhythm | Intentional asymmetry with a clear reading order on mobile |
| Motion | Immediate response and subtle state feedback | Brief transitions and occasional coordinated reveals | Choreography or gesture physics for interactions that benefit from it |
| Density | Airy with one primary focus | Standard spacing and clear groupings | Compact data and controls with legible text and usable targets |

Starting points: editorial portfolio **8 / 4 / 3**, analytics dashboard **4 / 2 / 8**, task-focused form **3 / 2 / 5**. Every level respects reduced motion. Use high settings only where the added complexity supports the experience.

## Design, implement, verify

For a new surface or substantial redesign, agree on the primary user flow, visual direction, and what success looks like before implementation. For a focused fix, use the existing design as the brief. Treat the workflow below as the default and consult specialist references only for a concrete gap.

1. **Choose a layout before decorating.** Follow Anthropic's frontend-design emphasis on visual direction grounded in the subject, expressed through typography, palette, layout, and imagery. Take Hallmark's emphasis on structural variety: pick a page shape based on the content instead of repeating a generic hero-and-card template. Let dividers, cards, and numbering express real groups or sequence. Use honest copy and proof.
2. **Use a coherent system.** Reuse existing tokens and components. Use UI UX Pro Max only for a concrete research gap and only if a reviewed local copy is available. Otherwise proceed using the project design system and this workflow.
3. **Design the interaction.** Use Emil's responsive feedback, interruptible transitions, and trigger-anchored popovers. Use Apple's direct manipulation, spatial continuity, and velocity handoff where relevant to gestures. Favor existing motion primitives and short transitions with explicit properties. Protect repeated actions from delay and keep movement from obscuring content. Provide a reduced-motion fallback.
4. **Prove the flow before polishing.** Exercise the primary action and relevant loading, empty, error, disabled, and success states. Inspect the rendered interface at representative widths when tools are available. Check keyboard access, focus, contrast, reading order, and overflow. Then review hierarchy, copy, and motion. For a redesign, compare the affected flow before and after where practical. Report what you verified.

## References

- [Motion and visual toolkit](references/motion-and-design.md) for GSAP, Vanta.js, Lenis, and optional design resources. Use CSS or existing primitives first; one owner per animation or scroll loop. For browser HUD and shell, align start, pause, resume, retry, focus, and touch behavior with the game loop.
- [Reference-led pages](references/reference-led-pages.md) for landing pages based on screenshots, recordings, or a 3D scene. Use it when a single hero capture misses the page's structure or interaction behavior.

Use the matching reference when a decision needs more detail. This combined workflow defines the scope and deliverables.

- [UI libraries and registries](references/ui-libraries.md) when the project needs a component, motion pattern, marketing block, or AI interface that its current design system cannot readily cover.
- [Unslop Anything](https://github.com/erkamyaman/unslop-anything) for a targeted web or mobile UI review. Prioritize broken or hidden controls, interrupted tasks, and misleading states before visual clichés. Treat optional static detector findings as leads to confirm against the actual interface. Keep audit requests read-only and preserve brand and working behavior in authorized fixes.
- [Anthropic frontend-design](https://github.com/anthropics/claude-code/tree/main/plugins/frontend-design) for product-specific art direction.
- [Taste Skill](https://github.com/Leonxlnx/taste-skill-classics/blob/main/skills/taste-skill-v1/SKILL.md) for the three dials.

Example: `$frontend redesign the settings page with variance=4 motion=2 density=6. Keep the brand and settings behavior.`
