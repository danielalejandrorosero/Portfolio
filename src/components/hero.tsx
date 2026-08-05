"use client";

import { motion, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

const NAME_DELAY = 0.05;
const TAGLINE_DELAY = 0.2;
const CTA_DELAY = 0.35;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const reduceMotion = usePrefersReducedMotion();

  const transition = (delay: number) =>
    reduceMotion ? { duration: 0, delay: 0 } : { duration: 0.5, delay };

  return (
    <section
      id="hero"
      className="flex min-h-[calc(100svh-3rem)] scroll-mt-12 flex-col justify-center py-20 md:min-h-svh md:scroll-mt-0"
    >
      <motion.h1
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        transition={transition(NAME_DELAY)}
        className="text-4xl leading-tight font-semibold tracking-tight text-paper sm:text-5xl md:text-6xl"
      >
        Daniel Alejandro Rosero Ortiz
      </motion.h1>

      <motion.p
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        transition={transition(TAGLINE_DELAY)}
        className="mt-5 max-w-xl text-base text-paper/65 sm:text-lg"
      >
        Desarrollador full-stack — Vue, FastAPI y Python en sistemas de
        producción; funcionalidades en tiempo real y pipelines de datos
        automatizados.
      </motion.p>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        transition={transition(CTA_DELAY)}
        className="mt-9 flex flex-wrap gap-3"
      >
        <Button
          size="lg"
          className="bg-signal text-ink hover:bg-signal/85"
          onClick={() => scrollToId("projects")}
        >
          Ver proyectos
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="border-rule bg-transparent text-paper hover:bg-panel"
          onClick={() => scrollToId("contact")}
        >
          Contacto
        </Button>
      </motion.div>
    </section>
  );
}
