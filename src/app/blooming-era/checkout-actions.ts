"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { countTakenSeats } from "./bookings";
import {
  bloomingEra,
  formatKr,
  type CheckoutState,
  type PaymentPlan,
} from "./programme";

/** Stripe requires a checkout to stay open for at least 30 minutes. */
const CHECKOUT_MINUTES = 31;

const NOT_READY =
  "Betalingen er ikke åbnet endnu. Book en afklaringssamtale, eller skriv til os på mail.";
const SOLD_OUT =
  "Alle pladser er desværre taget. Skriv til os, så sætter vi dig på venteliste.";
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
  origin: string,
  expiresAt: Date,
): Stripe.Checkout.SessionCreateParams {
  const metadata = { programme: bloomingEra.id, plan };
  const [firstInstalment, ...laterInstalments] = bloomingEra.instalmentsOre;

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
            unit_amount: bloomingEra.priceOre,
            product_data: {
              name: bloomingEra.name,
              description: bloomingEra.description,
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
          unit_amount: firstInstalment,
          product_data: {
            name: `${bloomingEra.name} – rate 1 af ${bloomingEra.instalmentsOre.length}`,
            description: bloomingEra.description,
          },
        },
      },
    ],
    payment_intent_data: { metadata, setup_future_usage: "off_session" },
    custom_text: {
      submit: {
        message: `Dit kort gemmes sikkert hos Stripe, og de næste ${laterInstalments.length} rater på ${laterInstalments.map(formatKr).join(" og ")} trækkes automatisk med én måneds mellemrum.`,
      },
    },
  };
}

export async function startCheckout(
  _previousState: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const plan = formData.get("plan");
  if (plan !== "full" && plan !== "instalments") {
    return { message: SOMETHING_WRONG };
  }

  const stripe = getStripe();
  const supabase = createAdminClient();
  if (!stripe || !supabase) {
    console.error("Checkout: Stripe or Supabase environment is missing.");
    return { message: NOT_READY };
  }

  let checkoutUrl: string;
  try {
    const taken = await countTakenSeats(supabase, bloomingEra.id);
    if (taken >= bloomingEra.seats) {
      return { message: SOLD_OUT };
    }

    const expiresAt = new Date(Date.now() + CHECKOUT_MINUTES * 60_000);
    const session = await stripe.checkout.sessions.create(
      sessionParams(plan, await siteOrigin(), expiresAt),
    );

    const { error } = await supabase.from("programme_bookings").insert({
      programme: bloomingEra.id,
      plan,
      status: "pending",
      expires_at: expiresAt.toISOString(),
      stripe_checkout_session_id: session.id,
    });
    if (error || !session.url) {
      // Never let someone pay for a seat we have not recorded.
      await stripe.checkout.sessions.expire(session.id);
      throw new Error(error?.message ?? "Checkout session has no URL.");
    }
    checkoutUrl = session.url;
  } catch (error) {
    console.error("Checkout: could not start.", error);
    return { message: SOMETHING_WRONG };
  }

  redirect(checkoutUrl);
}
