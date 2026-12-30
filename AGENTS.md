# FLORÉN Workspace Rules

## Mandatory Parallel Documentation & Record Updates

Whenever making changes to the **FLORÉN** project (features, bug fixes, UI/responsive tweaks, assets, dependencies, routes, or data schema):

1. **Always update `Floren/CHANGELOG.md`** in the same turn/task with a dated entry describing:
   - What changed (files and behavior)
   - Why it changed
   - Exact verification status (e.g., `npm run build` result, browser checks performed or skipped)
2. **Update `Floren/PROJECT_GUIDE.md`** whenever folder structure, scripts, dependencies, routes, `localStorage` keys, CSS utility classes, or collaboration boundaries change.
3. **Update `Floren/PRESENTATION_GUIDE.md`** whenever technologies, features, data schemas, demo accounts, demo flow, or responsive capabilities change.
4. Never skip documentation updates — keep code changes and project records synchronized in lockstep.

## Design Consistency Reminder

- Maintain FLORÉN's deep forest green (`#1B3B2B`), soft sage green, warm ivory (`#F7F5F0`), white cards, dark charcoal text, and subtle muted floral pink accent palette.
- Do not use emojis as UI icons; use `lucide-react`.
- Keep all screens responsive for both desktop and mobile phone viewports (with `npm run build` passing cleanly before finishing).
