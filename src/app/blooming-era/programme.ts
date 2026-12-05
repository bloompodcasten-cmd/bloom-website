/** Price, seats and payment plans for Blooming Era. Amounts are in øre. */

export const bloomingEra = {
  /** Stable id used in Stripe metadata and the bookings table. */
  id: "blooming-era-2027",
  name: "Blooming Era 2027",
  description: "5 søndage på husbåden og afsluttende retreat 18.–20. juni 2027",
  seats: 12,
  currency: "dkk",
  priceOre: 1_799_500,
  /** First instalment is paid at checkout, the rest monthly after that. */
  instalmentsOre: [600_000, 600_000, 599_500],
} as const;

export type PaymentPlan = "full" | "instalments";

const numberFormat = new Intl.NumberFormat("da-DK", {
  maximumFractionDigits: 2,
});

/** 1799500 → "17.995 kr." */
export function formatKr(ore: number): string {
  return `${numberFormat.format(ore / 100)} kr.`;
}

export type CheckoutState = { message?: string };
