---
description: Pre-deploy checklist for pushing this portfolio to Vercel
---

Run through this checklist before deploying to Vercel. Do each check yourself (don't just ask the user); report pass/fail for each, and stop to flag anything that fails rather than pushing through it.

1. `npm run build` succeeds with no errors.
2. `npm run lint` (or `next lint`) has no errors.
3. Run the `check-confidential` skill (`.claude/skills/check-confidential/SKILL.md`) — must come back clean.
4. No secrets committed: `git grep` for anything that looks like an API key in tracked files; confirm `.env*` is gitignored and not staged.
5. Required env vars for this deploy (e.g. `RESEND_API_KEY`) are documented somewhere (even just noted to the user) so they get set in the Vercel project settings — Claude Code cannot set them itself.
6. Confirm with the user before actually running any `vercel` deploy command or pushing to the branch Vercel deploys from — deploys are visible/production-affecting and need explicit go-ahead.

$ARGUMENTS
