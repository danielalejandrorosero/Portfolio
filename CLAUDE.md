@AGENTS.md

# Portfolio — Daniel Alejandro Rosero Ortiz

Personal portfolio site. Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui + Framer Motion. Deployed on Vercel.

## Content rules

- All project/experience copy must come from real material the user provides (READMEs, descriptions, CVs) — never invent features, metrics, or employers that weren't described.
- The flagship project is an internal operations system for a telecom client, built under what is presumed to be an NDA. **Never use the client's real name or domain.** Refer to it generically, e.g. "sistema de gestión operativa para una empresa de telecomunicaciones." Describe the technical architecture and the user's role freely — that part is not confidential.
- Secondary projects (personal repos, backend-only) should be described honestly — don't claim a frontend/UI exists if the repo is backend/API-only. Strong, confident writing about what's real is fine; fabricating scope is not.

## Featured projects (current picks)

1. **Flagship** — anonymized telecom operations platform: Vue 3 + FastAPI + MySQL + Redis + ETL pipelines + internal AI service. Full-stack, production system.
2. Secondary — Go backend (JWT auth API).
3. Secondary — Java microservices project.

## Stack conventions

- App Router only, Server Components by default; `"use client"` only where interactivity is needed.
- Tailwind v4 for styling; shadcn/ui for component primitives — don't hand-roll a component shadcn already provides.
- Framer Motion for animation; keep it subtle, respect `prefers-reduced-motion`.
- Contact form goes through a Server Action / Route Handler using Resend — no separate backend service.
