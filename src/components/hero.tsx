"use client";

import * as React from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  type Variants,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { GithubMark } from "@/components/tech-badge";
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

function useFinePointer() {
  return React.useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia("(pointer: fine)");
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia("(pointer: fine)").matches,
    () => false
  );
}

export function Hero() {
  const reduceMotion = usePrefersReducedMotion();
  const finePointer = useFinePointer();
  const sectionRef = React.useRef<HTMLElement>(null);

  // Cursor-following signal glow — smoothed with springs so it trails the
  // pointer like a lamp being carried, instead of sticking to it.
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);
  const x = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.6 });
  const y = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.6 });
  const glow = useMotionTemplate`radial-gradient(560px circle at ${x}px ${y}px, color-mix(in srgb, var(--color-signal) 9%, transparent), transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(e.clientX - rect.left);
    rawY.set(e.clientY - rect.top);
  };

  const transition = (delay: number) =>
    reduceMotion ? { duration: 0, delay: 0 } : { duration: 0.5, delay };

  return (
    <section
      ref={sectionRef}
      id="hero"
      onPointerMove={finePointer && !reduceMotion ? handlePointerMove : undefined}
      className="relative flex min-h-[calc(100svh-3rem)] scroll-mt-12 flex-col justify-center py-20 md:min-h-svh md:scroll-mt-0"
    >
      {/* Blueprint grid texture, dissolving toward the edges */}
      <div aria-hidden className="blueprint-grid absolute -inset-x-6 inset-y-0 -z-10 md:-inset-x-10" />

      {/* Cursor-following glow */}
      {finePointer && !reduceMotion && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -inset-x-6 inset-y-0 -z-10 md:-inset-x-10"
          style={{ backgroundImage: glow }}
        />
      )}

      <motion.h1
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        transition={transition(NAME_DELAY)}
        className="max-w-3xl text-5xl leading-[1.05] font-bold tracking-tight text-paper sm:text-6xl lg:text-7xl"
      >
        Daniel Alejandro Rosero Ortiz
      </motion.h1>

      <motion.p
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        transition={transition(TAGLINE_DELAY)}
        className="mt-6 max-w-xl text-base text-paper/65 sm:text-lg"
      >
        Desarrollador full-stack — Vue, FastAPI y Python en sistemas de
        producción; funcionalidades en tiempo real y pipelines de datos
        automatizados.
      </motion.p>

      <motion.p
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        transition={transition(TAGLINE_DELAY + 0.05)}
        className="mt-4 font-mono text-xs tracking-widest text-paper/50 uppercase"
      >
        Cali, Colombia · UTC−5
      </motion.p>

      {/* Telemetry rule: a hairline carrying a slow signal sweep */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeUpVariants}
        transition={transition(TAGLINE_DELAY + 0.1)}
        aria-hidden
        className="relative mt-9 h-px w-full max-w-xl overflow-hidden bg-rule"
      >
        {!reduceMotion && (
          <motion.span
            className="absolute inset-y-0 w-1/5 bg-gradient-to-r from-transparent via-trace to-transparent"
            animate={{ x: ["-120%", "620%"] }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
              repeatDelay: 1.2,
            }}
          />
        )}
      </motion.div>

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
        <Button
          size="lg"
          variant="outline"
          className="border-rule bg-transparent text-paper hover:bg-panel"
          render={
            <a
              href="https://github.com/danielalejandrorosero"
              target="_blank"
              rel="noreferrer noopener"
            />
          }
        >
          <GithubMark className="size-4" />
          GitHub
        </Button>
      </motion.div>
    </section>
  );
}
