export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-rule py-16 md:scroll-mt-8"
    >
      <p className="font-mono text-xs tracking-widest text-trace uppercase">
        Status
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
        About
      </h2>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper/65">
        Daniel is a full-stack developer working across Vue 3, FastAPI, and
        Python, with additional backend experience in Go and Java. His work
        centers on operational software — REST APIs, real-time features built
        on WebSockets, and automated data pipelines that move information
        between external systems and internal databases. He works the full
        depth of a backend stack: MySQL and Redis for data and caching,
        Docker Compose for deployment, and layered architectures separating
        controllers, repositories, and models. Outside primary production
        work, he builds smaller backend services in Go and Java to work
        through specific patterns — JWT authentication, service discovery,
        API gateways.
      </p>
    </section>
  );
}
