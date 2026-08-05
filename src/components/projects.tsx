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
        Proyectos
      </h2>

      <div className="mt-8 grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
        <ProjectCard
          featured
          title="Plataforma de Gestión Operativa — Telecomunicaciones"
          summary="Sistema interno full-stack que soporta dos líneas de negocio paralelas — instalaciones/migraciones y operación/mantenimiento en campo — para una empresa de telecomunicaciones, en producción. Construido y mantenido de punta a punta: frontend en Vue 3, backend en FastAPI con arquitectura en capas, actualizaciones de backlog en tiempo real vía WebSockets, y un conjunto de pipelines ETL automatizados que traen datos operativos desde SharePoint, Tableau, Excel, Gmail y Google Sheets hacia la plataforma."
          bullets={[
            "Pipeline ETL de 20 pasos orquestado en bash, con locking por paso (flock), re-autenticación y reintento automáticos cuando expira la sesión, y notificaciones por Telegram al iniciar, tener éxito o fallar",
            "Autenticación JWT con access/refresh tokens, rotación y revocación de refresh tokens, y un sistema de permisos fail-closed sincronizado entre frontend y backend (roles + matriz de permisos por vista)",
            "Actualizaciones de backlog en tiempo real vía WebSockets, distribuidas entre workers mediante Redis pub/sub",
            "Caché de respuestas con Redis (TTL de 30 minutos) y rate limiting",
            "Un scraper basado en Playwright que se conecta a una sesión de navegador persistente vía CDP, trayendo datos de campo cada 3 minutos mediante un timer de systemd, con alertas por Telegram si la sesión se cae",
            "Dashboards de seguimiento de cumplimiento, productividad/facturación de técnicos, indicadores de calidad y tiempo de respuesta, y análisis asistido por IA mediante un microservicio interno de IA",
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
          title="Ejercicio de Arquitectura de Microservicios (Java)"
          summary="Proyecto Java/Maven multi-módulo que explora una arquitectura de microservicios: un API gateway, un servidor de service discovery con Eureka, y servicios separados de inventario y productos. Un ejercicio de arquitectura, no un sistema desplegado."
          tags={["JAVA", "MAVEN", "API GATEWAY", "EUREKA", "MICROSERVICES"]}
        />

        <ProjectCard
          title="API de Autenticación JWT (Go / Fiber)"
          summary="API de autenticación basada en JWT construida en Go con el framework Fiber, estructurada con la separación estándar de config, database, handlers, middleware, models y routing. Un ejercicio de implementación de patrones de autenticación en Go, no un servicio desplegado."
          tags={["GO", "FIBER", "JWT"]}
        />
      </div>
    </section>
  );
}
