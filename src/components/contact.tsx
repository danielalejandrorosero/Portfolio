import { ContactForm } from "@/components/contact-form";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-rule py-16 md:scroll-mt-8"
    >
      <p className="font-mono text-xs tracking-widest text-trace uppercase">
        Uplink
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-paper sm:text-3xl">
        Contacto
      </h2>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/65">
        Abierto a roles full-stack y backend — escríbeme por correo.
      </p>
      <p className="mt-2 font-mono text-sm text-paper/70">
        <a
          href="mailto:alexandernino0308@gmail.com"
          className="rounded-sm underline decoration-rule underline-offset-4 outline-none transition-colors hover:text-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          alexandernino0308@gmail.com
        </a>
      </p>

      <ContactForm />
    </section>
  );
}
