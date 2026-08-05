"use client";

import * as React from "react";
import { motion, useAnimationControls, type Variants } from "framer-motion";
import { Button } from "@/components/ui/button";

const BOOT_LINES = [
  "auth: token de refresco rotado",
  "pipeline: paso 14/20 ok",
  "ws: canal de backlog abierto",
  "cache: invalidado (ttl 30m)",
];

const LINE_STAGGER = 0.18;
const LINE_BASE_DELAY = 0.2;
const LOG_DURATION = BOOT_LINES.length * LINE_STAGGER + LINE_BASE_DELAY;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

// Variants stay identical between server and client render — only the
// *timing* passed to `controls.start()` in the effect below depends on the
// reduced-motion preference, which is browser-only. Keeping the JSX output
// static avoids any hydration mismatch.
const logContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { delayChildren: LINE_BASE_DELAY, staggerChildren: LINE_STAGGER },
  },
};

const logLineVariants: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 },
};

export function Hero() {
  const logControls = useAnimationControls();
  const nameControls = useAnimationControls();
  const taglineControls = useAnimationControls();
  const ctaControls = useAnimationControls();

  React.useEffect(() => {
    // Read the preference once, imperatively, inside the effect — this runs
    // client-only, after mount, so there's nothing for React to reconcile
    // against server output.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      logControls.start("visible", { delayChildren: 0, staggerChildren: 0 });
      nameControls.start("visible", { duration: 0, delay: 0 });
      taglineControls.start("visible", { duration: 0, delay: 0 });
      ctaControls.start("visible", { duration: 0, delay: 0 });
      return;
    }

    const nameDelay = LOG_DURATION + 0.15;
    const taglineDelay = nameDelay + 0.15;
    const ctaDelay = taglineDelay + 0.15;

    logControls.start("visible");
    nameControls.start("visible", { duration: 0.5, delay: nameDelay });
    taglineControls.start("visible", { duration: 0.5, delay: taglineDelay });
    ctaControls.start("visible", { duration: 0.5, delay: ctaDelay });
  }, [logControls, nameControls, taglineControls, ctaControls]);

  return (
    <section
      id="hero"
      className="flex min-h-[calc(100svh-3rem)] scroll-mt-12 flex-col justify-center py-20 md:min-h-svh md:scroll-mt-0"
    >
      <motion.div
        initial="hidden"
        animate={logControls}
        variants={logContainerVariants}
        className="mb-8 flex flex-col gap-1"
        aria-hidden="true"
      >
        {BOOT_LINES.map((line) => (
          <motion.p
            key={line}
            variants={logLineVariants}
            className="font-mono text-xs text-paper/50 sm:text-sm"
          >
            <span className="text-trace">{">"}</span> {line}
          </motion.p>
        ))}
      </motion.div>

      <motion.h1
        initial="hidden"
        animate={nameControls}
        variants={fadeUpVariants}
        className="text-4xl leading-tight font-semibold tracking-tight text-paper sm:text-5xl md:text-6xl"
      >
        Daniel Alejandro Rosero Ortiz
      </motion.h1>

      <motion.p
        initial="hidden"
        animate={taglineControls}
        variants={fadeUpVariants}
        className="mt-5 max-w-xl text-base text-paper/65 sm:text-lg"
      >
        Desarrollador full-stack — Vue, FastAPI y Python en sistemas de
        producción; funcionalidades en tiempo real y pipelines de datos
        automatizados.
      </motion.p>

      <motion.div
        initial="hidden"
        animate={ctaControls}
        variants={fadeUpVariants}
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
