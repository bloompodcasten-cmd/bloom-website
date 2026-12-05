import Image from "next/image";
import { Offering } from "@/components/offering";
import { SiteHeader } from "@/components/site-header";
import clayFigure from "@/assets/images/clay-figure.jpg";
import courtyardStillness from "@/assets/images/courtyard-stillness.jpg";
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
          id="blooming"
          eyebrow="Forløbet"
          title="Blooming"
          description="Et fordybende forløb, der samler retreats, bevægelse, næring, refleksion og fællesskab. En invitation til at give dig selv tid til at folde dig ud."
          cta={{ href: "#hold-kontakten", label: "Hør mere" }}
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
              <p className="mt-8 max-w-md text-lg leading-relaxed text-linen/80">
                Vi tror på, at forandring begynder i kroppen. I de små pauser,
                i berøringen, i maden vi deler og samtalerne, hvor vi tør vise
                os. Derfra kan livet folde sig ud.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer
        id="hold-kontakten"
        className="scroll-mt-8 bg-ink px-5 py-20 text-linen sm:px-8 lg:px-12"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-6xl tracking-[0.18em] italic sm:text-7xl">
              BLOOM
            </p>
            <p className="mt-4 max-w-sm text-linen/70">
              Snart kan du tilmelde dig vores nyhedsbrev og se kommende
              retreats her. Indtil da — følg med i podcasten.
            </p>
          </div>
          <p className="text-xs tracking-[0.24em] text-linen/50 uppercase">
            © BLOOM
          </p>
        </div>
      </footer>
    </>
  );
}
