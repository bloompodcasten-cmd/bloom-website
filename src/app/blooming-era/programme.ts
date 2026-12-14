/** Price, seats and payment plans for Blooming Era. Amounts are in øre. */

export const bloomingEra = {
  /** Stable id used in Stripe metadata and the bookings table. */
  id: "blooming-era-2027",
  name: "Blooming Era 2027",
  description: "4 måneders forløb med 5 moduler på husbåden og integrerende retreat 18.–20. juni 2027",
  seats: 12,
  /**
   * Until this moment the sign-up buttons lead to the waitlist and checkout
   * is closed; from then on checkout opens by itself, no deploy needed.
   */
  salesOpensAt: "2026-12-15T12:00:00+01:00",
  salesOpensLabel: "15/12 kl. 12.00",
  currency: "dkk",
  /** Normal price, paid in instalments after the early-bird deadline. */
  priceOre: 2_199_500,
  /** One discount at a time: early bird OR paying up front. */
  discountOre: 200_000,
  /**
   * Instalment plan: the first rate is paid at checkout (it secures the seat),
   * the rest on these fixed dates while the programme runs. Dates are one
   * month apart, which the webhook's monthly schedule relies on.
   */
  laterInstalments: [
    { dueAt: "2027-03-01T00:00:00+01:00", label: "1. marts" },
    { dueAt: "2027-04-01T00:00:00+02:00", label: "1. april" },
    { dueAt: "2027-05-01T00:00:00+02:00", label: "1. maj" },
  ],
  /** Early-bird pricing applies to sign-ups up to and including this day. */
  earlyBirdEndsAt: "2027-01-04T23:59:59+01:00",
  earlyBirdLabel: "4. januar 2027",
  earlyBirdShortLabel: "4. januar",
} as const;

/**
 * Whether checkout is open. NEXT_PUBLIC_SALES_OPEN_NOW=1 (local .env only)
 * opens it early, for test payments with Stripe test keys.
 */
export function isSalesOpen(now: number): boolean {
  return (
    process.env.NEXT_PUBLIC_SALES_OPEN_NOW === "1" ||
    now >= Date.parse(bloomingEra.salesOpensAt)
  );
}

/** Price with a discount (19.995 kr.). */
export const discountedPriceOre = bloomingEra.priceOre - bloomingEra.discountOre;

export type PaymentPlan = "full" | "instalments";

/** One payment in the instalment plan. `dueAt` is null for "today". */
export type Instalment = { label: string; dueAt: string | null; amountOre: number };

export type Pricing = {
  /** True while the early-bird discount applies. */
  earlyBird: boolean;
  /** Price when paying everything at checkout. */
  fullOre: number;
  /** Total when paying in instalments. */
  instalmentTotalOre: number;
  /** Amounts in order: the first is paid at checkout, the rest on fixed dates. */
  instalmentsOre: number[];
  /** The same plan with labels and due dates, for display and scheduling. */
  schedule: Instalment[];
  /** False once every later due date has passed. */
  instalmentsAvailable: boolean;
};

export function isEarlyBird(now: number): boolean {
  return now <= Date.parse(bloomingEra.earlyBirdEndsAt);
}

/**
 * Splits a total into whole-krone instalments that are equal except the last,
 * which absorbs the rounding (19.995 kr. → 4.999 + 4.999 + 4.999 + 4.998).
 */
export function splitIntoInstalments(totalOre: number, count: number): number[] {
  const totalKr = Math.round(totalOre / 100);
  const baseKr = Math.ceil(totalKr / count);
  return Array.from({ length: count }, (_, index) =>
    (index === count - 1 ? totalKr - baseKr * (count - 1) : baseKr) * 100,
  );
}

/** How many of the fixed instalment dates have passed. */
export function countPassedDueDates(now: number): number {
  return bloomingEra.laterInstalments.filter(
    (instalment) => Date.parse(instalment.dueAt) <= now,
  ).length;
}

/**
 * Prices for a given early-bird state and number of passed due dates.
 * Rates whose date has already passed are added to today's payment.
 */
export function buildPricing(earlyBird: boolean, passedDueDates: number): Pricing {
  const instalmentTotalOre = earlyBird ? discountedPriceOre : bloomingEra.priceOre;
  const amounts = splitIntoInstalments(
    instalmentTotalOre,
    bloomingEra.laterInstalments.length + 1,
  );
  const todayOre = amounts
    .slice(0, passedDueDates + 1)
    .reduce((sum, amount) => sum + amount, 0);
  const later = bloomingEra.laterInstalments
    .slice(passedDueDates)
    .map((instalment, index) => ({
      label: instalment.label,
      dueAt: instalment.dueAt,
      amountOre: amounts[passedDueDates + 1 + index],
    }));
  const schedule: Instalment[] = [
    { label: "I dag", dueAt: null, amountOre: todayOre },
    ...later,
  ];

  return {
    earlyBird,
    fullOre: discountedPriceOre,
    instalmentTotalOre,
    instalmentsOre: schedule.map((instalment) => instalment.amountOre),
    schedule,
    instalmentsAvailable: later.length > 0,
  };
}

/** Prices at a given moment. Paying up front is always discounted. */
export function getPricing(now: number): Pricing {
  return buildPricing(isEarlyBird(now), countPassedDueDates(now));
}

const numberFormat = new Intl.NumberFormat("da-DK", {
  maximumFractionDigits: 2,
});

/** 2199500 → "21.995 kr." */
export function formatKr(ore: number): string {
  return `${numberFormat.format(ore / 100)} kr.`;
}

export type CheckoutState = { message?: string };
