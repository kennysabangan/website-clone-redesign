---
name: enterprise-ui-anti-ai-slop
description: Visual rules for every page in this repo, covering banned patterns, color tokens, type and interactive states. Use when writing, restyling or reviewing any UI.
---

# Enterprise UI (Anti-AI-Slop)

- **Zero Tolerance Bans:**
  - Never use warm cream/beige paper (`#fbfaf7`, `#e9e6df`) + Newsreader serif + ochre/terracotta/emerald ("Claude default").
  - Never use neon borders, glowing halos, decorative gradient blobs, gradient text, or dark sections.
  - Never ship generic `sidebar + 4 identical stat cards + chart + table`, nested cards inside cards, or walls of identical icon+heading+text bento grids.
  - No decorative `~/` or eyebrow mini-labels above every heading, no colored left-border card stripes, no `01 / 02 / 03` numbering, no `A · B · C` metadata strings, no `→` / `↗` / `↓` arrows on every button, no emoji icons (`🔒`), no `"Simulated"` dev badges or fake confidence walls.
  - No invented stat deltas without named comparison periods, no "John Doe" placeholder copy, no fake toast-only buttons.
- **Enterprise System:** Crisp `#FFFFFF` canvas, quiet `#F7F8F9` secondary surface, `1px #E5E7EB` hairlines, primary ink `#111827`, secondary `#4B5563` (passes 4.5:1 AA), muted `#6B7280`, one restrained accent color, Inter sans-serif with `tabular-nums`, real accessible interactive states.
