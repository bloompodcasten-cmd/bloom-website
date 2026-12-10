import Link from "next/link";
import { SocialLinks } from "@/components/social-links";
import { homeHref, homepageLive } from "@/lib/site";

const navItems = homepageLive
  ? [
      { href: "/blooming-era", label: "Blooming Era" },
      { href: "/#retreats", label: "Retreats" },
      { href: "/#podcast", label: "Podcast" },
      { href: "/#om-os", label: "Om os" },
    ]
  : [
      { href: "/blooming-era", label: "Blooming Era" },
      { href: "/blooming-era#guider", label: "Om os" },
    ];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-6 text-linen sm:px-8 lg:px-12">
        <Link
          href={homeHref}
          className="font-serif text-[1.7rem] tracking-[0.14em] italic min-[400px]:text-3xl min-[400px]:tracking-[0.18em] sm:text-4xl"
          aria-label={homepageLive ? "BLOOM – til forsiden" : "BLOOM – til Blooming Era"}
        >
          BLOOM
        </Link>

        <div className="flex items-center gap-3 sm:gap-8">
          <nav aria-label="Hovedmenu">
            <ul className="flex items-center gap-5 text-[0.7rem] tracking-[0.22em] uppercase sm:gap-8 sm:text-xs">
              {navItems.map((item) => (
                <li
                  key={item.href}
                  // Keep the mobile header calm: only the programme link on small screens.
                  className={item.href === "/blooming-era" ? "" : "hidden md:block"}
                >
                  <Link
                    href={item.href}
                    className="opacity-85 transition-opacity duration-300 hover:opacity-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <SocialLinks />
        </div>
      </div>
    </header>
  );
}
