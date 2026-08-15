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
          Daniel es desarrollador full-stack, trabaja con Vue 3, FastAPI y
          Python, con experiencia adicional en backend con Go (Fiber) y Java
          (Spring). Su trabajo se centra en software operativo — APIs REST,
          funcionalidades en tiempo real sobre WebSockets, y pipelines de
          datos automatizados que mueven información entre sistemas externos
          y bases de datos internas. Domina toda la profundidad de un stack
          backend: MySQL y Redis para datos y caché, Docker Compose para
          despliegue, y arquitecturas en capas que separan controllers,
          repositories y models. Fuera de su trabajo principal en producción,
          construye servicios backend más pequeños en Go y Java para explorar
          patrones específicos — autenticación JWT, service discovery, API
          gateways.
        </p>
      </Reveal>
    </section>
  );
}
