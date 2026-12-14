import Link from "next/link";
import { companyLine } from "@/lib/company";
import { homeHref, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer
      id="hold-kontakten"
      className="scroll-mt-8 bg-accent px-5 py-20 text-linen sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-12 md:flex-row md:items-end md:justify-between">
        <div>
          <Link
            href={homeHref}
            className="font-serif text-6xl tracking-[0.18em] italic sm:text-7xl"
          >
            BLOOM
          </Link>
          <p className="mt-4 max-w-sm text-linen/90">
            Snart kan du tilmelde dig vores nyhedsbrev og se kommende retreats
            her. Indtil da — følg med i podcasten.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-xs tracking-[0.24em] uppercase md:items-end">
          <a
            href={`mailto:${site.contactEmail}`}
            className="text-linen/90 transition-colors hover:text-linen"
          >
            Skriv til os
          </a>
          <a
            href={`mailto:${site.contactEmail}`}
            className="-mt-1 text-sm tracking-normal break-all normal-case text-linen underline decoration-linen/40 underline-offset-4 transition-colors hover:decoration-linen"
          >
            {site.contactEmail}
          </a>
          <nav aria-label="Juridisk" className="mt-2 flex gap-5">
            <Link href="/handelsbetingelser" className="text-linen/90 transition-colors hover:text-linen">
              Handelsbetingelser
            </Link>
            <Link href="/privatlivspolitik" className="text-linen/90 transition-colors hover:text-linen">
              Privatliv
            </Link>
          </nav>
          <p className="text-[0.65rem] tracking-[0.2em] text-linen/75">{companyLine}</p>
        </div>
      </div>
    </footer>
  );
}
