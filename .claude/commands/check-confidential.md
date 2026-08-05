---
description: Deep-scan the repo for leaked client-identifying terms (name, domain, NDA-sensitive identifiers)
---

Run the `check-confidential` skill (`.claude/skills/check-confidential/SKILL.md`) now: scan the full working tree and, if the user is about to make the repo public, git history too, for any client-identifying terms. Report findings plainly, with file and line.

$ARGUMENTS
