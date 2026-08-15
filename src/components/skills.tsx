import { TechBadge } from "@/components/tech-badge";
import { Reveal } from "@/components/reveal";

const CATEGORIES = [
  {
    label: "Frontend",
    items: ["VUE 3", "TYPESCRIPT", "VITE"],
  },
  {
    label: "Backend",
    items: ["PYTHON", "FASTAPI", "GO", "JAVA", "JWT"],
  },
  {
    label: "Datos y caché",
    items: ["MYSQL", "REDIS", "SQLITE"],
  },
  {
    label: "Infraestructura y despliegue",
    items: ["DOCKER", "LINUX", "NGINX", "BASH"],
  },
  {
    label: "Automatización",
    items: ["PLAYWRIGHT", "ETL", "NODE.JS"],
  },
] as const;

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-16 border-t border-rule py-16 md:scroll-mt-8"
    >
      <Reveal>
        <h2 className="text-3xl font-bold tracking-tight text-paper sm:text-4xl">
          Habilidades
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/65">
          Full-stack más allá del código: mantiene una sesión de navegador
          persistente con debugging remoto (CDP) que sobrevive reinicios sola
          — encadenando VNC, autostart y un temporizador de systemd — orquesta
          stacks completos con Docker Compose condicionando el arranque a
          healthchecks entre servicios, y configura Redis y bases de datos
          para producción.
        </p>

        <div className="mt-9 flex max-w-3xl flex-col gap-6">
          {CATEGORIES.map((category) => (
            <div
              key={category.label}
              className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <p className="w-44 shrink-0 font-mono text-xs tracking-widest text-trace uppercase">
                {category.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <TechBadge key={item} tag={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
