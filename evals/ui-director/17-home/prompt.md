---
description: "Pair 17-home: A phone home screen answers the day's question. A greeting with an emoji, a gradient card that says conditions are perfect, four stat tiles with icon circles and green pills, a floating button over the content and five identical tab icons."
expected_outcome: "The answer as a headline, then the day's wind drawn hour by hour with the window you can sail lit up. One labeled action, the boats free in that window, and a tab bar with outline icons at rest and a filled one for where you are."
max_turns: 30
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill]
plugins: ["../../../skills/ui-director"]
---

page.html is the home screen of our sailing club's phone app. It feels generic. Members open it to see if and when they can sail: today it's good from 11 to 3, with the wind peaking at 14 knots around 1. Make it great, editing the file in place.
