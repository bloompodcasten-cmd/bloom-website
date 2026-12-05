import type { Metadata } from "next";
import Image from "next/image";
import { BloomStage } from "@/components/bloom-stage";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { mailtoLink } from "@/lib/site";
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
  stage: 1 | 2 | 3 | 4 | 5;
  date: string;
  /** Machine-readable date for the <time> element. */
  isoDate: string;
  keyword: string;
  /** Title is rendered as `titleStart` followed by an italic `titleAccent`. */
  titleStart: string;
  titleAccent: string;
  description: string;
};

const modules: Module[] = [
  {
    number: "01",
    stage: 1,
    date: "Søndag 28. februar 2027",
    isoDate: "2027-02-28",
    keyword: "Indad",
    titleStart: "Kom hjem til",
    titleAccent: "dig selv",
    description:
      "Vi lander og vender blikket indad. Du mærker, hvor du står lige nu — og sætter intentionen for din blooming era.",
  },
  {
    number: "02",
    stage: 2,
    date: "Søndag 21. marts 2027",
    isoDate: "2027-03-21",
    keyword: "Frihed",
    titleStart: "Giv",
    titleAccent: "slip",
    description:
      "Vi slipper det, der ikke længere tjener dig. Gamle mønstre, forventninger og spændinger får lov at gå, så du kan sætte dig selv fri.",
  },
  {
    number: "03",
    stage: 3,
    date: "Søndag 11. april 2027",
    isoDate: "2027-04-11",
    keyword: "Lyst",
    titleStart: "Tænd din",
    titleAccent: "gnist",
    description:
      "Vi vækker lysten. Gennem krop, sanser og bevægelse tænder vi den livsglæde, der får dig til at gløde indefra.",
  },
  {
    number: "04",
    stage: 4,
    date: "Søndag 2. maj 2027",
    isoDate: "2027-05-02",
    keyword: "Udtryk",
    titleStart: "Find din",
    titleAccent: "stemme",
    description:
      "Du tør træde frem i dit eget unikke udtryk. Ikke mindre, ikke pænere — bare dig, helt og fuldt.",
  },
  {
    number: "05",
    stage: 5,
    date: "Søndag 23. maj 2027",
    isoDate: "2027-05-23",
    keyword: "Kraft",
    titleStart: "Ej din",
    titleAccent: "power",
    description:
      "Du står ved den, du er. Vi samler trådene og sætter retningen for det drømmeliv, du nu er klar til at skabe.",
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

        {/* Dates — the journey from seed to full bloom */}
        <section
          id="datoer"
          aria-labelledby="dates-title"
          className="scroll-mt-8 px-5 py-24 sm:px-8 md:py-36 lg:px-12"
        >
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="text-xs tracking-[0.28em] text-clay uppercase">
              Rejsen
            </p>
            <h2
              id="dates-title"
              className="mt-5 font-serif text-5xl leading-[0.95] text-earth sm:text-7xl"
            >
              Fem søndage. <em>Én ny æra.</em>
            </h2>
            <p className="mx-auto mt-6 max-w-lg leading-relaxed text-earth/75">
              Hver tredje søndag fra den 28. februar folder du dig lidt mere
              ud — fra frø til fuld blomst. Tid og sted oplyses ved tilmelding.
            </p>
          </div>

          {/* Overview strip */}
          <div className="reveal relative mx-auto mt-16 max-w-5xl md:mt-20">
            <div
              aria-hidden="true"
              className="absolute top-7 right-[10%] left-[10%] h-px bg-gradient-to-r from-stone/30 via-clay/50 to-clay sm:top-10"
            />
            <ul className="relative grid grid-cols-5 gap-2 text-center">
              {modules.map((module) => (
                <li key={module.number}>
                  <a
                    href={`#modul-${module.number}`}
                    className="group flex flex-col items-center"
                  >
                    <span className="grid size-14 place-items-center rounded-full bg-linen ring-1 ring-earth/15 transition-colors duration-300 group-hover:bg-sand sm:size-20">
                      <BloomStage
                        stage={module.stage}
                        className="size-10 text-clay sm:size-14"
                      />
                    </span>
                    <span className="mt-3 text-[0.6rem] tracking-[0.2em] text-earth/60 uppercase sm:text-xs">
                      {module.keyword}
                    </span>
                    <span className="sr-only">
                      {`Modul ${module.number}: ${module.titleStart} ${module.titleAccent}`}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Module details */}
          <ol className="mx-auto mt-16 max-w-5xl md:mt-24">
            {modules.map((module) => (
              <li
                key={module.number}
                id={`modul-${module.number}`}
                className="reveal grid scroll-mt-12 grid-cols-[4.5rem_1fr] gap-x-5 gap-y-4 border-t border-earth/15 py-10 sm:grid-cols-[7rem_1fr] md:grid-cols-[9rem_14rem_1fr] md:gap-x-10 md:py-14"
              >
                <div className="row-span-2 md:row-span-1">
                  <BloomStage
                    stage={module.stage}
                    className="w-full text-clay"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <span
                    aria-hidden="true"
                    className="font-serif text-5xl leading-none text-stone sm:text-6xl"
                  >
                    {module.number}
                  </span>
                  <time
                    dateTime={module.isoDate}
                    className="text-xs tracking-[0.22em] text-clay uppercase"
                  >
                    {module.date}
                  </time>
                </div>

                <div className="col-start-2 md:col-start-3">
                  <p className="text-xs tracking-[0.28em] text-olive uppercase">
                    {module.keyword}
                  </p>
                  <h3 className="mt-2 font-serif text-4xl leading-none text-earth sm:text-5xl">
                    <span className="sr-only">Modul {module.number}: </span>
                    {module.titleStart} <em>{module.titleAccent}</em>
                  </h3>
                  <p className="mt-4 max-w-md text-lg leading-relaxed text-earth/75">
                    {module.description}
                  </p>
                </div>
              </li>
            ))}

            <li className="reveal mt-6 overflow-hidden bg-earth text-linen">
              <div className="grid gap-6 px-6 py-12 sm:px-10 md:grid-cols-[9rem_1fr] md:items-center md:gap-10 md:px-14">
                <span
                  aria-hidden="true"
                  className="font-serif text-6xl text-clay italic"
                >
                  ✦
                </span>
                <div>
                  <p className="text-xs tracking-[0.28em] uppercase opacity-70">
                    Afslutning · Dato følger · Inkluderet i prisen
                  </p>
                  <h3 className="mt-3 font-serif text-4xl leading-none sm:text-5xl">
                    Retreat — <em>i fuld blomst</em>
                  </h3>
                  <p className="mt-4 max-w-lg text-lg leading-relaxed text-linen/80">
                    Vi runder forløbet af med et retreat, hvor alt det, du har
                    sået, får lov at blomstre.
                  </p>
                </div>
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
