"use client";

import * as React from "react";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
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

function StatusDot({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "block size-2.5 shrink-0 rounded-full border transition-colors duration-300",
        active ? "border-signal bg-signal" : "border-rule bg-transparent"
      )}
    />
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
        {SECTIONS.map((section) => {
          const isActive = section.id === activeId;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={isActive ? "true" : undefined}
              className="group flex flex-col items-center gap-2 rounded-sm px-2 py-1 outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <StatusDot active={isActive} />
              <span
                className={cn(
                  "font-mono text-[10px] tracking-widest uppercase transition-colors duration-300",
                  isActive
                    ? "text-paper"
                    : "text-paper/60 group-hover:text-paper/80"
                )}
              >
                {section.label}
              </span>
            </a>
          );
        })}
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
                        className="flex items-center gap-3 rounded-md px-2 py-3 outline-none focus-visible:ring-2 focus-visible:ring-signal"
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
