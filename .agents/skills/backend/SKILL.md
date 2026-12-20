---
name: backend
description: Design, build, debug, or review backend services, APIs, data models, migrations, background jobs, and integrations. Use when changing server behavior, data contracts, or the systems that run them.
---

# Backend

Inspect the project's service entry points, stack, migrations, tests, and API consumers. Trace the relevant flow from request or job through permissions, business logic, persistence, and external calls. Keep the existing structure and conventions. For an explanation or review, gather evidence and report findings. For implementation, change the smallest slice that satisfies the contract.

## Design and verify

For a substantial change, agree on the contract, compatibility needs, and acceptance checks before implementation. A focused fix can start from the existing contract and a reproducible failure. Use specialist references for the specific decision at hand.

1. **Define the contract.** Identify inputs, outputs, authorization, error behavior, and existing callers. For changes to a published API or stored data, account for old clients and existing records. For a bug, trace the failing path and fix the underlying behavior through its normal entry point.
2. **Protect state.** Validate at trust boundaries and enforce authorization server-side. Place transactions around changes that must succeed together. For retried jobs, webhooks, or payments, determine how duplicate delivery and partial failure affect the outcome before implementing. Plan migration and application order when old and new versions may run together.
3. **Implement one end-to-end slice.** Wire it through the normal caller and existing service layers. Reuse the project's validation, error handling, and data access. For changes crossing the UI and API, agree on a shared example of success and failure so both sides can verify the same behavior.
4. **Exercise the boundary.** Use the project's tests and commands. Check the real entry point and the most relevant failure case. Verify schema changes on disposable data and test integrations using the environment authorized for the task. Report which checks used mocks, which reached a running service, and what remains unverified.

## Game services

Skip backend work for an offline or local-only game. For online play, define the server-owned state, room lifecycle, input validation, reconnect behavior, and persistence boundaries before selecting a provider. Use the [browser-game playbook](../game-dev/references/browser-games.md) when the client is web-based. For Gemini-powered backend integrations, see [AI services](references/ai-services.md).

## Specialist routing

Use only the installed references that match the work. Resolve plugin skills by name from the current catalog so this entry point survives plugin updates. If a reference or tool is unavailable, use the project conventions and the workflow above.

| Need | Skill to consult |
| --- | --- |
| HTTP contracts and service boundaries | `ecc:api-design`, `ecc:backend-patterns` |
| Database changes | `ecc:database-migrations` and the matching datastore skill, such as `ecc:postgres-patterns` |
| Framework-specific implementation | Match the detected stack, for example `ecc:fastapi-patterns`, `ecc:django-patterns`, `ecc:nestjs-patterns`, `ecc:springboot-patterns`, or `ecc:dotnet-patterns` |
| Auth, input validation, secrets, or sensitive data | `ecc:security-review` for defensive review |
| Deployment or operational changes | `ecc:deployment-patterns` and the running environment's own deployment workflow |
| Questions that span browser UI and server code | Use `$frontend` for the visual and interaction layer and this skill for the server contract |

Example: `$backend add pagination to the existing jobs endpoint. Keep old clients working and verify the API behavior.`
