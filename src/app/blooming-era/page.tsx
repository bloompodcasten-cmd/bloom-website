import type { Metadata } from "next";
import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { mailtoLink } from "@/lib/site";
import forestPath from "@/assets/images/forest-path.jpg";
import retreatWindow from "@/assets/images/retreat-window.jpg";
import valleyView from "@/assets/images/valley-view.jpg";
import whiteBlossom from "@/assets/images/white-blossom.jpg";

export const metadata: Metadata = {
  title: "Blooming Era",
  description:
    "Blooming Era er et transformerende forløb med Line K og Paula. Fem moduler og et afsluttende retreat, hvor du gennem Living Yolates finder dig selv og skaber dit drømmeliv. Kun 12 pladser.",
};

const programme = {
  price: "17.995 kr.",
  seats: 12,
  signupHref: mailtoLink("Blooming Era – tilmelding"),
};

type Module = {
  number: string;
  date: string;
  /** Machine-readable date for the <time> element. */
  isoDate: string;
  title: string;
  description: string;
};

// Module themes are drafts — replace with the final content when ready.
const modules: Module[] = [
  {
    number: "01",
    date: "Søndag 28. februar 2027",
    isoDate: "2027-02-28",
    title: "Rødder",
    description:
      "Vi lander. Du mærker, hvor du står lige nu, og sætter din intention for din blooming era.",
  },
  {
    number: "02",
    date: "Søndag 21. marts 2027",
    isoDate: "2027-03-21",
    title: "Krop",
    description:
      "Living Yolates som fundament. Styrke, åndedræt og bevægelse, der får dig hjem i kroppen.",
  },
  {
    number: "03",
    date: "Søndag 11. april 2027",
    isoDate: "2027-04-11",
    title: "Nydelse",
    description:
      "At tage imod. Vi udforsker lyst, sanselighed og det, der nærer dig.",
  },
  {
    number: "04",
    date: "Søndag 2. maj 2027",
    isoDate: "2027-05-02",
    title: "Sårbarhed",
    description:
      "At turde blive set. Vi slipper det, der holder dig tilbage, og styrker forbindelsen til dig selv og andre.",
  },
  {
    number: "05",
    date: "Søndag 23. maj 2027",
    isoDate: "2027-05-23",
    title: "Blomstring",
    description:
      "Dit drømmeliv tager form. Vi samler trådene og skaber retningen for det, der kommer.",
  },
];

const included = [
  "5 moduler med Living Yolates, refleksion og fællesskab",
  "Afsluttende retreat",
  "Et lille fællesskab på maks. 12 deltagere",
  "Guidning fra Line K og Paula hele vejen",
];

function SignupButton({
  href,
  variant = "light",
}: {
  href: string;
  variant?: "light" | "dark";
}) {
  const styles =
    variant === "light"
      ? "bg-linen text-ink hover:bg-sand"
      : "bg-ink text-linen hover:bg-clay";

  return (
    <a
      href={href}
      className={`inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm tracking-[0.18em] uppercase transition-colors duration-300 ${styles}`}
    >
      Sikr din plads
      <span aria-hidden="true">→</span>
    </a>
  );
}

export default function BloomingEraPage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero */}
        <section
          aria-labelledby="hero-title"
          className="relative flex min-h-dvh items-end overflow-hidden bg-earth text-linen"
        >
          <Image
            src={valleyView}
            alt="En kvinde læner sig ud over en stenmur og ser ud over en grøn dal i eftermiddagssolen."
            placeholder="blur"
            preload
            fill
            sizes="100vw"
            className="object-cover object-[75%_70%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/40"
          />

          <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
            <p className="animate-unfold text-xs tracking-[0.32em] uppercase opacity-80">
              Et transformerende forløb · Foråret 2027
            </p>
            <h1
              id="hero-title"
              className="mt-5 animate-unfold font-serif text-7xl leading-[0.9] [animation-delay:150ms] sm:text-8xl lg:text-[10rem]"
            >
              Blooming <em>Era</em>
            </h1>
            <p className="mt-8 max-w-lg animate-unfold text-lg leading-relaxed opacity-90 [animation-delay:350ms]">
              Find dig selv og skab dit drømmeliv — gennem Living Yolates med
              Line K og Paula.
            </p>

            <div className="mt-10 flex animate-unfold flex-col gap-6 [animation-delay:500ms] sm:flex-row sm:items-center sm:gap-10">
              <SignupButton href="#tilmelding" />
              <dl className="flex gap-8 text-sm">
                <div>
                  <dt className="sr-only">Moduler</dt>
                  <dd>
                    <span className="font-serif text-3xl">5</span> moduler
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Retreat</dt>
                  <dd>
                    <span className="font-serif text-3xl">1</span> retreat
                  </dd>
                </div>
                <div>
                  <dt className="sr-only">Pladser</dt>
                  <dd>
                    <span className="font-serif text-3xl">
                      {programme.seats}
                    </span>{" "}
                    pladser
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Intro */}
        <section
          aria-labelledby="intro-title"
          className="reveal mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:grid-cols-12 md:py-36 lg:px-12"
        >
          <div className="md:col-span-7">
            <p className="text-xs tracking-[0.28em] text-clay uppercase">
              Din nye æra
            </p>
            <h2
              id="intro-title"
              className="mt-5 font-serif text-5xl leading-[0.95] text-earth sm:text-6xl lg:text-7xl"
            >
              Forandring, der begynder <em>indefra</em>
            </h2>
            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-earth/80">
              <p>
                Blooming Era er for dig, der mærker, at noget nyt vil frem. Over
                fem søndage og et afsluttende retreat giver du dig selv rum til
                at lande i kroppen, lytte indad og tage de næste skridt mod det
                liv, du drømmer om.
              </p>
              <p>
                Vi er kun 12 i gruppen. Det giver tid til dig, tryghed til at
                åbne op og et fællesskab, der bærer dig gennem hele forløbet.
              </p>
            </div>
          </div>
          <div className="relative mx-auto aspect-[2/3] w-full max-w-xs md:col-span-4 md:col-start-9">
            <Image
              src={whiteBlossom}
              alt="En enkelt hvid blomst ligger på et mørkt stengulv."
              placeholder="blur"
              fill
              sizes="(max-width: 768px) 80vw, 20rem"
              className="object-cover"
            />
          </div>
        </section>

        {/* Living Yolates */}
        <section
          aria-labelledby="yolates-title"
          className="bg-sand/60"
        >
          <div className="reveal mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 md:py-32">
            <p className="text-xs tracking-[0.28em] text-olive uppercase">
              Metoden
            </p>
            <h2
              id="yolates-title"
              className="mt-5 font-serif text-5xl leading-[0.95] text-earth sm:text-6xl"
            >
              Living <em>Yolates</em>
            </h2>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-earth/80">
              Kernen i forløbet er Living Yolates — vores praksis, hvor yoga og
              pilates mødes med åndedræt, nærvær og refleksion. Det er bevægelse,
              der styrker kroppen og åbner for det, der bor indeni.
            </p>
          </div>
        </section>

        {/* Dates */}
        <section
          id="datoer"
          aria-labelledby="dates-title"
          className="mx-auto grid max-w-7xl scroll-mt-8 gap-14 px-5 py-24 sm:px-8 md:grid-cols-12 md:py-36 lg:px-12"
        >
          <div className="md:col-span-4">
            <div className="md:sticky md:top-12">
              <p className="text-xs tracking-[0.28em] text-clay uppercase">
                Forløbet
              </p>
              <h2
                id="dates-title"
                className="mt-5 font-serif text-5xl leading-[0.95] text-earth sm:text-6xl"
              >
                Fem søndage og et <em>retreat</em>
              </h2>
              <p className="mt-6 max-w-sm leading-relaxed text-earth/75">
                Vi mødes hver tredje søndag fra den 28. februar. Tid og sted
                oplyses ved tilmelding.
              </p>
              <div className="relative mt-10 hidden aspect-[2/3] w-full max-w-xs overflow-hidden md:block">
                <Image
                  src={forestPath}
                  alt="En kvinde går ind i en solbeskinnet skov, set bagfra."
                  placeholder="blur"
                  fill
                  sizes="20rem"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <ol className="md:col-span-7 md:col-start-6">
            {modules.map((module) => (
              <li
                key={module.number}
                className="reveal grid grid-cols-[3.5rem_1fr] gap-4 border-t border-earth/15 py-9 sm:grid-cols-[5rem_1fr]"
              >
                <span
                  aria-hidden="true"
                  className="font-serif text-4xl text-stone sm:text-5xl"
                >
                  {module.number}
                </span>
                <div>
                  <time
                    dateTime={module.isoDate}
                    className="text-xs tracking-[0.22em] text-clay uppercase"
                  >
                    {module.date}
                  </time>
                  <h3 className="mt-2 font-serif text-3xl text-earth sm:text-4xl">
                    <span className="sr-only">Modul {module.number}: </span>
                    {module.title}
                  </h3>
                  <p className="mt-3 max-w-md leading-relaxed text-earth/75">
                    {module.description}
                  </p>
                </div>
              </li>
            ))}

            <li className="reveal grid grid-cols-[3.5rem_1fr] gap-4 border-y border-earth/15 py-9 sm:grid-cols-[5rem_1fr]">
              <span
                aria-hidden="true"
                className="font-serif text-4xl text-clay italic sm:text-5xl"
              >
                ✦
              </span>
              <div>
                <p className="text-xs tracking-[0.22em] text-clay uppercase">
                  Afslutning · Dato følger
                </p>
                <h3 className="mt-2 font-serif text-3xl text-earth sm:text-4xl">
                  Retreat
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-earth/75">
                  Vi runder forløbet af med et retreat, hvor alt det, du har
                  sået, får lov at blomstre. Inkluderet i prisen.
                </p>
              </div>
            </li>
          </ol>
        </section>

        {/* Retreat */}
        <section
          aria-labelledby="retreat-title"
          className="relative isolate overflow-hidden bg-earth text-linen"
        >
          <Image
            src={retreatWindow}
            alt="Varmt eftermiddagslys falder gennem et åbent vindue med vinranker ind på et bord."
            placeholder="blur"
            fill
            sizes="100vw"
            className="-z-10 object-cover opacity-45"
          />
          <div className="reveal mx-auto max-w-3xl px-5 py-32 text-center sm:px-8 md:py-44">
            <p className="text-xs tracking-[0.28em] uppercase opacity-80">
              Inkluderet i prisen
            </p>
            <h2
              id="retreat-title"
              className="mt-5 font-serif text-5xl leading-[0.95] sm:text-7xl"
            >
              Et retreat at <em>blomstre</em> i
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-linen/85">
              Forløbet slutter med dage væk fra hverdagen, hvor vi samler alt
              det, du har lært — i kroppen, i naturen og i fællesskab.
            </p>
          </div>
        </section>

        {/* Hosts */}
        <section
          aria-labelledby="hosts-title"
          className="reveal mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 md:py-32"
        >
          <p className="text-xs tracking-[0.28em] text-olive uppercase">
            Dine guider
          </p>
          <h2
            id="hosts-title"
            className="mt-5 font-serif text-5xl leading-[0.95] text-earth sm:text-6xl"
          >
            Line K <em>&amp;</em> Paula
          </h2>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-earth/80">
            Vi er stemmerne bag BLOOM. Vi har skabt Blooming Era som det
            forløb, vi selv ville ønske at give os selv: et trygt og levende
            rum, hvor du kan finde tilbage til dig selv og begynde at leve det
            liv, du drømmer om.
          </p>
        </section>

        {/* Price & signup */}
        <section
          id="tilmelding"
          aria-labelledby="signup-title"
          className="scroll-mt-8 px-5 pb-24 sm:px-8 md:pb-36 lg:px-12"
        >
          <div className="reveal mx-auto grid max-w-6xl gap-12 bg-sand px-6 py-14 sm:px-12 md:grid-cols-2 md:px-16 md:py-20">
            <div>
              <p className="text-xs tracking-[0.28em] text-clay uppercase">
                Kun {programme.seats} pladser
              </p>
              <h2
                id="signup-title"
                className="mt-5 font-serif text-5xl leading-[0.95] text-earth sm:text-6xl"
              >
                Træd ind i din <em>blooming era</em>
              </h2>
              <p className="mt-8 font-serif text-6xl text-earth">
                {programme.price}
              </p>
              <p className="mt-2 text-sm text-earth/70">
                Inkl. alle moduler og afsluttende retreat
              </p>
            </div>

            <div className="flex flex-col justify-between gap-10">
              <ul className="space-y-4 text-earth/85">
                {included.map((item) => (
                  <li key={item} className="flex gap-4">
                    <span aria-hidden="true" className="text-clay">
                      ✦
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <div>
                <SignupButton href={programme.signupHref} variant="dark" />
                <p className="mt-4 text-sm text-earth/65">
                  Skriv til os, så vender vi tilbage med alt det praktiske.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
