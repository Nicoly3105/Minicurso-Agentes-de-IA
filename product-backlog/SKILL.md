---
name: product-backlog
description: Transform a PRD into a prioritized, testable Product Backlog of small implementation-ready items, suitable for individual TLC Spec Lean specifications. Use when asked to derive or refine a backlog from product requirements.
---

# Product Backlog

Transform the supplied PRD into an ordered backlog that preserves its scope and is usable to specify and implement one item at a time with TLC Spec Lean. Respond in the user's language and honor their requested format, destination, scope, and existing conventions. Generating a backlog does not authorize implementation or changes to an external tracker.

## Workflow

1. Read the PRD and any relevant project context. Identify objectives, users, requirements, constraints, acceptance criteria, phases, exclusions and open decisions. Distinguish current scope from future work and planning-only material. Do not treat exclusions as work in the current phase. When existing implementation or status is relevant, inspect available evidence and distinguish verified work from assumptions.
2. Map every in-scope requirement to one or more items; preserve important cross-cutting constraints such as accessibility, security and error handling in the acceptance criteria of the relevant items. Add technical enablers only where needed for a concrete outcome. Note unmapped or ambiguous requirements and assumptions rather than inventing product decisions. Ask only when ambiguity prevents a meaningful backlog; otherwise mark the affected item as needing clarification.
3. Decompose large capabilities into cohesive, independently verifiable increments. Prefer a small end-to-end behavior where practical; allow bounded technical prerequisites when they deliver an observable result. Each item should be small enough for one focused implementation and one TLC Spec Lean specification, with a clear boundary and no hidden work. Split items with unrelated outcomes or excessive conditions; do not fragment inseparable behaviors or prescribe arbitrary time estimates.
4. Order by product value, risk, urgency and prerequisite relationships. Use an explicit, concise priority scheme and explain it. A high-value item may be sequenced after a lower-value prerequisite; distinguish priority from execution order. Assign stable IDs; identify only real, direct dependencies by ID or name external dependencies explicitly. Avoid circular dependencies and never silently refer to missing items.
5. Review coverage against the PRD, phase boundaries, acceptance testability and dependency order. Clearly mark unresolved decisions, blockers, deferred scope, and any item whose readiness depends on an assumption. If the user requests an existing backlog update, preserve established IDs and statuses where possible and explain material changes.

## Item format

For every item include:

- **ID and title:** a stable identifier and a concrete outcome.
- **Objective:** who benefits or what capability the item enables, with its scope boundary when useful.
- **Acceptance criteria:** observable, independently verifiable outcomes, including relevant error, authorization and edge cases. Use Given/When/Then where it improves clarity; do not substitute implementation tasks for behavior.
- **Priority:** use the selected scale and briefly justify ordering when not self-evident.
- **Dependencies:** list direct item IDs or external prerequisites; state `None` when there are none. Separate an unresolved decision from a completed prerequisite.

Also indicate phase and readiness or status when known. Group by theme if useful, but keep each item individually actionable. Include a short scope/assumption summary and a coverage note mapping PRD requirements to item IDs, highlighting deferred or unresolved requirements. Do not present inferred statuses, priorities, or acceptance thresholds as facts from the PRD.

## Handoff to TLC Spec Lean

Treat each backlog item as input to an individual specification, not as a completed specification. Include enough context, acceptance criteria, boundaries, assumptions and dependencies for a later handoff. If TLC Spec Lean is available and the user requests its use, read and follow its actual instructions; do not invent its schema or invoke it automatically. If unavailable, say so and preserve the handoff information without claiming verified compatibility.

For an illustrative excerpt based on a commercial application PRD, read [the example](references/example.md) when a concrete decomposition helps. The example is not a template for product scope or technology choices.
