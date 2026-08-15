---
name: check-confidential
description: Deep-scan the entire portfolio repo (not just staged changes) for leaked client-identifying terms — employer names, internal domains, NDA-sensitive identifiers. Use before a deploy, before opening a PR, or whenever the user wants a confidentiality sanity check.
---

# Confidentiality scan

The flagship project's client name ("Conectar TV") is cleared for public use — the user explicitly authorized it. What must never appear is the client's internal domain, private repo name, and infrastructure endpoints — see the root `CLAUDE.md` for the current authoritative list.

The git hook in `.claude/settings.json` only checks the staged diff at commit time. This skill checks everything already committed, working-tree, and untracked — useful before a deploy or PR, or after the anonymization rule changes.

## Steps

1. Read `CLAUDE.md` to get the current, authoritative list of terms to treat as confidential (client name, domain, any other identifiers it names).
2. Grep the whole working tree (tracked + untracked, excluding `node_modules`, `.next`, `.git`) for those terms, case-insensitive.
3. Also grep the full git history (`git log -p`) if the user is about to make the repo public for the first time — a leak in an old commit is still a leak.
4. Report every hit with file path and line. If nothing is found, say so plainly — don't pad the report.
5. Do not silently fix anything — show the user what you found and let them decide (a match might be a false positive, e.g. the generic Spanish word "conectar").
