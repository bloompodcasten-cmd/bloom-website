"use client";

import { useActionState, useEffect, useRef } from "react";
import { startCheckout } from "@/app/blooming-era/checkout-actions";
import {
  bloomingEra,
  formatKr,
  type CheckoutState,
  type Pricing,
} from "@/app/blooming-era/programme";
import { usePricing } from "@/app/blooming-era/use-pricing";

const initialState: CheckoutState = {};

function describeOptions(pricing: Pricing) {
  const [today, ...later] = pricing.schedule;
  const dates = later.map((instalment) => instalment.label);
  const dateList =
    dates.length > 1
      ? `${dates.slice(0, -1).join(", ")} og ${dates.at(-1)}`
      : dates[0];

  const instalments = {
    plan: "instalments",
    title: `Betal i ${pricing.schedule.length} rater`,
    amount: `${formatKr(today.amountOre)} i dag`,
    detail: `Resten trækkes automatisk ${dateList}. I alt ${formatKr(pricing.instalmentTotalOre)} Kun kort.`,
    featured: true,
  } as const;

  const full = {
    plan: "full",
    title: "Betal på én gang",
    amount: formatKr(pricing.fullOre),
    detail: `Spar ${formatKr(bloomingEra.discountOre)} (normalpris ${formatKr(bloomingEra.priceOre)})`,
    featured: false,
  } as const;

  return pricing.instalmentsAvailable ? [instalments, full] : [full];
}

/** Two buttons that send the visitor to Stripe Checkout. */
export function SeatCheckout() {
  const [state, formAction, pending] = useActionState(
    startCheckout,
    initialState,
  );
  const messageRef = useRef<HTMLParagraphElement>(null);
  const pricing = usePricing();
  const options = describeOptions(pricing);

  useEffect(() => {
    if (state.message) messageRef.current?.focus();
  }, [state]);

  return (
    <form action={formAction}>
      <fieldset disabled={pending} className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-5 text-xs tracking-[0.28em] text-accent uppercase">
          Sikr din plads
        </legend>
        {pricing.earlyBird && (
          <p className="mb-1 font-serif text-2xl text-earth sm:col-span-2 sm:text-3xl">
            Tilmeld dig senest {bloomingEra.earlyBirdLabel} og{" "}
            <em>spar {formatKr(bloomingEra.discountOre)}</em> – også når du
            betaler i rater.
          </p>
        )}
        {options.map((option) => (
          <button
            key={option.plan}
            type="submit"
            name="plan"
            value={option.plan}
            className={`group flex flex-col items-start border bg-linen/60 px-6 py-6 text-left transition-colors duration-300 hover:border-clay hover:bg-linen disabled:cursor-wait disabled:opacity-60 ${
              option.featured ? "border-accent ring-1 ring-accent" : "border-earth/20"
            }`}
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
