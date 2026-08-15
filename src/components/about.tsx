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
          Desarrollo de Software (SENA) y autodidacta a morir — el resto del
          stack (Go, Java, arquitectura de seguridad, administración Linux)
          lo aprendió por su cuenta, construyendo y rompiendo cosas hasta que
          funcionan. Trabaja con Vue 3, FastAPI y Python, con experiencia
          adicional en backend con Go (Fiber) y Java (Spring). Piensa en
          arquitectura, no solo en código: separa
          responsabilidades en capas (controllers, repositories, models,
          core), diseña sistemas en tiempo real sobre WebSockets con Redis
          pub/sub, y en proyectos como Jarvis separa explícitamente la
          decisión de la ejecución con una capa de seguridad independiente.
          Administra infraestructura Linux a profundidad — instalación y
          configuración de servidores Debian/Ubuntu desde cero, despliegues
          con Docker y Nginx, y operación de bases de datos y caché en
          producción. Fuera de su trabajo principal, construye servicios
          backend más pequeños en Go y Java para explorar patrones
          específicos — autenticación JWT, service discovery, API gateways.
        </p>
      </Reveal>
    </section>
  );
}
