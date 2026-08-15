import { FlagshipProject, SecondaryProject } from "@/components/project-card";

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-16 border-t border-rule py-16 md:scroll-mt-8"
    >
      <h2 className="text-3xl font-bold tracking-tight text-paper sm:text-4xl">
        Proyectos
      </h2>

      <div className="mt-10 max-w-5xl">
        <FlagshipProject
          title="Plataforma de Gestión Operativa — Telecomunicaciones"
          summary="Los datos operativos de una empresa de telecomunicaciones vivían dispersos en SharePoint, Tableau, hojas de Excel y correos — sin un lugar único para ver cumplimiento, backlog o calidad en tiempo real. Este sistema centraliza esas dos líneas de negocio paralelas (instalaciones/migraciones y operación/mantenimiento en campo) en una sola plataforma, en producción y con desarrollo activo. Construido y mantenido de punta a punta: frontend en Vue 3, backend en FastAPI con arquitectura en capas (controllers, repositories, models, core), actualizaciones de backlog en tiempo real vía WebSockets, y los pipelines ETL que traen todos esos datos dispersos hacia un solo sistema."
          readout={[
            "20 pasos ETL",
            "40+ vistas",
            "100+ operaciones API",
            "50+ tablas MySQL",
          ]}
          facts={[
            {
              tag: "ETL",
              text: "Pipeline ETL de 20 pasos orquestado en bash, con locking por paso (flock), re-autenticación y reintento automáticos cuando expira la sesión, y notificaciones por Telegram al iniciar, tener éxito o fallar — más un daemon que procesa solicitudes de actualización encoladas desde la propia interfaz",
            },
            {
              tag: "INGESTA",
              text: "Procesos persistentes que escuchan un buzón de Gmail vía IMAP IDLE: detectan los reportes adjuntos en cuanto llegan y sincronizan el backlog por orden de trabajo, conservando las observaciones de los registros vigentes",
            },
            {
              tag: "AUTH",
              text: "Autenticación JWT con access/refresh tokens, rotación y revocación de refresh tokens, y un sistema de permisos fail-closed sincronizado entre frontend y backend (roles + matriz de permisos por vista)",
            },
            {
              tag: "REALTIME",
              text: "Actualizaciones de backlog en tiempo real vía WebSockets, distribuidas entre workers mediante Redis pub/sub",
            },
            {
              tag: "CACHE",
              text: "Caché de respuestas con Redis (TTL de 30 minutos) y rate limiting",
            },
            {
              tag: "SCRAPER",
              text: "Un scraper basado en Playwright que se conecta a una sesión de navegador persistente vía CDP, trayendo datos de campo cada 3 minutos mediante un timer de systemd, con alertas por Telegram si la sesión se cae",
            },
            {
              tag: "IA",
              text: "Microservicio interno de IA (FastAPI + proveedor LLM) que genera análisis mensuales de reportes de penalizaciones, consumido por el backend en red privada sin exponer puertos al host",
            },
            {
              tag: "DASHBOARDS",
              text: "Más de 40 vistas de dashboard — cumplimiento, productividad y facturación por técnico, calidad, tiempo de respuesta, backlog y supervisión — con visualizaciones en ECharts y D3, cada una protegida por una matriz de permisos por vista",
            },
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
            "ECHARTS",
            "D3",
          ]}
        />

        <div className="mt-14 max-w-2xl border-t border-rule">
          <SecondaryProject
            title="Jarvis — Asistente de Voz para Windows"
            summary="Un LLM con acceso de voz a tu computador es peligroso si puede ejecutar lo que decida sin que nadie lo frene. Jarvis separa esa decisión de la ejecución: el modelo (DeepSeek) elige qué acción tomar, pero una capa de seguridad independiente (PolicyEngine) decide si se ejecuta — clasificando cada una como segura, que exige confirmación por voz, o directamente prohibida. Sobre esa base: 18 herramientas activas (control de apps, clima, recordatorios, integración con League of Legends), wake word propio y memoria persistente en SQLite. En desarrollo activo — 58 commits."
            tags={["PYTHON", "SQLITE", "LLM", "TOOL-CALLING"]}
            repoUrl="https://github.com/danielalejandrorosero/Jarvis"
          />
        </div>
      </div>
    </section>
  );
}
