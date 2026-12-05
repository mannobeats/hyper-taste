---
name: deslop
description: Remove AI-generated code slop and clean up code style
---

# Remove AI code slop

Check the diff against the branch base (usually `main`) and remove the AI-generated slop
introduced in the branch.

## Focus areas

- Comments that are unnecessary or inconsistent with local style
- Defensive checks or try/catch blocks that are abnormal for trusted code paths
- Casts to `any` used only to bypass type issues
- Deeply nested code that early returns would simplify
- Other patterns inconsistent with the file and surrounding codebase

## Guardrails

- Keep behavior unchanged unless fixing a clear bug; fix a real bug separately with `debug`.
- Prefer minimal, focused edits over broad rewrites, and leave code the branch didn't touch alone.
- Match the file, not your taste, then run the project's checks.
- Keep the final summary concise (1-3 sentences).
