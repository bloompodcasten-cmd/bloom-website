/** Price, seats and payment plans for Blooming Era. Amounts are in øre. */

export const bloomingEra = {
  /** Stable id used in Stripe metadata and the bookings table. */
  id: "blooming-era-2027",
  name: "Blooming Era 2027",
  description: "4 måneders forløb med 5 moduler på husbåden og integrerende retreat 18.–20. juni 2027",
  seats: 12,
  currency: "dkk",
  /** Normal price, paid in instalments after the early-bird deadline. */
  priceOre: 1_999_500,
  /** One discount at a time: early bird OR paying up front. */
  discountOre: 200_000,
  instalmentCount: 3,
  /** Early-bird pricing applies to sign-ups up to and including this day. */
  earlyBirdEndsAt: "2027-01-10T23:59:59+01:00",
  earlyBirdLabel: "10. januar 2027",
} as const;

/** Price with a discount (17.995 kr.). */
export const discountedPriceOre = bloomingEra.priceOre - bloomingEra.discountOre;

export type PaymentPlan = "full" | "instalments";

export type Pricing = {
  /** True while the early-bird discount applies. */
  earlyBird: boolean;
  /** Price when paying everything at checkout. */
  fullOre: number;
  /** Total when paying in instalments. */
  instalmentTotalOre: number;
  /** First is paid at checkout, the rest monthly after that. */
  instalmentsOre: number[];
};

export function isEarlyBird(now: number): boolean {
  return now <= Date.parse(bloomingEra.earlyBirdEndsAt);
}

/** Splits a total into whole-krone instalments; any remainder goes first. */
export function splitIntoInstalments(totalOre: number, count: number): number[] {
  const totalKr = Math.round(totalOre / 100);
  const baseKr = Math.floor(totalKr / count);
  const remainderKr = totalKr - baseKr * count;
  return Array.from(
    { length: count },
    (_, index) => (baseKr + (index === 0 ? remainderKr : 0)) * 100,
  );
}

/** Prices at a given moment. Paying up front is always discounted. */
export function getPricing(now: number): Pricing {
  const earlyBird = isEarlyBird(now);
  const instalmentTotalOre = earlyBird
    ? discountedPriceOre
    : bloomingEra.priceOre;
  return {
    earlyBird,
    fullOre: discountedPriceOre,
    instalmentTotalOre,
    instalmentsOre: splitIntoInstalments(
      instalmentTotalOre,
      bloomingEra.instalmentCount,
    ),
  };
}

const numberFormat = new Intl.NumberFormat("da-DK", {
  maximumFractionDigits: 2,
});

/** 1999500 → "19.995 kr." */
export function formatKr(ore: number): string {
  return `${numberFormat.format(ore / 100)} kr.`;
}

export type CheckoutState = { message?: string };
