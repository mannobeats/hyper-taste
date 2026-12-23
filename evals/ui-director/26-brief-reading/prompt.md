---
description: "Brief to page: a reading app for young children and a parent, with no starting file."
expected_outcome: "Two readers on one screen, and the word itself is the interaction."
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
plugins: ["../../../skills/ui-director"]
---

Build the main reading screen of Tandem, a tablet web app where a child aged 5 to 7 and a parent read a short story together, as a single page.html in this folder. The child sounds out words, the parent helps without taking over. Make the reading interaction work.
