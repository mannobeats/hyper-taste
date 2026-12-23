---
description: "Pair 04-dissolve: Dissolve the cards. A box around a header box, four field boxes and a box of boxes: three radii and borders stacked on borders."
expected_outcome: "One column edge, sections split by thin lines, and color only on the value that's unusual."
max_turns: 30
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill]
plugins: ["../../../skills/ui-director"]
---

page.html shows supplier details in a side panel. It feels boxy, and you can't tell at a glance that this supplier is only on a trial. Clean it up, editing the file in place.
