"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { requestDiscoveryCall } from "@/app/blooming-era/actions";
import {
  initialDiscoveryCallState,
  type DiscoveryCallField,
  type DiscoveryCallState,
} from "@/app/blooming-era/discovery-call";

type FieldProps = {
  name: DiscoveryCallField;
  label: string;
  hint?: string;
  state: DiscoveryCallState;
  type?: "text" | "email" | "tel" | "number";
  autoComplete?: string;
  multiline?: boolean;
  required?: boolean;
};

const inputBase =
  "mt-3 w-full border-0 border-b border-earth/25 bg-transparent px-0 py-3 text-lg text-earth placeholder:text-earth/35 transition-colors focus:border-clay focus:ring-0 focus:outline-none aria-[invalid=true]:border-clay";

function Field({
  name,
  label,
  hint,
  state,
  type = "text",
  autoComplete,
  multiline = false,
  required = true,
}: FieldProps) {
  const error = state.errors?.[name];
  const id = `dc-${name}`;
  const describedBy =
    [hint ? `${id}-hint` : null, error ? `${id}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  const shared = {
    id,
    name,
    required,
    defaultValue: state.values?.[name] ?? "",
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describedBy,
    className: inputBase,
  };

  return (
    <div>
      <label htmlFor={id} className="font-serif text-2xl text-earth sm:text-3xl">
        {label}
        {!required && (
          <span className="ml-2 font-sans text-xs tracking-[0.2em] text-earth/50 uppercase">
            Valgfrit
          </span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-sm text-earth/60">
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea {...shared} rows={3} className={`${inputBase} resize-y`} />
      ) : (
        <input
          {...shared}
          type={type}
          autoComplete={autoComplete}
          inputMode={type === "number" ? "numeric" : undefined}
          min={type === "number" ? 16 : undefined}
          max={type === "number" ? 120 : undefined}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-clay">
          {error}
        </p>
      )}
    </div>
  );
}

export function DiscoveryCallForm() {
  const [state, formAction, pending] = useActionState(
    requestDiscoveryCall,
    initialDiscoveryCallState,
  );
  const statusRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Once the form is sent, the only step left is paying.
  useEffect(() => {
    if (state.status === "success") {
      router.push("/blooming-era/betal");
    }
  }, [state.status, router]);

  // Move focus to the result so keyboard and screen reader users hear it.
  useEffect(() => {
    if (state.status !== "idle") {
      statusRef.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="bg-sand px-6 py-14 text-center outline-none sm:px-12"
      >
        <p className="font-serif text-5xl text-earth sm:text-6xl">
          Tak for <em>dine ord</em>
        </p>
        <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-earth/80">
          Vi har modtaget din tilmeldingsblanket og glæder os til at læse den.
          Du bliver nu sendt videre til betaling.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-12">
      {state.status === "error" && state.message && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="border-l-2 border-clay bg-clay/5 px-5 py-4 text-earth outline-none"
        >
          {state.message}
        </div>
      )}

      <fieldset className="grid gap-10 sm:grid-cols-2">
        <legend className="mb-8 text-xs tracking-[0.28em] text-clay uppercase">
          Om dig
        </legend>
        <Field name="name" label="Dit navn" autoComplete="name" state={state} />
        <Field
          name="age"
          label="Hvor gammel er du?"
          type="number"
          state={state}
        />
        <Field
          name="email"
          label="E-mail"
          type="email"
          autoComplete="email"
          state={state}
        />
        <Field
          name="phone"
          label="Telefon"
          type="tel"
          autoComplete="tel"
          state={state}
        />
        <div className="sm:col-span-2">
          <Field
            name="occupation"
            label="Hvad er din beskæftigelse?"
            autoComplete="organization-title"
            state={state}
          />
        </div>
      </fieldset>

      <fieldset className="space-y-10">
        <legend className="mb-8 text-xs tracking-[0.28em] text-clay uppercase">
          Dit hjerte
        </legend>
        <Field
          name="longing"
          label="Hvad længes du efter?"
          multiline
          state={state}
        />
        <Field
          name="obstacles"
          label="Hvad står i vejen?"
          multiline
          state={state}
        />
        <Field
          name="intention"
          label="Hvad er din intention?"
          hint="Hvad vil du gerne skabe eller mærke i din blooming era?"
          multiline
          state={state}
        />
        <Field
          name="otherNotes"
          label="Har du noget andet på hjertet?"
          multiline
          required={false}
          state={state}
        />
      </fieldset>

      {/* Honeypot for spam bots — hidden from people and assistive tech. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Lad dette felt være tomt
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="flex items-start gap-4 text-earth/80">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={state.errors?.consent ? true : undefined}
            aria-describedby={
              state.errors?.consent ? "dc-consent-error" : undefined
            }
            className="mt-1 size-5 shrink-0 accent-clay"
          />
          <span>
            Jeg giver samtykke til, at BLOOM gemmer mine svar og kontakter mig
            om Blooming Era. Dine svar deles ikke med andre, og du kan altid
            bede os slette dem.
          </span>
        </label>
        {state.errors?.consent && (
          <p id="dc-consent-error" className="mt-2 text-sm text-clay">
            {state.errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm tracking-[0.18em] text-linen uppercase transition-colors duration-300 hover:bg-accent-deep disabled:cursor-wait disabled:opacity-60"
      >
        {pending ? "Sender…" : "Send tilmeldingsblanket"}
        {!pending && <span aria-hidden="true">→</span>}
      </button>
    </form>
  );
}
