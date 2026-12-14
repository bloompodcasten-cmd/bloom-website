import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { bloomingEra } from "./programme";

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

export type SeatReservation =
  | { bookingId: string; reason: null }
  | { bookingId: null; reason: "sold_out" | "held" };

/**
 * Reserves a seat as a pending booking, atomically in the database, so the
 * programme can never be oversold even when many people click at once.
 * Falls back to count-then-insert if the reserve_seat function (migration
 * 0005) has not been installed yet.
 */
export async function reserveSeat(
  supabase: SupabaseClient,
  plan: "full" | "instalments",
  expiresAt: Date,
): Promise<SeatReservation> {
  const { data, error } = await supabase.rpc("reserve_seat", {
    p_programme: bloomingEra.id,
    p_seats: bloomingEra.seats,
    p_plan: plan,
    p_expires_at: expiresAt.toISOString(),
  });

  if (!error) {
    const row = (data as { booking_id: string | null; reason: string | null }[])[0];
    if (row?.booking_id) return { bookingId: row.booking_id, reason: null };
    return { bookingId: null, reason: row?.reason === "held" ? "held" : "sold_out" };
  }

  if (error.code !== "PGRST202") {
    throw new Error(`Could not reserve seat: ${error.message}`);
  }

  console.warn("Checkout: reserve_seat is missing; run migration 0005.");
  const taken = await countTakenSeats(supabase, bloomingEra.id);
  if (taken >= bloomingEra.seats) return { bookingId: null, reason: "sold_out" };
  const { data: row, error: insertError } = await supabase
    .from("programme_bookings")
    .insert({
      programme: bloomingEra.id,
      plan,
      status: "pending",
      expires_at: expiresAt.toISOString(),
    })
    .select("id")
    .single();
  if (insertError) throw new Error(`Could not reserve seat: ${insertError.message}`);
  return { bookingId: row.id as string, reason: null };
}
