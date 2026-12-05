import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

type OfferingProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  cta: { href: string; label: string };
  image: { src: StaticImageData; alt: string };
  /** Place the image on the right on larger screens. */
  reversed?: boolean;
};

export function Offering({
  id,
  eyebrow,
  title,
  description,
  cta,
  image,
  reversed = false,
}: OfferingProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="reveal mx-auto grid max-w-7xl scroll-mt-8 items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-12 md:gap-12 md:py-28 lg:px-12"
    >
      <div
        className={`relative aspect-[4/5] overflow-hidden md:col-span-6 ${
          reversed ? "md:order-2 md:col-start-7" : ""
        }`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          placeholder="blur"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-[2s] ease-[var(--ease-bloom)] hover:scale-[1.03]"
        />
      </div>

      <div
        className={`md:col-span-5 ${
          reversed ? "md:order-1 md:col-start-1" : "md:col-start-8"
        }`}
      >
        <p className="text-xs tracking-[0.28em] text-clay uppercase">
          {eyebrow}
        </p>
        <h2
          id={`${id}-title`}
          className="mt-5 font-serif text-5xl leading-[0.95] text-earth sm:text-6xl lg:text-7xl"
        >
          {title}
        </h2>
        <p className="mt-6 max-w-md text-lg leading-relaxed text-earth/80">
          {description}
        </p>
        <Link
          href={cta.href}
          className="group mt-9 inline-flex items-center gap-3 border-b border-earth/30 pb-1 text-sm tracking-[0.18em] text-earth uppercase transition-colors duration-300 hover:border-clay hover:text-clay"
        >
          {cta.label}
          <span
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
