"use client";

import { useActionState, useEffect, useRef } from "react";
import {
  joinWaitlist,
  type WaitlistState,
} from "@/app/blooming-era/waitlist-actions";

const initialState: WaitlistState = {};

const inputBase =
  "mt-2 w-full border-0 border-b border-earth/25 bg-transparent px-0 py-3 text-lg text-earth placeholder:text-earth/35 transition-colors focus:border-clay focus:ring-0 focus:outline-none aria-[invalid=true]:border-clay";

/** Name + email sign-up shown instead of checkout while sales are closed. */
export function WaitlistForm() {
  const [state, formAction, pending] = useActionState(joinWaitlist, initialState);
  const messageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status) messageRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={messageRef}
        tabIndex={-1}
        role="status"
        className="border border-accent bg-linen/60 px-6 py-10 outline-none sm:px-10"
      >
        <p className="font-serif text-4xl text-earth">Du er på listen</p>
        <p className="mt-4 max-w-md leading-relaxed text-earth/75">
          Tak! Vi skriver til dig, så snart du kan sikre din plads i Blooming
          Era – før vi åbner for alle andre.
        </p>
      </div>
    );
  }

  const errors = state.errors ?? {};

  return (
    <form action={formAction} noValidate>
      <p className="text-xs tracking-[0.28em] text-accent uppercase">
        Skriv dig på ventelisten
      </p>
      <p className="mt-5 font-serif text-2xl text-earth sm:text-3xl">
        Salget åbner snart. Skriv dig på listen, så får du besked{" "}
        <em>før alle andre</em>.
      </p>

      {state.status === "error" && state.message && (
        <div
          ref={messageRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 border-l-2 border-clay bg-clay/5 px-5 py-4 text-earth outline-none"
        >
          {state.message}
        </div>
      )}

      <div className="mt-8 grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="wl-name" className="text-sm text-earth/70">
            Navn
          </label>
          <input
            id="wl-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={state.values?.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "wl-name-error" : undefined}
            className={inputBase}
          />
          {errors.name && (
            <p id="wl-name-error" className="mt-2 text-sm text-clay">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="wl-email" className="text-sm text-earth/70">
            E-mail
          </label>
          <input
            id="wl-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            defaultValue={state.values?.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "wl-email-error" : undefined}
            className={inputBase}
          />
          {errors.email && (
            <p id="wl-email-error" className="mt-2 text-sm text-clay">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>
          Lad dette felt være tomt
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-8">
        <label className="flex items-start gap-4 text-sm leading-relaxed text-earth/75">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "wl-consent-error" : undefined}
            className="mt-0.5 size-5 shrink-0 accent-clay"
          />
          <span>
            Ja tak, BLOOM må gemme mit navn og min e-mail og skrive til mig om
            Blooming Era. Du kan altid bede os slette dig fra listen. Læs mere i
            vores{" "}
            <a href="/privatlivspolitik" className="underline underline-offset-4 hover:text-clay">
              privatlivspolitik
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="wl-consent-error" className="mt-2 text-sm text-clay">
            {errors.consent}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 text-sm tracking-[0.18em] text-linen uppercase transition-colors duration-300 hover:bg-accent-deep disabled:cursor-wait disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Gemmer…" : "Skriv mig på listen"}
        {!pending && <span aria-hidden="true">→</span>}
      </button>
    </form>
  );
}
