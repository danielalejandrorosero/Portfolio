import { ProjectCard } from "@/components/project-card";

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-rule py-16 md:scroll-mt-8"
    >
      <p className="font-mono text-xs tracking-widest text-trace uppercase">
        Pipeline
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
        Projects
      </h2>

      <div className="mt-8 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
        <ProjectCard
          featured
          title="Operations Management Platform — Telecommunications"
          summary="A full-stack internal system supporting two parallel business lines — installations/migrations and field operations/maintenance — for a telecommunications company, in production. Built and maintained end to end: a Vue 3 frontend, a FastAPI backend in a layered architecture, real-time backlog updates over WebSockets, and a set of automated ETL pipelines pulling operational data from SharePoint, Tableau, Excel, Gmail, and Google Sheets into the platform."
          bullets={[
            "20-step ETL pipeline orchestrated via bash, with per-step locking (flock), automatic re-authentication and retry on session expiry, and Telegram notifications on start/success/failure",
            "JWT authentication with access/refresh tokens, refresh token rotation and revocation, and a fail-closed permission system synced between frontend and backend (role + per-view permission matrix)",
            "Real-time backlog updates over WebSockets, fanned out across workers via Redis pub/sub",
            "Redis-backed response caching (30-minute TTL) and rate limiting",
            "A Playwright-based scraper connecting to a persistent browser session via CDP, pulling field data every 3 minutes on a systemd timer, with Telegram alerts if the session drops",
            "Dashboards for compliance tracking, technician productivity/billing, quality and response-time indicators, and AI-assisted analysis via an internal AI microservice",
          ]}
          tags={[
            "VUE 3",
            "TYPESCRIPT",
            "VITE",
            "FASTAPI",
            "PYTHON",
            "MYSQL",
            "REDIS",
            "DOCKER",
            "WEBSOCKETS",
            "JWT",
            "ETL",
            "PLAYWRIGHT",
          ]}
        />

        <ProjectCard
          title="Microservices Architecture Exercise (Java)"
          summary="A Java/Maven multi-module project exploring a microservices architecture: an API gateway, a Eureka service-discovery server, and separate inventory and product services. An architecture exercise, not a deployed system."
          tags={["JAVA", "MAVEN", "API GATEWAY", "EUREKA", "MICROSERVICES"]}
        />

        <ProjectCard
          title="JWT Auth API (Go / Fiber)"
          summary="A JWT-based authentication API built in Go with the Fiber framework, structured with a standard separation of config, database, handlers, middleware, models, and routing. An implementation exercise in Go authentication patterns, not a deployed service."
          tags={["GO", "FIBER", "JWT"]}
        />
      </div>
    </section>
  );
}
