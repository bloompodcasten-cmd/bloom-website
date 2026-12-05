import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

/** Statuses that hold a seat (pending only until its checkout expires). */
const TAKEN_STATUSES = "paid,instalments_active,completed,payment_failed";

/** Number of seats that are paid for or held by an open checkout. */
export async function countTakenSeats(
  supabase: SupabaseClient,
  programme: string,
): Promise<number> {
  const now = new Date().toISOString();
  const { count, error } = await supabase
    .from("programme_bookings")
    .select("id", { count: "exact", head: true })
    .eq("programme", programme)
    .or(
      `status.in.(${TAKEN_STATUSES}),and(status.eq.pending,expires_at.gt.${now})`,
    );

  if (error) {
    throw new Error(`Could not count seats: ${error.message}`);
  }
  return count ?? 0;
}
