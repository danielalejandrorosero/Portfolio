---
name: add-project
description: Turn a raw project source (a README, repo description, or pasted text) into a portfolio project entry — a written section plus the UI to display it. Use when the user pastes project material and wants it added to the portfolio.
---

# Add a project to the portfolio

Input: raw material about one project — a README, a pasted description, a link the user has already fetched, or notes from memory. Output: a project entry that's both honest and well-presented.

## Steps

1. **Read the root `CLAUDE.md`** for the current content rules and confidentiality constraints before writing anything — they may have changed since this skill was written.
2. **Extract real signal** from the source: what the project actually does, the stack, the user's actual role/contributions, and any real scale/impact claims (only ones stated in the source — don't estimate or round up).
3. **Classify scope honestly**: does this project have a real frontend/UI, or is it backend/API-only? Say so — never imply a UI exists when it doesn't.
4. **Check for confidentiality flags**: employer/client name, internal domains, business-specific identifiers. If the source looks like real production work for a named company (not the user's own personal project), default to anonymizing the employer/client name and domain unless the user has explicitly said it's fine to publish them for this specific project.
5. **Write the copy** (or delegate to the `content-seo` subagent): lead with scope and impact, then the interesting technical decisions. Confident, concrete, no filler adjectives.
6. **Build/update the UI** (or delegate to the `frontend` subagent): a project card/section using existing shadcn/ui primitives, consistent with the rest of the site.
7. **Flag anything uncertain** back to the user instead of guessing — a missing metric, an ambiguous scope, or a confidentiality judgment call.
