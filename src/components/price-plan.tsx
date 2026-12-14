"use client";

import { bloomingEra, discountedPriceOre, formatKr } from "@/app/blooming-era/programme";
import { usePricing } from "@/app/blooming-era/use-pricing";

/**
 * The instalment plan as a short story: secure your seat today for the first
 * rate, then the rest on fixed dates while the programme runs.
 */
export function PricePlan() {
  const pricing = usePricing();
  const [today, ...later] = pricing.schedule;

  return (
    <div>
      <dl className="mb-8 space-y-1 font-serif text-[min(1.5rem,5.3vw)] whitespace-nowrap text-earth sm:text-2xl">
        <div className="flex gap-x-2">
          <dt>Normalpris:</dt>
          <dd>{formatKr(bloomingEra.priceOre)}</dd>
        </div>
        {pricing.earlyBird && (
          <div className="flex gap-x-2 font-bold">
            <dt>Early bird til {bloomingEra.earlyBirdShortLabel}:</dt>
            <dd>{formatKr(discountedPriceOre)}</dd>
          </div>
        )}
      </dl>
      <p className="font-serif text-2xl text-earth">
        Sikr din plads i dag for
      </p>
      <p className="mt-1 font-serif text-6xl leading-none text-earth sm:text-7xl">
        {formatKr(today.amountOre)}
      </p>

      {later.length > 0 && (
        <>
          <p className="mt-6 text-earth/80">
            Resten fordeles på {later.length} rater, mens forløbet kører:
          </p>
          <ol className="mt-5 grid grid-cols-5 gap-1 text-center sm:gap-2">
            {pricing.schedule.map((instalment, index) => (
              <li key={instalment.label} className="relative">
                {/* Thread between the dots */}
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-[0.3rem] right-1/2 -left-1/2 h-px bg-earth/20"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`relative mx-auto block size-3 rounded-full ${
                    index === 0 ? "bg-accent" : "bg-sand ring-1 ring-accent"
                  }`}
                />
                <span className="mt-3 block text-[0.6rem] whitespace-nowrap text-earth/70 uppercase sm:text-xs sm:tracking-[0.12em]">
                  {instalment.label}
                </span>
                <span className="mt-1 block font-serif text-[min(1.125rem,4.3vw)] whitespace-nowrap text-earth sm:text-xl">
                  {formatKr(instalment.amountOre)}
                </span>
              </li>
            ))}
            {/* The retreat closes the journey: shown without an amount, it is included above. */}
            <li className="relative">
              <span
                aria-hidden="true"
                className="absolute top-[0.3rem] right-1/2 -left-1/2 h-px bg-earth/20"
              />
              <span
                aria-hidden="true"
                className="relative mx-auto block size-3 rounded-full bg-accent"
              />
              <span className="mt-3 block text-[0.6rem] whitespace-nowrap text-earth/70 uppercase sm:text-xs sm:tracking-[0.12em]">
                Juni
              </span>
              <span className="mt-1 block font-serif text-[min(1.125rem,4.3vw)] whitespace-nowrap text-accent italic sm:text-xl">
                Retreat
              </span>
            </li>
          </ol>
        </>
      )}

      <p className="mt-6 text-sm text-earth/70">
        I alt {formatKr(pricing.instalmentTotalOre)} · inkl. alle moduler og
        integrerende retreat
      </p>

      <p className="mt-6 border-l-2 border-accent pl-4 text-earth/85">
        {pricing.earlyBird ? (
          <>
            Early bird til {bloomingEra.earlyBirdLabel}: du sparer{" "}
            {formatKr(bloomingEra.discountOre)}{" "}
            <strong className="font-bold text-earth">
              (normalpris {formatKr(bloomingEra.priceOre)})
            </strong>
          </>
        ) : (
          <>
            Betal på én gang og spar {formatKr(bloomingEra.discountOre)}: du
            betaler kun{" "}
            <strong className="font-medium text-earth">
              {formatKr(pricing.fullOre)}
            </strong>
          </>
        )}
      </p>
    </div>
  );
}
