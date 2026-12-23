---
description: "Brief to page: a phone app for a shared garden, with no starting file."
expected_outcome: "The garden itself as the screen: whose turn it is and which beds are dry."
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
plugins: ["../../../skills/ui-director"]
---

Build the home screen of Plotshare, a phone web app for the 24 households who share a community garden (plots, watering turns, harvest swaps), as a single page.html in this folder. It is used outdoors with one hand. Marking a watering turn as done should work.
