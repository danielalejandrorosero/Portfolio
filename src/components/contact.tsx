import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-rule py-16 md:scroll-mt-8"
    >
      <Reveal>
        <h2 className="text-3xl font-bold tracking-tight text-paper sm:text-4xl">
          Contacto
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/65">
          Abierto a roles full-stack y backend — escríbeme por correo. Con
          base en Cali, Colombia.
        </p>
        <p className="mt-2 font-mono text-sm text-paper/70">
          <a
            href="mailto:danielalejandroroseroortiz80@gmail.com"
            className="inline-block rounded-sm underline decoration-rule underline-offset-4 outline-none transition-[color,transform] duration-150 hover:text-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.96]"
          >
            danielalejandroroseroortiz80@gmail.com
          </a>
        </p>
        <p className="mt-1 font-mono text-sm text-paper/70">
          <a
            href="tel:+573148671072"
            className="inline-block rounded-sm underline decoration-rule underline-offset-4 outline-none transition-[color,transform] duration-150 hover:text-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.96]"
          >
            +57 314 867 1072
          </a>
        </p>
        <p className="mt-1 font-mono text-sm text-paper/70">
          <a
            href="/Daniel_Rosero_CV.pdf"
            download
            className="inline-block rounded-sm underline decoration-rule underline-offset-4 outline-none transition-[color,transform] duration-150 hover:text-signal focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.96]"
          >
            Descargar CV (PDF)
          </a>
        </p>

        <ContactForm />
      </Reveal>
    </section>
  );
}
