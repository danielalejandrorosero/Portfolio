"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";

const SECTIONS = [
  { id: "hero", label: "INICIO" },
  { id: "about", label: "ESTADO" },
  { id: "experiencia", label: "LOG" },
  { id: "skills", label: "SKILLS" },
  { id: "projects", label: "PIPELINE" },
  { id: "contact", label: "CONTACTO" },
] as const;

function useActiveSection() {
  const [activeId, setActiveId] = React.useState<string>(SECTIONS[0].id);

  React.useEffect(() => {
    const elements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return activeId;
}

// A lit signal-lamp, not a flat colored circle: the active dot glows and
// breathes gently (like a status lamp quietly holding state), the resting
// dot warms with a dim teal "sensing" glow on hover. All shadow work is
// real offset+blur, never a flat border-as-color-swap.
function StatusDot({ active }: { active: boolean }) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.span
      aria-hidden
      className={cn(
        "block size-2.5 shrink-0 rounded-full border transition-[border-color,background-color] duration-300",
        active
          ? "border-signal bg-signal"
          : "border-rule bg-transparent group-hover:border-trace/70"
      )}
      animate={
        active
          ? {
              boxShadow:
                reduceMotion
                  ? "0 0 6px 2px rgba(232,163,61,0.5)"
                  : [
                      "0 0 3px 0px rgba(232,163,61,0.25)",
                      "0 0 8px 2.5px rgba(232,163,61,0.55)",
                      "0 0 3px 0px rgba(232,163,61,0.25)",
                    ],
            }
          : { boxShadow: "0 0 0px 0px rgba(79,168,160,0)" }
      }
      whileHover={
        !active
          ? { boxShadow: "0 0 6px 1.5px rgba(79,168,160,0.4)" }
          : undefined
      }
      transition={
        active && !reduceMotion
          ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.25 }
      }
    />
  );
}

function NavLink({
  section,
  isActive,
  className,
  labelClassName,
}: {
  section: (typeof SECTIONS)[number];
  isActive: boolean;
  className?: string;
  labelClassName?: string;
}) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <motion.a
      href={`#${section.id}`}
      aria-current={isActive ? "true" : undefined}
      whileHover={reduceMotion ? undefined : { scale: 1.08 }}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={cn(
        "group flex items-center outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        className
      )}
    >
      <StatusDot active={isActive} />
      <span
        className={cn(
          "font-mono text-[10px] tracking-widest uppercase transition-colors duration-300",
          isActive ? "text-paper" : "text-paper/60 group-hover:text-paper/80",
          labelClassName
        )}
      >
        {section.label}
      </span>
    </motion.a>
  );
}

export function PipelineRail() {
  const activeId = useActiveSection();

  return (
    <>
      {/* Desktop / tablet rail */}
      <nav
        aria-label="Navegación de secciones"
        className="fixed inset-y-0 left-0 z-40 hidden w-16 flex-col items-center justify-center gap-9 border-r border-rule bg-panel/60 backdrop-blur-sm md:flex lg:w-20"
      >
        {SECTIONS.map((section) => (
          <NavLink
            key={section.id}
            section={section}
            isActive={section.id === activeId}
            className="flex-col gap-2 rounded-sm px-2 py-1"
          />
        ))}
      </nav>

      {/* Mobile top bar */}
      <div className="fixed inset-x-0 top-0 z-40 flex h-12 items-center justify-between border-b border-rule bg-ink/90 px-4 backdrop-blur-sm md:hidden">
        <span className="font-mono text-[10px] tracking-widest text-paper/60 uppercase">
          {SECTIONS.find((s) => s.id === activeId)?.label ?? "INICIO"}
        </span>
        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Abrir navegación de secciones"
              />
            }
          >
            <Menu />
          </SheetTrigger>
          <SheetContent side="top">
            <SheetHeader>
              <SheetTitle className="font-mono text-xs tracking-widest uppercase">
                Navegar
              </SheetTitle>
            </SheetHeader>
            <nav
              aria-label="Navegación de secciones"
              className="flex flex-col gap-1 px-4 pb-4"
            >
              {SECTIONS.map((section) => {
                const isActive = section.id === activeId;
                return (
                  <SheetClose
                    key={section.id}
                    nativeButton={false}
                    render={
                      <a
                        href={`#${section.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className="flex items-center gap-3 rounded-md px-2 py-3 outline-none transition-transform duration-150 focus-visible:ring-2 focus-visible:ring-signal active:scale-[0.97]"
                      />
                    }
                  >
                    <StatusDot active={isActive} />
                    <span
                      className={cn(
                        "font-mono text-xs tracking-widest uppercase",
                        isActive ? "text-paper" : "text-paper/60"
                      )}
                    >
                      {section.label}
                    </span>
                  </SheetClose>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
