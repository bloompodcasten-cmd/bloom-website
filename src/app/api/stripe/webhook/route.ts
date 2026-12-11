import type { SupabaseClient } from "@supabase/supabase-js";
import type Stripe from "stripe";
import { bloomingEra } from "@/app/blooming-era/programme";
import { getStripe } from "@/lib/stripe";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Stripe webhook. Subscribe the endpoint to:
 * checkout.session.completed, checkout.session.async_payment_succeeded,
 * checkout.session.async_payment_failed, checkout.session.expired,
 * invoice.paid, invoice.payment_failed
 */
export async function POST(request: Request) {
  const stripe = getStripe();
  const supabase = createAdminClient();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !supabase || !secret) {
    return new Response("Payments are not configured.", { status: 503 });
  }

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      await request.text(),
      request.headers.get("stripe-signature") ?? "",
      secret,
    );
  } catch {
    return new Response("Invalid signature.", { status: 400 });
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
      case "checkout.session.async_payment_succeeded":
        if (event.data.object.payment_status === "paid") {
          await fulfilCheckout(stripe, supabase, event.data.object);
        }
        break;
      case "checkout.session.async_payment_failed":
      case "checkout.session.expired":
        await supabase
          .from("programme_bookings")
          .update({ status: "expired", updated_at: new Date().toISOString() })
          .eq("stripe_checkout_session_id", event.data.object.id)
          .eq("status", "pending");
        break;
      case "invoice.paid":
        await recordInstalment(supabase, event.data.object, "paid");
        break;
      case "invoice.payment_failed":
        await recordInstalment(supabase, event.data.object, "failed");
        break;
    }
  } catch (error) {
    console.error(`Stripe webhook: ${event.type} failed.`, error);
    // A non-2xx response makes Stripe retry the event later.
    return new Response("Webhook handler failed.", { status: 500 });
  }

  return new Response("ok");
}

async function fulfilCheckout(
  stripe: Stripe,
  supabase: SupabaseClient,
  session: Stripe.Checkout.Session,
) {
  if (session.metadata?.programme !== bloomingEra.id) return;

  const { data: booking, error } = await supabase
    .from("programme_bookings")
    .select("id, plan, status")
    .eq("stripe_checkout_session_id", session.id)
    .single();
  if (error || !booking) {
    throw new Error(`No booking for checkout ${session.id}.`);
  }
  // Stripe can deliver the same event more than once.
  if (booking.status !== "pending" && booking.status !== "expired") return;

  const customerId =
    typeof session.customer === "string" ? session.customer : session.customer?.id;
  const customer = {
    stripe_customer_id: customerId ?? null,
    customer_name: session.customer_details?.name ?? null,
    customer_email: session.customer_details?.email ?? null,
    amount_paid_ore: session.amount_total ?? 0,
    updated_at: new Date().toISOString(),
  };

  if (booking.plan === "full") {
    await updateBooking(supabase, booking.id, { ...customer, status: "paid" });
    return;
  }

  const scheduleId = await scheduleLaterInstalments(
    stripe,
    session,
    booking.id,
    customerId,
  );
  await updateBooking(supabase, booking.id, {
    ...customer,
    status: "instalments_active",
    stripe_subscription_schedule_id: scheduleId,
  });
}

/** Charges the remaining instalments on their fixed dates, using the card saved at checkout. */
async function scheduleLaterInstalments(
  stripe: Stripe,
  session: Stripe.Checkout.Session,
  bookingId: string,
  customerId: string | undefined,
): Promise<string> {
  const paymentIntentId =
    typeof session.payment_intent === "string"
      ? session.payment_intent
      : session.payment_intent?.id;
  if (!customerId || !paymentIntentId) {
    throw new Error(`Checkout ${session.id} has no customer or payment.`);
  }

  const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
  const paymentMethod =
    typeof paymentIntent.payment_method === "string"
      ? paymentIntent.payment_method
      : paymentIntent.payment_method?.id;
  if (!paymentMethod) {
    throw new Error(`Payment ${paymentIntentId} has no payment method.`);
  }

  const instalments = (session.metadata?.instalments_ore ?? "")
    .split(",")
    .map(Number);
  const totalOre = Number(session.metadata?.total_ore);
  if (instalments.length < 2 || instalments.some((n) => !(n > 0)) || !(totalOre > 0)) {
    throw new Error(`Checkout ${session.id} has no instalment plan.`);
  }

  const productId = await ensureProduct(stripe);
  const metadata = {
    programme: bloomingEra.id,
    booking_id: bookingId,
    total_ore: String(totalOre),
  };
  // Later rates start on the first fixed due date and then follow monthly.
  // Never schedule in the past, e.g. if this webhook is retried late.
  const firstDueAt = Number(session.metadata?.first_due_at);
  if (!(firstDueAt > 0)) {
    throw new Error(`Checkout ${session.id} has no first due date.`);
  }
  const startDate = Math.max(firstDueAt, Math.floor(Date.now() / 1000) + 60);

  const schedule = await stripe.subscriptionSchedules.create(
    {
      customer: customerId,
      start_date: startDate,
      end_behavior: "cancel",
      metadata,
      default_settings: {
        collection_method: "charge_automatically",
        default_payment_method: paymentMethod,
      },
      phases: instalments.slice(1).map((amount) => ({
        items: [
          {
            quantity: 1,
            price_data: {
              currency: bloomingEra.currency,
              product: productId,
              unit_amount: amount,
              recurring: { interval: "month" },
            },
          },
        ],
        duration: { interval: "month", interval_count: 1 },
        metadata,
      })),
    },
    { idempotencyKey: `instalments-${session.id}` },
  );
  return schedule.id;
}

/** Recurring prices in a schedule must belong to a Product. */
async function ensureProduct(stripe: Stripe): Promise<string> {
  try {
    return (await stripe.products.retrieve(bloomingEra.id)).id;
  } catch {
    const product = await stripe.products.create({
      id: bloomingEra.id,
      name: `${bloomingEra.name} – rate`,
      description: bloomingEra.description,
    });
    return product.id;
  }
}

async function recordInstalment(
  supabase: SupabaseClient,
  invoice: Stripe.Invoice,
  outcome: "paid" | "failed",
) {
  const scheduleMetadata = invoice.parent?.subscription_details?.metadata;
  const bookingId = scheduleMetadata?.booking_id;
  const totalOre = Number(scheduleMetadata?.total_ore);
  if (!bookingId) return;

  if (outcome === "failed") {
    await updateBooking(supabase, bookingId, {
      status: "payment_failed",
      updated_at: new Date().toISOString(),
    });
    return;
  }

  const { data: booking, error } = await supabase
    .from("programme_bookings")
    .select("amount_paid_ore, stripe_paid_invoice_ids")
    .eq("id", bookingId)
    .single();
  if (error || !booking) {
    throw new Error(`No booking ${bookingId} for invoice ${invoice.id}.`);
  }

  // Stripe can deliver the same event more than once.
  if (booking.stripe_paid_invoice_ids.includes(invoice.id)) return;

  const amountPaid = booking.amount_paid_ore + invoice.amount_paid;
  await updateBooking(supabase, bookingId, {
    amount_paid_ore: amountPaid,
    stripe_paid_invoice_ids: [...booking.stripe_paid_invoice_ids, invoice.id],
    status: totalOre > 0 && amountPaid >= totalOre ? "completed" : "instalments_active",
    updated_at: new Date().toISOString(),
  });
}

async function updateBooking(
  supabase: SupabaseClient,
  id: string,
  values: Record<string, unknown>,
) {
  const { error } = await supabase
    .from("programme_bookings")
    .update(values)
    .eq("id", id);
  if (error) {
    throw new Error(`Could not update booking ${id}: ${error.message}`);
  }
}
