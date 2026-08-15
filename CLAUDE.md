@AGENTS.md

# Portfolio — Daniel Alejandro Rosero Ortiz

Personal portfolio site. Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui + Framer Motion. Deployed on Vercel.

## Content rules

- All project/experience copy must come from real material the user provides (READMEs, descriptions, CVs) — never invent features, metrics, or employers that weren't described.
- The flagship project is an internal operations system built for **Conectar TV**, where the user currently works. The user explicitly decided (twice, after being warned of the risk of not having verified this with the employer) that the employer's name **may be used publicly**, including on the live indexed website — this is a deliberate, informed choice, not an oversight. Do not revert to anonymizing "Conectar TV" without the user asking again.
- What stays confidential regardless: the client's internal domain (`conectarapp.lat`), the private repo name (`conectar-produccion-r3`), and internal infrastructure endpoints (e.g. `amx-res-co.fs.ocs.oraclecloud.com`, the OFSC/Oracle Field Service integration target). These are operational/infrastructure details beyond "the user works at Conectar TV" and were never explicitly cleared for disclosure.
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
