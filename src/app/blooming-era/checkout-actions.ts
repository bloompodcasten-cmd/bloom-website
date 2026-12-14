"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { reserveSeat } from "./bookings";
import {
  bloomingEra,
  formatKr,
  type CheckoutState,
  getPricing,
  isSalesOpen,
  type PaymentPlan,
  type Pricing,
} from "./programme";

/** Stripe requires a checkout to stay open for at least 30 minutes. */
const CHECKOUT_MINUTES = 31;

const NOT_READY =
  "Betalingen er ikke åbnet endnu. Skriv til os på mail, så hjælper vi dig.";
const SOLD_OUT =
  "Alle pladser er desværre taget. Skriv til os, så sætter vi dig på venteliste.";
const ALL_HELD =
  "Alle pladser er reserveret lige nu, men ikke alle er betalt endnu. Prøv igen om en halv time – måske bliver der en plads ledig.";
const INSTALMENTS_CLOSED =
  "Det er ikke længere muligt at betale i rater. Vælg at betale på én gang.";
const SOMETHING_WRONG =
  "Noget gik galt, da vi skulle åbne betalingen. Prøv igen om lidt.";

async function siteOrigin(): Promise<string> {
  const requestHeaders = await headers();
  const origin = requestHeaders.get("origin");
  if (origin) return origin;
  const host = requestHeaders.get("host");
  return host?.startsWith("localhost") ? `http://${host}` : `https://${host}`;
}

function sessionParams(
  plan: PaymentPlan,
  pricing: Pricing,
  origin: string,
  expiresAt: Date,
): Stripe.Checkout.SessionCreateParams {
  const [today, ...later] = pricing.schedule;
  // The webhook reads the agreed amounts from here, so a later price change
  // never alters what an existing customer pays.
  const metadata = {
    programme: bloomingEra.id,
    plan,
    early_bird: String(pricing.earlyBird),
    total_ore: String(
      plan === "full" ? pricing.fullOre : pricing.instalmentTotalOre,
    ),
    instalments_ore: pricing.instalmentsOre.join(","),
    // When the later rates start; they then follow monthly (see programme.ts).
    first_due_at: later[0]
      ? String(Math.floor(Date.parse(later[0].dueAt as string) / 1000))
      : "",
  };

  const shared = {
    mode: "payment",
    locale: "da",
    customer_creation: "always",
    phone_number_collection: { enabled: true },
    expires_at: Math.floor(expiresAt.getTime() / 1000),
    success_url: `${origin}/blooming-era/tak`,
    cancel_url: `${origin}/blooming-era#tilmelding`,
    metadata,
  } satisfies Stripe.Checkout.SessionCreateParams;

  if (plan === "full") {
    return {
      ...shared,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: bloomingEra.currency,
            unit_amount: pricing.fullOre,
            product_data: {
              name: bloomingEra.name,
              description: `${bloomingEra.description}. Inkl. ${formatKr(bloomingEra.discountOre)} rabat.`,
            },
          },
        },
      ],
      payment_intent_data: { metadata },
    };
  }

  return {
    ...shared,
    // Later instalments are charged automatically, which needs a saved card.
    allowed_payment_method_types: ["card"],
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: bloomingEra.currency,
          unit_amount: today.amountOre,
          product_data: {
            name: `${bloomingEra.name} – rate 1 af ${pricing.instalmentsOre.length}`,
            description: bloomingEra.description,
          },
        },
      },
    ],
    payment_intent_data: { metadata, setup_future_usage: "off_session" },
    custom_text: {
      submit: {
        message: `Dit kort gemmes sikkert hos Stripe, og de næste rater trækkes automatisk: ${later
          .map((instalment) => `${instalment.label} ${formatKr(instalment.amountOre)}`)
          .join(", ")} – i alt ${formatKr(pricing.instalmentTotalOre)}`,
      },
    },
  };
}

export async function startCheckout(
  _previousState: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  // Buttons are hidden while sales are closed; refuse direct calls too.
  if (!isSalesOpen(Date.now())) {
    return { message: NOT_READY };
  }

  const plan = formData.get("plan");
  if (plan !== "full" && plan !== "instalments") {
    return { message: SOMETHING_WRONG };
  }

  const pricing = getPricing(Date.now());
  if (plan === "instalments" && !pricing.instalmentsAvailable) {
    return { message: INSTALMENTS_CLOSED };
  }

  const stripe = getStripe();
  const supabase = createAdminClient();
  if (!stripe || !supabase) {
    console.error("Checkout: Stripe or Supabase environment is missing.");
    return { message: NOT_READY };
  }

  let checkoutUrl: string;
  try {
    const expiresAt = new Date(Date.now() + CHECKOUT_MINUTES * 60_000);
    const seat = await reserveSeat(supabase, plan, expiresAt);
    if (seat.reason === "sold_out") return { message: SOLD_OUT };
    if (seat.reason === "held") return { message: ALL_HELD };

    let session: Stripe.Checkout.Session;
    try {
      session = await stripe.checkout.sessions.create(
        sessionParams(plan, pricing, await siteOrigin(), expiresAt),
      );
    } catch (error) {
      // Give the seat back if Stripe could not open the payment.
      await supabase.from("programme_bookings").delete().eq("id", seat.bookingId);
      throw error;
    }

    const { error } = await supabase
      .from("programme_bookings")
      .update({ stripe_checkout_session_id: session.id })
      .eq("id", seat.bookingId);
    if (error || !session.url) {
      // Never let someone pay for a seat we have not recorded.
      await stripe.checkout.sessions.expire(session.id);
      await supabase.from("programme_bookings").delete().eq("id", seat.bookingId);
      throw new Error(error?.message ?? "Checkout session has no URL.");
    }
    checkoutUrl = session.url;
  } catch (error) {
    console.error("Checkout: could not start.", error);
    return { message: SOMETHING_WRONG };
  }

  redirect(checkoutUrl);
}
