"use client";

import { useActionState, useEffect, useRef } from "react";
import { startCheckout } from "@/app/blooming-era/checkout-actions";
import {
  bloomingEra,
  formatKr,
  type CheckoutState,
} from "@/app/blooming-era/programme";

const initialState: CheckoutState = {};

const [firstInstalment, ...laterInstalments] = bloomingEra.instalmentsOre;

const options = [
  {
    plan: "full",
    title: "Betal hele beløbet",
    amount: formatKr(bloomingEra.priceOre),
    detail: "Én samlet betaling.",
  },
  {
    plan: "instalments",
    title: `Betal i ${bloomingEra.instalmentsOre.length} rater`,
    amount: `${formatKr(firstInstalment)} nu`,
    detail: `Derefter ${laterInstalments.map(formatKr).join(" og ")} med én måneds mellemrum. Kun kort.`,
  },
] as const;

/** Two buttons that send the visitor to Stripe Checkout. */
export function SeatCheckout() {
  const [state, formAction, pending] = useActionState(
    startCheckout,
    initialState,
  );
  const messageRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (state.message) messageRef.current?.focus();
  }, [state]);

  return (
    <form action={formAction}>
      <fieldset disabled={pending} className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-5 text-xs tracking-[0.28em] text-clay uppercase">
          Sikr din plads
        </legend>
        {options.map((option) => (
          <button
            key={option.plan}
            type="submit"
            name="plan"
            value={option.plan}
            className="group flex flex-col items-start border border-earth/20 bg-linen/60 px-6 py-6 text-left transition-colors duration-300 hover:border-clay hover:bg-linen disabled:cursor-wait disabled:opacity-60"
          >
            <span className="text-xs tracking-[0.2em] text-earth/60 uppercase">
              {option.title}
            </span>
            <span className="mt-3 font-serif text-3xl text-earth">
              {option.amount}
            </span>
            <span className="mt-2 text-sm leading-relaxed text-earth/65">
              {option.detail}
            </span>
            <span className="mt-5 inline-flex items-center gap-2 text-sm tracking-[0.18em] text-clay uppercase">
              {pending ? "Åbner betaling…" : "Gå til betaling"}
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </button>
        ))}
      </fieldset>

      {state.message && (
        <p
          ref={messageRef}
          tabIndex={-1}
          role="alert"
          className="mt-5 border-l-2 border-clay bg-clay/5 px-5 py-4 text-earth outline-none"
        >
          {state.message}
        </p>
      )}

      <p className="mt-5 text-sm text-earth/60">
        Du betaler sikkert hos Stripe. Pladsen er din, når betalingen er
        gennemført.
      </p>
    </form>
  );
}
