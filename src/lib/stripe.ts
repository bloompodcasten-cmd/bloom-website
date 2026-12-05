import "server-only";
import Stripe from "stripe";

/**
 * Server-only Stripe client. Returns null until STRIPE_SECRET_KEY is set,
 * so pages keep working before payments are configured.
 */
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  return key ? new Stripe(key) : null;
}
