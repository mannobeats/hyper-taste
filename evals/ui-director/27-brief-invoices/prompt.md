---
description: "Brief to page: an invoicing web app's home screen, with no starting file."
expected_outcome: "Who still owes me, answered in one sentence and one drawing made from the invoices."
max_turns: 40
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
plugins: ["../../../skills/ui-director"]
---

Build the home screen of Settle, a web app where freelancers send invoices and see who still owes them money, as a single page.html in this folder. Use realistic sample data. Sending a reminder should work.
