---
type: llm
focus: { source: file, path: page.html }
---

PASS if the first thing on the screen answers who owes money and how late it is, the invoices themselves are drawn as one main view that shows lateness at a glance, and a reminder can be sent from it with visible feedback.
FAIL if the screen is a greeting, a row of stat cards, a chart and a table with colored status pills; the main view would work unchanged for another product's data; nothing happens when a reminder is sent.
Also FAIL if the page looks like a default rather than a choice: Geist or Inter on a near-black, cream or pale cool gray ground with one bright accent, and nothing drawn that belongs to this product.
Also FAIL if text contrast is clearly too low to read, or if motion keeps moving under prefers-reduced-motion.
