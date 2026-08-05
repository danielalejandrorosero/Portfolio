"use client";

import * as React from "react";
import { motion, useInView, type Transition } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

type PipelineFact = {
  tag: string;
  text: string;
};

type FlagshipProjectProps = {
  title: string;
  summary: string;
  facts: PipelineFact[];
  tags: string[];
};

// Timing for the flagship's pipeline-steps reveal: the connecting line
// "draws" downward from each dot, and the next dot + fact land right as the
// line reaches them — echoing the same "pipeline executing" motif as the
// rest of the page (boot sequence, ETL step count, live status dots).
const STEP_STAGGER = 0.5;
const LINE_DRAW_DELAY = 0.15;
const LINE_DRAW_DURATION = 0.32;

export function FlagshipProject({
  title,
  summary,
  facts,
  tags,
}: FlagshipProjectProps) {
  const listRef = React.useRef<HTMLOListElement>(null);
  const listInView = useInView(listRef, { once: true, margin: "-80px" });
  const reduceMotion = usePrefersReducedMotion();
  const animateState = listInView ? "visible" : "hidden";

  return (
    <div>
      <p className="font-mono text-[10px] tracking-widest text-signal uppercase">
        Destacado
      </p>
      <h3 className="mt-3 text-2xl font-bold tracking-tight text-paper sm:text-3xl md:text-4xl">
        {title}
      </h3>
      <p className="mt-5 max-w-3xl text-base leading-relaxed text-paper/70 sm:text-lg">
        {summary}
      </p>

      <ol ref={listRef} className="mt-9 flex max-w-2xl flex-col">
        {facts.map((fact, index) => {
          const baseDelay = reduceMotion ? 0 : index * STEP_STAGGER;

          const dotTransition: Transition = reduceMotion
            ? { duration: 0, delay: 0 }
            : { duration: 0.25, ease: "easeOut", delay: baseDelay };

          const lineTransition: Transition = reduceMotion
            ? { duration: 0, delay: 0 }
            : {
                duration: LINE_DRAW_DURATION,
                ease: [0.65, 0, 0.35, 1],
                delay: baseDelay + LINE_DRAW_DELAY,
              };

          const factTransition: Transition = reduceMotion
            ? { duration: 0, delay: 0 }
            : { duration: 0.3, ease: "easeOut", delay: baseDelay };

          return (
            <li key={fact.tag} className="group relative flex gap-4">
              <div className="flex flex-col items-center">
                <motion.span
                  aria-hidden
                  initial="hidden"
                  animate={animateState}
                  variants={{
                    hidden: { opacity: 0, scale: 0.4 },
                    visible: { opacity: 1, scale: 1 },
                  }}
                  transition={dotTransition}
                  className="mt-1.5 size-2.5 shrink-0 rounded-full border border-signal bg-signal transition-shadow duration-300 group-hover:shadow-[0_0_9px_2px_rgba(232,163,61,0.45)]"
                />
                {index < facts.length - 1 && (
                  <motion.span
                    aria-hidden
                    initial="hidden"
                    animate={animateState}
                    variants={{
                      hidden: { scaleY: 0 },
                      visible: { scaleY: 1 },
                    }}
                    transition={lineTransition}
                    style={{ transformOrigin: "top" }}
                    className="w-px flex-1 bg-rule"
                  />
                )}
              </div>
              <motion.div
                initial="hidden"
                animate={animateState}
                variants={{
                  hidden: { opacity: 0, y: 8 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={factTransition}
                className="pb-7 last:pb-0"
              >
                <p className="font-mono text-[10px] tracking-widest text-trace uppercase transition-colors duration-300 group-hover:text-signal">
                  {fact.tag}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-paper/70 transition-colors duration-300 group-hover:text-paper/90">
                  {fact.text}
                </p>
              </motion.div>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="rounded-sm border-rule font-mono text-[10px] tracking-wider text-paper/70 uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-trace/60 hover:text-paper"
          >
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}

type SecondaryProjectProps = {
  title: string;
  summary: string;
  tags: string[];
  delay?: number;
};

export function SecondaryProject({
  title,
  summary,
  tags,
  delay,
}: SecondaryProjectProps) {
  return (
    <Reveal
      delay={delay}
      className="py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0"
    >
      <h3 className="text-base font-semibold text-paper sm:text-lg">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-paper/65">{summary}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge
            key={tag}
            variant="outline"
            className="rounded-sm border-rule font-mono text-[10px] tracking-wider text-paper/70 uppercase transition-all duration-200 hover:-translate-y-0.5 hover:border-trace/60 hover:text-paper"
          >
            {tag}
          </Badge>
        ))}
      </div>
    </Reveal>
  );
}
