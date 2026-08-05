"use client";

import { useActionState, useEffect, useRef } from "react";
import { submitContactForm, type ContactFormState } from "@/app/actions";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const initialState: ContactFormState = { success: false, message: "" };

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="mt-8 flex max-w-md flex-col gap-5"
    >
      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor="name"
          className="font-mono text-xs tracking-widest text-paper/70 uppercase"
        >
          Nombre
        </Label>
        <Input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="border-rule bg-ink text-paper"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor="email"
          className="font-mono text-xs tracking-widest text-paper/70 uppercase"
        >
          Correo electrónico
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="border-rule bg-ink text-paper"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label
          htmlFor="message"
          className="font-mono text-xs tracking-widest text-paper/70 uppercase"
        >
          Mensaje
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          className="border-rule bg-ink text-paper"
        />
      </div>

      <Button
        type="submit"
        disabled={isPending}
        className="w-fit bg-signal text-ink hover:bg-signal/85"
      >
        {isPending ? "Enviando…" : "Enviar mensaje"}
      </Button>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          "min-h-4 font-mono text-xs",
          state.success ? "text-trace" : "text-destructive"
        )}
      >
        {state.message}
      </p>
    </form>
  );
}
