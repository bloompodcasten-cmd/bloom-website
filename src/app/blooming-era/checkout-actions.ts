"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";
import { countTakenSeats } from "./bookings";
import {
  bloomingEra,
  formatKr,
  type CheckoutState,
  getPricing,
  type PaymentPlan,
  type Pricing,
} from "./programme";
import { SIGNUP_COOKIE } from "./signup-cookie";

/** Stripe requires a checkout to stay open for at least 30 minutes. */
const CHECKOUT_MINUTES = 31;

const NOT_READY =
  "Betalingen er ikke åbnet endnu. Skriv til os på mail, så hjælper vi dig.";
const SOLD_OUT =
  "Alle pladser er desværre taget. Skriv til os, så sætter vi dig på venteliste.";
const FORM_FIRST =
  "Udfyld tilmeldingsblanketten først – så kan du betale bagefter.";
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
  signup: { id: string; email: string },
): Stripe.Checkout.SessionCreateParams {
  const [firstInstalment, ...laterInstalments] = pricing.instalmentsOre;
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
    signup_request_id: signup.id,
  };

  const shared = {
    mode: "payment",
    locale: "da",
    customer_creation: "always",
    customer_email: signup.email,
    phone_number_collection: { enabled: true },
    expires_at: Math.floor(expiresAt.getTime() / 1000),
    success_url: `${origin}/blooming-era/tak`,
    cancel_url: `${origin}/blooming-era/betal`,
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
          unit_amount: firstInstalment,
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
        message: `Dit kort gemmes sikkert hos Stripe, og de næste ${laterInstalments.length} rater à ${formatKr(laterInstalments[0])} trækkes automatisk med én måneds mellemrum. I alt ${formatKr(pricing.instalmentTotalOre)}.`,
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

  // Only people who have sent the sign-up form may pay.
  const signupId = (await cookies()).get(SIGNUP_COOKIE)?.value;
  if (!signupId) {
    return { message: FORM_FIRST };
  }
  const { data: signup } = await supabase
    .from("discovery_call_requests")
    .select("id, email")
    .eq("id", signupId)
    .maybeSingle();
  if (!signup) {
    return { message: FORM_FIRST };
  }

  let checkoutUrl: string;
  try {
    const taken = await countTakenSeats(supabase, bloomingEra.id);
    if (taken >= bloomingEra.seats) {
      return { message: SOLD_OUT };
    }

    const expiresAt = new Date(Date.now() + CHECKOUT_MINUTES * 60_000);
    const session = await stripe.checkout.sessions.create(
      sessionParams(
        plan,
        getPricing(Date.now()),
        await siteOrigin(),
        expiresAt,
        signup,
      ),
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
