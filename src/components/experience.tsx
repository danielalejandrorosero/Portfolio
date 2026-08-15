import { Reveal } from "@/components/reveal";

const ROLES = [
  {
    title: "Desarrollador de Software",
    org: "Conectar TV",
    dates: "Febrero 2026 – Presente",
    description:
      "Construye y mantiene de punta a punta el sistema de gestión operativa detallado abajo, en Proyectos.",
  },
  {
    title: "Desarrollador de Software",
    org: "Comunicación Celular S.A. (Claro)",
    dates: "Agosto 2025 – Febrero 2026",
    description:
      "Herramientas internas de apoyo a operaciones técnicas de campo: seguimiento de métricas e indicadores operativos, gestión de backlog y monitoreo de actividades del área.",
  },
] as const;

export function Experience() {
  return (
    <section
      id="experiencia"
      className="scroll-mt-16 border-t border-rule py-16 md:scroll-mt-8"
    >
      <Reveal>
        <h2 className="text-3xl font-bold tracking-tight text-paper sm:text-4xl">
          Experiencia
        </h2>

        <div className="mt-9 flex max-w-2xl flex-col divide-y divide-rule border-t border-rule">
          {ROLES.map((role) => (
            <div key={role.org} className="py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-base font-semibold text-paper sm:text-lg">
                  {role.title} — {role.org}
                </h3>
                <span className="font-mono text-xs tracking-wide text-paper/50 whitespace-nowrap">
                  {role.dates}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-paper/65">
                {role.description}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
