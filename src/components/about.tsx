import { Reveal } from "@/components/reveal";

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-rule py-16 md:scroll-mt-8"
    >
      <Reveal>
        <h2 className="text-3xl font-bold tracking-tight text-paper sm:text-4xl">
          Sobre mí
        </h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/65">
          Daniel es desarrollador full-stack, tecnólogo en Análisis y
          Desarrollo de Software (SENA) y autodidacta en el resto del stack
          — arquitectura de seguridad, administración Linux, Go y Java —
          todo aprendido construyendo y rompiendo cosas hasta que funcionan.
          Trabaja a diario con Vue 3, FastAPI y Python, y mantiene servicios
          backend más pequeños en Go (Fiber) y Java (Spring Boot) para
          explorar patrones específicos — autenticación JWT, service
          discovery, API gateways. Piensa en arquitectura, no solo en
          código, y se hace cargo de la infraestructura completa detrás de
          lo que construye.
        </p>
      </Reveal>
    </section>
  );
}
