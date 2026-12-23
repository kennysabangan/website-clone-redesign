@AGENTS.md

## Before any UI or UX work

Read the skills in `.claude/skills/` first:

1. `enterprise-ui-anti-ai-slop`: banned patterns and the color, type and spacing system. This one wins when skills disagree.
2. `ui-ux-screen-map-audit`: how to map, capture and check every screen.
3. `impeccable`, `antislop-ui`, `shadcn`: upstream references. The `impeccable` launcher script is not included, so use its written guidance only. This project does not use shadcn/ui components, so apply only the general rules from that skill.

`/original` is a deliberate copy of a 2009 website. Do not modernise it.

## After any UI change

```bash
npm run lint && npm run build
```

Then, with `npm start` running, capture and check every screen, and update `docs/SCREEN_MAP.md`:

```bash
node scripts/screen-map.cjs
```

## Content rules

- Light mode only. Real photos and screenshots only.
- The public name is always Kenneth Sabangan. The company is ScaleSolving LLC. The only contact address is hello@scalesolving.com.
- No client names, secrets or links to private repositories.
