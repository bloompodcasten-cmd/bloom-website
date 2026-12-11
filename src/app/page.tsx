import Image from "next/image";
import { Offering } from "@/components/offering";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import clayFigure from "@/assets/images/clay-figure.jpg";
import courtyardStillness from "@/assets/images/courtyard-stillness.jpg";
import lineAndPaula from "@/assets/images/line-and-paula-wide.jpg";
import morningLinen from "@/assets/images/morning-linen.jpg";
import tomatoHand from "@/assets/images/tomato-hand.jpg";
import vineWindow from "@/assets/images/vine-window.jpg";

const themes = [
  "Nærvær",
  "Nydelse",
  "Bevægelse",
  "Forbindelse",
  "Sårbarhed",
  "Kropslighed",
  "Personlig vækst",
  "Næring",
  "Bevidst liv",
];

export default function Home() {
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
            src={courtyardStillness}
            alt="En kvinde sidder stille i solen i en gammel gårdhave, omgivet af vinranker og lys."
            placeholder="blur"
            preload
            fill
            sizes="100vw"
            className="object-cover object-[70%_85%] opacity-90"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/40"
          />

          <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24 lg:px-12">
            <p className="animate-unfold text-xs tracking-[0.32em] uppercase opacity-80">
              Et kreativt univers
            </p>
            <h1
              id="hero-title"
              className="mt-5 max-w-4xl animate-unfold font-serif text-6xl leading-[0.92] [animation-delay:150ms] sm:text-8xl lg:text-[9rem]"
            >
              Udfold livet <em>indefra</em>
            </h1>
            <p className="mt-8 max-w-md animate-unfold text-lg leading-relaxed opacity-90 [animation-delay:350ms]">
              Retreats, forløb og samtaler om at leve mere nærværende,
              sanseligt og bevidst.
            </p>
          </div>
        </section>

        {/* Manifesto */}
        <section
          id="om-bloom"
          aria-labelledby="manifesto-title"
          className="reveal mx-auto max-w-5xl scroll-mt-8 px-5 py-24 text-center sm:px-8 md:py-40"
        >
          <h2 id="manifesto-title" className="sr-only">
            Om BLOOM
          </h2>
          <p className="font-serif text-3xl leading-snug text-earth sm:text-5xl sm:leading-tight">
            BLOOM er mere end en podcast. Det er et sted at lande i kroppen,
            mærke nydelsen og <em className="text-clay">blomstre</em> i sit
            eget tempo.
          </p>
          <ul className="mx-auto mt-14 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-3 text-xs tracking-[0.24em] text-olive uppercase">
            {themes.map((theme) => (
              <li key={theme}>{theme}</li>
            ))}
          </ul>
        </section>

        <Offering
          id="blooming-era"
          eyebrow="Forløbet · Foråret 2027"
          title="Blooming Era"
          description="Et transformerende forløb, hvor du gennem Living Yolates finder dig selv og skaber dit drømmeliv. Et fire måneders forløb med et integrerende retreat og kun 12 pladser."
          cta={{ href: "/blooming-era", label: "Se forløbet" }}
          image={{
            src: tomatoHand,
            alt: "En hånd holder en moden, ribbet tomat frem i det varme sollys.",
          }}
        />

        <Offering
          id="retreats"
          eyebrow="Retreats"
          title="Bloom Retreats"
          description="Dage væk fra hverdagen med nærvær, bevægelse, velvære og ægte forbindelse — til kroppen, til naturen og til hinanden."
          cta={{ href: "#hold-kontakten", label: "Kommende retreats" }}
          image={{
            src: vineWindow,
            alt: "Et gammelt vindue står åbent mod et landskab, indrammet af vinranker.",
          }}
          reversed
        />

        <Offering
          id="podcast"
          eyebrow="Ugentlig podcast"
          title="Bloom Podcast"
          description="Samtaler om at udfolde livet indefra. Om lyst, sårbarhed, krop og det at turde leve mere bevidst. Ny episode hver uge."
          cta={{ href: "#hold-kontakten", label: "Lyt med" }}
          image={{
            src: morningLinen,
            alt: "Morgenlys falder over krøllede linnedlagner.",
          }}
        />

        {/* Philosophy */}
        <section
          aria-labelledby="philosophy-title"
          className="relative overflow-hidden bg-earth text-linen"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:grid-cols-2 md:py-32 lg:px-12">
            <div className="relative mx-auto aspect-[2/3] w-full max-w-sm overflow-hidden">
              <Image
                src={clayFigure}
                alt="En lille figur af ler, der hviler med armene om knæene."
                placeholder="blur"
                fill
                sizes="(max-width: 768px) 90vw, 24rem"
                className="object-cover"
              />
            </div>
            <div className="reveal">
              <h2
                id="philosophy-title"
                className="font-serif text-5xl leading-[0.95] sm:text-6xl"
              >
                Alt det, der vokser <em>i stilhed</em>
              </h2>
              <div className="mt-8 max-w-md space-y-5 text-lg leading-relaxed text-linen/80">
                <p>
                  BLOOM handler om at folde livet ud indefra. Ikke ved at blive
                  en ny version af os selv, men ved at vende hjem til den, vi
                  hele tiden har været.
                </p>
                <p>
                  Vi tror på, at forandring begynder i kroppen. I de små pauser,
                  i berøringen, i maden vi deler og samtalerne, hvor vi tør vise
                  os. Når vi lytter til kroppen og ikke kun til hovedet, begynder
                  vi at mærke, hvad der føles sandt.
                </p>
                <p>
                  Vi lader os guide af naturens rytme. Vinteren inviterer til ro
                  og fordybelse, efteråret til at give slip, foråret til at spire
                  og sommeren til at folde sig ud. Også vi har brug for alle
                  årstider for at blomstre.
                </p>
                <p>
                  Vi har ikke alle svarene. Men vi tror på de ærlige samtaler, på
                  at nyde, før vi yder, og på, at din tidslinje er din.{" "}
                  <em className="font-serif text-xl text-linen">
                    Du er ikke bagud – du er på vej.
                  </em>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About us */}
        <section
          id="om-os"
          aria-labelledby="about-title"
          className="scroll-mt-8 bg-linen"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-20 md:py-32 lg:px-12">
            <div className="relative aspect-[4/5] overflow-hidden md:sticky md:top-12 md:aspect-auto md:h-[80svh]">
              <Image
                src={lineAndPaula}
                alt="Line K og Paula krammer hinanden og smiler ved en skovsø."
                placeholder="blur"
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className="object-cover object-[50%_30%]"
              />
            </div>

            <div className="reveal self-center">
              <p className="text-xs tracking-[0.28em] text-olive uppercase">
                Om os
              </p>
              <h2
                id="about-title"
                className="mt-5 font-serif text-5xl leading-[0.95] text-earth sm:text-6xl"
              >
                Line K &amp; <em>Paula</em>
              </h2>

              <div className="mt-10 space-y-6 text-lg leading-relaxed text-earth/80">
                <p>
                  Vi mødte hinanden på en bevægelsesuddannelse i 2025, og det
                  sagde klik. Vi opdagede hurtigt en fælles nysgerrighed på
                  mennesker, livet og alt det, der foregår under overfladen – og
                  en lyst til at skabe noget sammen.
                </p>
                <p>
                  <span className="font-serif text-2xl text-earth">Line</span>{" "}
                  er en ildsjæl. Hun er mama til to sammen med sin drømmetyr,
                  uddannet ernæringsterapeut og Living Yolates-instruktør – og
                  om ganske kort tid færdig med sin bachelor i Idræt og Sundhed.
                  Hun brænder for forbindelsen mellem krop, sind og trivsel og
                  for, hvordan bevægelse og nærende mad kan blive en vej hjem
                  til os selv.
                </p>
                <p>
                  <span className="font-serif text-2xl text-earth">Paula</span>{" "}
                  er en slow soul og den veninde, alle drømmer om at have. Hun
                  er uddannet coach hos Jay Shetty og Living Yolates-instruktør
                  og arbejder med personlig udvikling og bevægelse. Hun er
                  optaget af, hvordan vi kan sætte tempoet ned, leve mere
                  autentisk og komme i tættere kontakt med os selv.
                </p>
                <p>
                  Vi startede BLOOM, fordi vi savnede samtaler, der turde blive
                  lidt længere og gå lidt dybere. Samtaler, hvor vi ikke skal
                  præstere, fikse os selv eller nå frem til en konklusion, men
                  tør være nysgerrige på alt det, der gør os menneskelige.
                </p>
              </div>

              <blockquote className="mt-12 border-l border-clay/50 pl-6 font-serif text-2xl leading-snug text-earth sm:text-3xl">
                Hvad sker der, hvis vi holder op med hele tiden at spørge,
                hvordan vi kan blive mere – og i stedet spørger, hvordan vi kan
                komme <em className="text-clay">tættere på os selv?</em>
              </blockquote>

              <p className="mt-12 text-lg leading-relaxed text-earth/80">
                Vi kommer fra forskellige livsfaser og ser ikke altid tingene
                ens. Vi tænker højt, udfordrer hinanden og lader samtalerne
                tage uventede drejninger. Vi vil ikke bare tale om autenticitet
                og mod – vi øver os i selv at leve det, også når vi endnu ikke
                har regnet det hele ud.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
