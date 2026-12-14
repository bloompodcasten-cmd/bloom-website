"use client";

import Link from "next/link";
import { bloomingEra } from "@/app/blooming-era/programme";
import { useSalesOpen } from "@/app/blooming-era/use-sales-open";
import { SeatCheckout } from "@/components/seat-checkout";
import { WaitlistForm } from "@/components/waitlist-form";

const linkClass = "underline underline-offset-4 hover:text-clay";

/** Waitlist before sales open, checkout after – plus the legal links. */
export function SalesGate({ showRefundLink }: { showRefundLink: boolean }) {
  const open = useSalesOpen();
  return (
    <>
      {open ? <SeatCheckout /> : <WaitlistForm />}
      <p className="mt-3 text-sm text-earth/60">
        {open && <>Når du betaler, accepterer du vores </>}
        <Link href="/handelsbetingelser" className={linkClass}>
          {open ? "handelsbetingelser" : "Handelsbetingelser"}
        </Link>
        {" · "}
        <Link href="/privatlivspolitik" className={linkClass}>
          {open ? "privatlivspolitik" : "Privatlivspolitik"}
        </Link>
        {showRefundLink && (
          <>
            {" · "}
            <a href="#refusion" className={linkClass}>
              Afbud og refusion
            </a>
          </>
        )}
      </p>
    </>
  );
}

/** The sign-up button text, which changes when sales open. */
export function SignUpLabel() {
  return useSalesOpen()
    ? "Tilmeld dig nu"
    : `Salget åbner ${bloomingEra.salesOpensLabel}`;
}
