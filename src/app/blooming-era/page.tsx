import Link from "next/link";
import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import { LoopingVideo } from "@/components/looping-video";
import { PricePlan } from "@/components/price-plan";
import { SeatCheckout } from "@/components/seat-checkout";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WaitlistForm } from "@/components/waitlist-form";
import aboutCoffee from "@/assets/images/about-coffee.jpg";
import fruitTable from "@/assets/images/fruit-table.jpg";
import houseboatRoom from "@/assets/images/houseboat-room.jpg";
import lineAndPaula from "@/assets/images/line-and-paula-wide.jpg";
import retreatCosmosHand from "@/assets/images/retreat-cosmos-hand.jpg";
import retreatDahlia from "@/assets/images/retreat-dahlia.jpg";
import retreatForestMeditation from "@/assets/images/retreat-forest-meditation.jpg";
import retreatHandOnMoss from "@/assets/images/retreat-hand-on-moss.jpg";
import soupTable from "@/assets/images/soup-table.jpg";
import yogaForestDeck from "@/assets/images/yoga-forest-deck.jpg";
import { faq } from "./faq";
import { bloomingEra, formatKr } from "./programme";

export const metadata: Metadata = {
  title: "Blooming Era",
  description:
    "Blooming Era er et fire måneders transformerende forløb med Line K og Paula: fem moduler på husbåden i Sluseholmen og et integrerende retreat, hvor du gennem Living Yolates finder dig selv og skaber dit drømmeliv. Kun 12 pladser.",
};

const programme = {
  price: formatKr(bloomingEra.priceOre),
  seats: bloomingEra.seats,
};

type Module = {
  number: string;
  date: string;
  /** Machine-readable date for the <time> element. */
  isoDate: string;
  keyword: string;
  /** Title is rendered as `titleStart` followed by an italic `titleAccent`. */
  titleStart: string;
  titleAccent: string;
  tagline: string;
  /** A question that speaks straight to her, shown before the description. */
  hook: string;
  /** One entry per paragraph. */
  description: string[];
};

const modules: Module[] = [
  {
    number: "01",
    date: "Søndag 28. februar 2027",
    isoDate: "2027-02-28",
    keyword: "Indad",
    titleStart: "Kom",
    titleAccent: "hjem",
    tagline: "At vende blikket indad",
    hook: "Kører møllen bare derudad?",
    description: [
      "Den første søndag får du rummet til at lande i dig selv. En hel dag på husbåden, hvor du kommer til ro og begynder at mærke dig selv igen – og det liv, du længes efter.",
      "Hvis du vil have noget nyt, må du gøre noget nyt. Det her er første skridt hjem til dig selv.",
    ],
  },
  {
    number: "02",
    date: "Søndag 21. marts 2027",
    isoDate: "2027-03-21",
    keyword: "Frihed",
    titleStart: "Giv",
    titleAccent: "slip",
    tagline: "At frigøre sig selv",
    hook: "Ved du allerede, hvad du har brug for at slippe?",
    description: [
      "Måske kan du ikke sætte ord på det. Men du kender følelsen. Når du ligger vågen, og tankerne kører i ring. Når skuldrene stadig sidder oppe ved ørerne, selvom ugen er slut. Når du gør det samme igen og igen og godt ved, at det ikke gør dig godt – men alligevel ikke kan lade være.",
      "På andet modul arbejder vi med dybt energiarbejde, hvor kroppen får lov at åbne op, lag for lag. Her slipper vi det, der er klar til at gå – også det, du ikke vidste, du bar rundt på.",
      "Når du giver slip, skaber du plads til noget nyt.",
      "At opdage dine gamle mønstre er nøglen til dit drømmeliv.",
    ],
  },
  {
    number: "03",
    date: "Søndag 11. april 2027",
    isoDate: "2027-04-11",
    keyword: "Lyst",
    titleStart: "Tænd din",
    titleAccent: "gnist",
    tagline: "At vække lysten",
    hook: "Hvor blev din gnist af?",
    description: [
      "Du kan ikke huske, hvornår du sidst mærkede dig selv. Du overlever i stedet for at leve. Men inderst inde ved vi godt, at vi har alt, hvad vi skal bruge. Du er allerede levende, legende og magnetisk. Du er en sommerfugl, der bare har glemt, at hun kan flyve.",
      "På tredje modul danser vi, leger og bevæger os, til kroppen vågner. Det er her, energien kommer tilbage – og med den svarene på, hvad du egentlig har lyst til.",
      "Lysten er ikke væk. Den har bare ventet på, at du gav den plads.",
    ],
  },
  {
    number: "04",
    date: "Søndag 2. maj 2027",
    isoDate: "2027-05-02",
    keyword: "Udtryk",
    titleStart: "Åben din",
    titleAccent: "stemme",
    tagline: "At træde ind i sit eget udtryk",
    hook: "Hvornår sagde du sidst, hvad du selv ville?",
    description: [
      "På fjerde modul finder vi din stemme igen. Vi arbejder med dine styrker, dine grænser og det, du har på hjertet – og du øver dig i at sige det højt, i et rum med kvinder, der hepper på dig.",
      "Din stemme er klar til at sige din sandhed højt.",
    ],
  },
  {
    number: "05",
    date: "Søndag 23. maj 2027",
    isoDate: "2027-05-23",
    keyword: "Kraft",
    titleStart: "Ej din",
    titleAccent: "power",
    tagline: "At stå ved den, du er",
    hook: "Hvad nu, hvis du holdt op med at vente på det rigtige tidspunkt?",
    description: [
      "Du har mærket det de sidste måneder. Roen. Lysten. Din egen stemme. Men du kender også frygten for, at det hele forsvinder, når hverdagen tager over igen mandag morgen.",
      "På sidste modul samler vi trådene og forankrer det hele i kroppen, så det bliver ved med at være dit. Du sætter ord på, hvad du drømmer om, og tager de første skridt mod det.",
      "Du går herfra med modet til at leve det liv, du har mærket de sidste måneder.",
    ],
  },
];

const included = [
  "5 moduler på husbåden i Sluseholmen, kl. 10–17",
  "Integrerende retreat på Möllan 18.–20. juni",
  "Nærende frokostskål og lækre kolde og varme drikke hver søndag",
  "Adgang til Living Yolates Circle",
  "Et lille fællesskab på 12 deltagere",
];

const retreat = {
  dates: "18.–20. juni 2027",
  videoLabel:
    "Deltagere danser frit på en træterrasse omgivet af gyldne efterårstræer.",
  tagline: "Skab et liv i kontakt med din intuition",
  description: [
    "Forløbet kulminerer i Sverige på Möllan til en vidunderlig weekend med smæk på velvære, næring, nydelse og kreativitet. Med bare fusser suger vi vibrationer til os, giver kroppen lov til at føre os, hopper i søen og får varmen i saunaen.",
    "Vi bevæger os sammen hver morgen i den smukke shala, bliver forkælet med det lækreste hjemmedyrkede mad og går på opdagelse i den rå svenske natur, som vækker alle vores sanser. Vi dyrker det kreative, vækker vores indre legebarn og løfter hinanden.",
    "Det bliver dybt og let på samme tid – med så meget tid og plads til forandring og forankring.",
  ],
};

// Programme for a typical Sunday.
const sampleDay = [
  { time: "10.00", activity: "Cirkel", detail: "Meditation, navn og følelse" },
  { time: "11.00", activity: "Bevægelse", detail: "Living Yolates" },
  { time: "12.45", activity: "Stilhed", detail: "Silent og dagbog" },
  { time: "13.00", activity: "Frokost på vandet", detail: "Nærende frokostskål og lækre kolde og varme drikke" },
  { time: "14.00", activity: "Stræk og stilhed", detail: "Stræk og massage" },
  { time: "14.15", activity: "Workshop", detail: "I dagens tema" },
  { time: "16.00", activity: "Pause", detail: "Snack, te, tis og havdyp" },
  { time: "16.15", activity: "Vi samler dagen", detail: "Mentale øvelser og hjemmepraksis" },
  { time: "17.00", activity: "Tak for i dag", detail: "" },
];

const forWhom = [
  "Du mærker, at noget nyt vil frem — men ved endnu ikke helt hvordan.",
  "Du længes efter at mærke dig selv, din krop og din lyst igen.",
  "Du er klar til at give slip på det, der holder dig tilbage.",
  "Du savner et trygt fællesskab, hvor du kan være hele dig.",
];

const takeHome = [
  "En dybere kontakt til dig selv, din krop og din intuition.",
  "En ny ro, du kan finde tilbage til – også når hverdagen tager over.",
  "Modet til at slippe de gamle mønstre, der har holdt dig tilbage.",
  "En tydeligere fornemmelse af, hvad du ønsker mere af i dit liv.",
  "Living Yolates som en praksis, du kan vende tilbage til.",
];


/** Small moments that set the mood: photos and silent looping clips. */
type Moment =
  | { kind: "image"; src: StaticImageData; alt: string; position?: string }
  | { kind: "video"; name: string; alt: string };

// A Blooming Sunday on the houseboat, split around the day's programme.
// A wide photo of the circle, then image and clip pairs that swap sides on each row.
const sundayMomentsBefore: Moment[] = [
  { kind: "image", src: houseboatRoom, alt: "Husbådens sal med puder lagt i en cirkel på gulvet, grønne grene og tændte lys." },
  { kind: "video", name: "houseboat-window-movement", alt: "En kvinde bevæger sig roligt med lukkede øjne foran husbådens store vinduer ud mod vandet." },
  { kind: "image", src: soupTable, alt: "Frokost på husbåden: gul suppe, brød, bløde æg og stearinlys mellem efterårsblade." },
  { kind: "image", src: fruitTable, alt: "Snacks på et træbord i solen: mandler, valnødder, druer og æbler." },
  { kind: "video", name: "houseboat-rest", alt: "En stille pause på husbåden: røg fra brændeovnen og efterårsblade på bordet, mens deltagere hviler på gulvet." },
];

const sundayMomentsAfter: Moment[] = [
  { kind: "video", name: "journal-writing", alt: "En deltager skriver i sin journal på måtten." },
  { kind: "video", name: "tea-on-bench", alt: "To glas te og en skål nødder på en bænk i solen." },
  { kind: "video", name: "dance-window", alt: "Kvinder danser frit ved husbådens vinduer med udsigt over vandet." },
  { kind: "video", name: "plate-by-water", alt: "En tallerken med frugt sættes på bryggen ved det glitrende vand." },
];

const retreatMoments: Moment[] = [
  { kind: "image", src: retreatForestMeditation, alt: "Deltagere sidder spredt i stilhed mellem høje fyrretræer i solen." },
  { kind: "video", name: "retreat-shala-dance", alt: "Deltagere danser frit i den lyse shala med udsigt til skoven." },
  { kind: "video", name: "retreat-lake", alt: "Skoven spejler sig i den blanke sø med åkander." },
  { kind: "image", src: retreatDahlia, alt: "En smilende deltager ligger på et fåreskind og holder en dahlia og en buket blomster frem.", position: "60% 50%" },
  { kind: "video", name: "retreat-forest-rest", alt: "En kvinde ligger på ryggen med armene ud på klippen i skoven." },
  { kind: "video", name: "retreat-lunch", alt: "Frokost i solen: en tallerken med grøntsager og et glas vand på træterrassen." },
  { kind: "image", src: retreatHandOnMoss, alt: "En hånd hviler på blødt, solbeskinnet mos mellem stenene." },
  { kind: "image", src: retreatCosmosHand, alt: "En hånd i en vinrød strik holder en lyserød cosmosblomst frem." },
];

function Moment({ moment, sizes }: { moment: Moment; sizes: string }) {
  if (moment.kind === "image") {
    return (
      <Image
        src={moment.src}
        alt={moment.alt}
        placeholder="blur"
        fill
        sizes={sizes}
        className="object-cover"
        style={moment.position ? { objectPosition: moment.position } : undefined}
      />
    );
  }
  return (
    <LoopingVideo
      src={`/videos/${moment.name}.mp4`}
      poster={`/videos/${moment.name}-poster.jpg`}
      label={moment.alt}
      className="absolute inset-0 size-full object-cover"
    />
  );
}

type Tone = "light" | "dark";

/** Primary call to action: go straight to payment. */
// The intro text, split into three short, foldable topics.
type IntroTopic = { title: string; paragraphs?: string[]; points?: string[] };

const introTopics: IntroTopic[] = [
  {
    title: "Hvad er Blooming Era?",
    paragraphs: [
      "Blooming Era er en invitation til at finde modet til at stoppe op, komme til stede på din inderside og skabe forbindelse til dig selv, din intuition og din egen indre visdom. Et sted, hvor du får mulighed for at mærke, hvad der rører sig i dig, og give plads til det, der gerne vil blomstre.",
      "Vi er bevidst en lille gruppe, og sammen skaber vi et støttefelt omkring hinanden, hvor der er plads til at være nysgerrig, dele, mærke, udforske og vokse sammen.",
    ],
  },
  {
    title: "Det skal vi lave sammen",
    points: [
      "Living Yolates og dybt energiarbejde, som skaber forbindelse mellem krop, sind og sjæl",
      "Dans og frisættelse, som åbner til lethed, kreativitet og livsfuldhed, som alle vores celler lapper i sig",
      "Pilates, der forstærker dit fundament, din kerne og din holdning til livet",
      "Yoga og bevidst åndedræt, der skaber centrering og cyklisk bevægelse i dig og dét liv, du vil skabe",
      "Mindset og mentale øvelser, der udfordrer gamle overbevisninger",
      "Transformerende praksisser, der hjælper dig med at mærke din intuition, dyrke den og handle på dét, du længes efter",
    ],
  },
  {
    title: "Det kan du glæde dig til",
    points: [
      "Fire måneder fra februar til juni 2027",
      "Fem søndagsmoduler på husbåden i Sluseholmen, København",
      "Et integrerende retreat på Möllan i Sverige den 18.–20. juni 2027",
      "Adgang til Living Yolates Circle mellem modulerne",
      "En lille tryg gruppe, der bevidner din proces",
      "Vi begynder søndag den 28. februar – netop som foråret begynder at spire",
    ],
  },
];

// Unapproved FAQ answers (e.g. refund terms) are only shown when running locally.
const visibleFaq = faq.filter(
  (item) => !item.draft || process.env.NODE_ENV !== "production",
);

// Link to the refund terms from the price only once they are visible.
const showRefundLink = visibleFaq.some((item) => item.id === "refusion");

/** Shared look for the summary row of a fold-out (<details>) section. */
const summaryClass =
  "flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden";

/** Plus that turns into a cross while its <details> is open. */
function ToggleIcon({ className = "" }: { className?: string }) {
  // Only the glyph rotates, so the circle never grows past the page edge.
  return (
    <span
      aria-hidden="true"
      className={`grid size-9 shrink-0 place-items-center rounded-full border border-earth/25 text-xl text-earth ${className}`}
    >
      <span className="transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none">
        +
      </span>
    </span>
  );
}

function SignUpButton({ tone = "light" }: { tone?: Tone }) {
  // Both tones use the bordeaux accent; "light" adds a soft ring for dark backgrounds.
  const styles =
    tone === "light"
      ? "bg-accent text-linen ring-1 ring-linen/30 hover:bg-accent-deep"
      : "bg-accent text-linen hover:bg-accent-deep";

  return (
    <a
      href="#sikr-din-plads"
      className={`inline-flex items-center justify-center gap-3 rounded-full px-8 py-4 text-sm tracking-[0.18em] uppercase transition-colors duration-300 ${styles}`}
    >
      {bloomingEra.salesOpen ? "Tilmeld dig nu" : "Skriv dig på ventelisten"}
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
          className="relative overflow-hidden bg-earth text-linen"
        >
          {/* The photo stands on its own so the title never covers their faces. */}
          <div className="relative h-[68svh] md:h-[88svh]">
            <Image
              src={lineAndPaula}
              alt="Line K og Paula krammer hinanden og smiler ved en skovsø."
              placeholder="blur"
              preload
              fill
              sizes="100vw"
              className="object-cover object-[50%_30%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent via-40% to-earth"
            />
          </div>

          <div className="relative mx-auto -mt-16 w-full max-w-7xl px-5 pb-16 sm:px-8 sm:pb-24 md:-mt-28 lg:px-12">
            <p className="animate-unfold text-[0.7rem] leading-relaxed tracking-[0.18em] uppercase opacity-80 sm:text-xs sm:tracking-[0.32em]">
              Et transformerende forløb på husbåd + et integrerende retreat på Möllan · Februar–juni 2027
            </p>
            <h1
              id="hero-title"
              className="mt-5 animate-unfold font-serif text-7xl leading-[0.9] [animation-delay:150ms] sm:text-8xl lg:text-[10rem]"
            >
              Blooming <em>Era</em>
            </h1>
            <p className="mt-8 max-w-lg animate-unfold text-lg leading-relaxed opacity-90 [animation-delay:350ms]">
              Du ved det godt inderst inde. Der bor mere i dig – mere lyst, mere
              drive, mere liv. Blooming Era er skabt til at vende blikket indad,
              slippe gamle mønstre og læne dig ind i dit unikke udtryk. Ikke bare
              for at mærke det, men for at leve det.
            </p>

            <div className="mt-10 flex animate-unfold flex-col gap-8 [animation-delay:500ms]">
              <div>
                <SignUpButton />
              </div>
              <dl className="flex gap-8 text-sm">
                <div>
                  <dt className="sr-only">Måneder</dt>
                  <dd>
                    <span className="font-serif text-3xl">4</span> måneder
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

        {/* Price & signup */}
        <section
          id="tilmelding"
          aria-labelledby="signup-title"
          className="scroll-mt-8 px-5 pt-16 sm:px-8 md:pt-24 lg:px-12"
        >
          <div className="reveal mx-auto grid max-w-6xl gap-12 bg-sand px-6 py-14 sm:px-12 md:grid-cols-2 md:px-16 md:py-20">
            <div>
              <p className="text-xs tracking-[0.28em] text-accent uppercase">
                Kun {programme.seats} pladser
              </p>
              <h2
                id="signup-title"
                className="mt-5 font-serif text-5xl leading-[0.95] text-earth sm:text-6xl"
              >
                Træd ind i din <em>blooming era</em>
              </h2>
              <div className="mt-10">
                <PricePlan />
              </div>
            </div>

            <div className="flex flex-col justify-end gap-12">
              <div>
                <h3 className="text-xs tracking-[0.28em] text-accent uppercase">
                  Datoerne
                </h3>
                <ul className="mt-5 space-y-3 text-earth/85">
                  {modules.map((module) => (
                    <li key={module.number}>
                      {module.date}
                      <span className="block text-sm text-earth/60">
                        Modul {module.number}: {module.titleStart}{" "}
                        {module.titleAccent}
                      </span>
                    </li>
                  ))}
                  <li>
                    Fredag 18.–søndag 20. juni 2027
                    <span className="block text-sm text-earth/60">
                      Integrerende retreat på Möllan
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs tracking-[0.28em] text-accent uppercase">
                  Det er inkluderet
                </h3>
                <ul className="mt-5 space-y-3 text-earth/85">
                  {included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              id="sikr-din-plads"
              className="scroll-mt-8 border-t border-earth/15 pt-12 md:col-span-2"
            >
              {bloomingEra.salesOpen ? <SeatCheckout /> : <WaitlistForm />}
              <p className="mt-3 text-sm text-earth/60">
                {bloomingEra.salesOpen && <>Når du betaler, accepterer du vores{" "}</>}
                <Link
                  href="/handelsbetingelser"
                  className="underline underline-offset-4 hover:text-clay"
                >
                  {bloomingEra.salesOpen ? "handelsbetingelser" : "Handelsbetingelser"}
                </Link>
                {" · "}
                <Link
                  href="/privatlivspolitik"
                  className="underline underline-offset-4 hover:text-clay"
                >
                  {bloomingEra.salesOpen ? "privatlivspolitik" : "Privatlivspolitik"}
                </Link>
                {showRefundLink && (
                  <>
                    {" · "}
                    <a href="#refusion" className="underline underline-offset-4 hover:text-clay">
                      Afbud og refusion
                    </a>
                  </>
                )}
              </p>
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
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-earth/80">
              Nogle gange mærker vi dét. En lyst. En impuls. Et indre kald. En
              fornemmelse af, at der må være “mere til livet”.
            </p>

            <div className="mt-10 max-w-xl border-b border-earth/15">
              {introTopics.map((topic) => (
                <details key={topic.title} className="group border-t border-earth/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    <span className="font-serif text-2xl text-earth sm:text-3xl">
                      {topic.title}
                    </span>
                    <ToggleIcon />
                  </summary>
                  <div className="space-y-4 pb-7 text-lg leading-relaxed text-earth/80">
                    {topic.paragraphs?.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    {topic.points && (
                      <ul className="space-y-3">
                        {topic.points.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span aria-hidden="true" className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-accent" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </details>
              ))}
            </div>

            <div className="mt-10">
              <SignUpButton tone="dark" />
            </div>
          </div>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden md:col-span-5 md:col-start-8">
            <Image
              src={yogaForestDeck}
              alt="Kvinder står i en stærk, åben stilling med armene udstrakt på en terrasse ud mod en grøn birkeskov."
              placeholder="blur"
              fill
              sizes="(max-width: 768px) 100vw, 28rem"
              className="object-cover object-[50%_60%]"
            />
          </div>
        </section>

        {/* Living Yolates */}
        <section aria-labelledby="yolates-title" className="bg-sand/60">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 sm:px-8 md:grid-cols-12 md:gap-16 md:py-32 lg:px-12">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden md:col-span-6">
              <LoopingVideo
                src="/videos/yolates-shala.mp4"
                poster="/videos/yolates-shala-poster.jpg"
                label="Living Yolates i en lys shala: deltagere bevæger sig på måtter foran store vinduer mod skoven."
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="reveal md:col-span-5 md:col-start-8">
              <p className="text-xs tracking-[0.28em] text-olive uppercase">
                Metoden
              </p>
              <h2
                id="yolates-title"
                className="mt-5 font-serif text-5xl leading-[0.95] text-earth sm:text-6xl"
              >
                Living <em>Yolates</em>
              </h2>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-earth/80">
                Kernen i forløbet er Living Yolates — vores morgenpraksis, hvor
                yoga, pilates og dans smelter sammen med åndedræt, nærvær og
                dybt energiarbejde.
              </p>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-earth/80">
                Som deltager får du også adgang til{" "}
                <strong className="font-medium text-earth">
                  Living Yolates Circle
                </strong>{" "}
                – et online community, så du kan vedligeholde og integrere
                dét, der kommer op på forløbet, hjemme i din hverdag.
              </p>
            </div>
          </div>
        </section>

        {/* A Blooming Sunday */}
        <section
          aria-labelledby="sunday-title"
          className="px-5 py-24 sm:px-8 md:py-36 lg:px-12"
        >
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="text-xs tracking-[0.28em] text-clay uppercase">
              Kl. 10–17 på husbåden
            </p>
            <h2
              id="sunday-title"
              className="mt-5 font-serif text-[min(2.6rem,10.5vw)] leading-[0.95] whitespace-nowrap text-earth sm:text-6xl"
            >
              En Blooming-<em>søndag</em>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-earth/80">
              {/* Each part of the day on its own line on phones; one flowing paragraph from sm up. */}
              <span className="block sm:inline">
                Dagen starter kl. 10 på husbåden. Vi bevæger os sammen,
                grounder, giver slip og tuner ind på dagens tema.
              </span>{" "}
              <span className="mt-4 block sm:mt-0 sm:inline">
                Midt på dagen serverer vi en nærende hjemmelavet frokostskål,
                som du kan nyde ved vandet.
              </span>{" "}
              <span className="mt-4 block sm:mt-0 sm:inline">
                Resten af dagen fordyber vi os i visdom, mentale øvelser og varmer os
                på brændeovnen, inden du går på land kl. 17 med løftet blik.
              </span>
            </p>
          </div>

          <ul className="reveal mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-3 md:mt-20 md:gap-5">
            {sundayMomentsBefore.map((moment, index) => {
              const isWide = index === 0;
              return (
                <li
                  key={moment.alt}
                  className={`relative overflow-hidden ${
                    isWide ? "col-span-2 aspect-[4/3]" : "aspect-[4/5]"
                  }`}
                >
                  <Moment
                    moment={moment}
                    sizes={isWide ? "(max-width: 768px) 100vw, 56rem" : "(max-width: 768px) 50vw, 28rem"}
                  />
                </li>
              );
            })}
          </ul>

          <blockquote className="reveal mx-auto mt-24 max-w-5xl text-center font-serif text-[min(1.5rem,6vw)] leading-snug font-bold text-accent italic sm:text-3xl md:mt-36 md:text-5xl md:leading-tight">
            “Alt det, du længes efter, bor allerede i dig.
            <br />
            Spørgsmålet er bare, om du skaber plads til at folde det ud.”
          </blockquote>

          <div className="mx-auto mt-20 grid max-w-6xl gap-10 md:mt-28 md:grid-cols-12 md:gap-12">
            <div className="reveal md:col-span-4">
              <p className="text-xs tracking-[0.28em] text-olive uppercase">
                Dagens forløb
              </p>
              <p className="mt-5 font-serif text-[min(2.25rem,8.4vw)] leading-tight whitespace-nowrap text-earth md:text-[min(2.125rem,2.5vw)]">
                Sådan ser en typisk søndag <em>ud</em>
              </p>
            </div>

            <details className="group reveal border-y border-earth/15 md:col-span-7 md:col-start-6 md:self-start">
              <summary className={summaryClass}>
                <span className="font-serif text-2xl text-earth sm:text-3xl">
                  Se dagens program
                </span>
                <ToggleIcon />
              </summary>
            <ol className="pb-8">
              {sampleDay.map((slot, index) => (
                <li
                  key={`${slot.time}-${index}`}
                  className="relative grid grid-cols-[4.5rem_1fr] gap-4 pb-8 last:pb-0 sm:grid-cols-[5.5rem_1fr]"
                >
                  {/* Thread connecting the day */}
                  {index < sampleDay.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-3 bottom-0 left-[5.5rem] w-px bg-earth/15 sm:left-[6.5rem]"
                    />
                  )}
                  <span className="pt-0.5 font-serif text-2xl text-stone tabular-nums">
                    {slot.time}
                  </span>
                  <div className="relative pl-8">
                    <span
                      aria-hidden="true"
                      className={`absolute top-2.5 -left-[0.3rem] size-2.5 rounded-full ${
                        slot.activity.startsWith("Frokost")
                          ? "bg-clay"
                          : "bg-linen ring-1 ring-clay"
                      }`}
                    />
                    <p className="font-serif text-2xl text-earth sm:text-3xl">
                      {slot.activity}
                    </p>
                    {slot.detail && (
                      <p className="mt-1 text-earth/65">{slot.detail}</p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            </details>
          </div>

          <ul className="reveal mx-auto mt-24 grid max-w-7xl grid-cols-2 gap-3 md:mt-36 md:grid-cols-4 md:gap-5">
            {sundayMomentsAfter.map((moment) => (
              <li key={moment.alt} className="relative aspect-[4/5] overflow-hidden">
                <Moment moment={moment} sizes="(max-width: 768px) 50vw, 25vw" />
              </li>
            ))}
          </ul>
          <div className="reveal mt-16 text-center md:mt-20">
            <SignUpButton tone="dark" />
          </div>
        </section>

        {/* Dates — the journey from seed to full bloom */}
        <section
          id="datoer"
          aria-labelledby="dates-title"
          className="scroll-mt-8 px-5 pt-4 pb-24 sm:px-8 md:pt-8 md:pb-36 lg:px-12"
        >
          <h2
            id="dates-title"
            className="reveal mb-10 text-center font-serif text-5xl leading-[0.95] text-earth sm:text-7xl md:mb-16"
          >
            De 5 <em>moduler</em>
          </h2>

          {/* Module details */}
          <ol className="mx-auto max-w-5xl border-b border-earth/15">
            {modules.map((module) => (
              <li
                key={module.number}
                id={`modul-${module.number}`}
                className="reveal scroll-mt-12 border-t border-earth/15"
              >
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-8 md:py-10 [&::-webkit-details-marker]:hidden">
                    <div className="grid gap-x-10 gap-y-4 md:grid-cols-[14rem_1fr]">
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
                      <div>
                        <p className="text-xs tracking-[0.28em] text-olive uppercase">
                          {module.keyword}
                        </p>
                        <h3 className="mt-2 font-serif text-4xl leading-none text-earth sm:text-5xl">
                          <span className="sr-only">Modul {module.number}: </span>
                          {module.titleStart} <em>{module.titleAccent}</em>
                        </h3>
                      </div>
                    </div>
                    <ToggleIcon className="mt-1" />
                  </summary>
                  <div className="pb-10 md:ml-[16.5rem]">
                    <p className="font-serif text-xl text-earth/70 italic">
                      {module.tagline}
                    </p>
                    <p className="mt-6 max-w-md font-serif text-2xl leading-snug text-earth sm:text-3xl">
                      {module.hook}
                    </p>
                    <div className="mt-4 max-w-md space-y-4 text-lg leading-relaxed text-earth/75">
                      {module.description.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </details>
              </li>
            ))}
          </ol>
          <div className="reveal mt-16 text-center md:mt-20">
            <SignUpButton tone="dark" />
          </div>
        </section>

        {/* Retreat */}
        <section
          aria-labelledby="retreat-title"
          className="relative isolate overflow-hidden bg-ink text-linen"
        >
          <LoopingVideo
            src="/videos/retreat-hero.mp4"
            poster="/videos/retreat-hero-poster.jpg"
            label={retreat.videoLabel}
            className="absolute inset-0 -z-10 size-full object-cover opacity-60"
          />
          <div className="reveal mx-auto max-w-3xl px-5 py-32 text-center sm:px-8 md:py-44">
            <p className="text-xs tracking-[0.28em] uppercase opacity-80">
              Integrerende retreat · Möllan · {retreat.dates}
            </p>
            <h2
              id="retreat-title"
              className="mt-5 font-serif text-[min(3rem,11vw)] leading-[0.95] whitespace-nowrap sm:text-7xl sm:whitespace-normal"
            >
              Et retreat at <em>blomstre</em> i
            </h2>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-linen/85">
              Forløbet slutter med tre dage på Möllan i Sverige, hvor du samler
              alt det, du har lært, i kroppen, i naturen og i fællesskab.
            </p>
          </div>
        </section>

        {/* Embrace your Blooming Era — the integrating retreat */}
        <section
          aria-labelledby="embrace-title"
          className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 md:grid-cols-12 md:py-36 lg:px-12"
        >
          <div className="reveal md:col-span-6">
            <p className="font-serif text-2xl text-earth/70 italic sm:text-3xl">
              Nu er du klar til at …
            </p>
            <h2
              id="embrace-title"
              className="mt-4 font-serif text-5xl leading-[0.95] text-earth uppercase sm:text-6xl lg:text-7xl"
            >
              Embrace your <em className="text-clay">Blooming Era</em>
            </h2>
            <p className="mt-8 text-xs tracking-[0.28em] text-olive uppercase">
              Integrerende retreat · {retreat.dates} · Inkluderet i prisen
            </p>
            <p className="mt-4 font-serif text-2xl text-earth/80 italic">
              {retreat.tagline}
            </p>
            {retreat.description.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`${index === 0 ? "mt-6" : "mt-4"} max-w-xl text-lg leading-relaxed text-earth/80`}
              >
                {paragraph}
              </p>
            ))}
            <figure className="mx-auto mt-14 max-w-xl text-center md:mt-20">
              <blockquote className="font-serif text-[min(1.5rem,6vw)] leading-snug font-bold text-pretty text-accent italic sm:text-3xl">
                “Jeg står tilbage med følelser af frihed, stolthed, mod og så
                meget selvkærlighed. Det har været intet mindre end magisk – jeg
                står meget stærkere i mig selv.”
              </blockquote>
              <figcaption className="mt-5 text-xs tracking-[0.28em] text-earth/60 uppercase">
                Anika, deltager på retreat
              </figcaption>
            </figure>
            <figure className="mx-auto mt-12 max-w-xl text-center md:mt-14">
              <blockquote className="font-serif text-[min(1.5rem,6vw)] leading-snug font-bold text-pretty text-accent italic sm:text-3xl">
                “Jeres evne til at holde rum for alle følelser, der kommer op, er
                virkelig unik og føles så tryg og dyneblød at læne sig ind i.
                Den cykliske bevægelse i naturen, som I inddrager i jeres
                undervisning, føles så nærende for mit system.”
              </blockquote>
              <figcaption className="mt-5 text-xs tracking-[0.28em] text-earth/60 uppercase">
                Ida, deltager på retreat
              </figcaption>
            </figure>
          </div>

          <ul className="reveal grid grid-cols-2 gap-3 md:col-span-5 md:col-start-8 md:gap-4">
            {retreatMoments.map((moment) => (
              <li key={moment.alt} className="relative aspect-[4/5] overflow-hidden">
                <Moment moment={moment} sizes="(max-width: 768px) 50vw, 20vw" />
              </li>
            ))}
          </ul>
          <div className="reveal mt-16 text-center md:mt-20">
            <SignUpButton tone="dark" />
          </div>
        </section>

        {/* Who it is for & what you take home */}
        <section aria-label="Er Blooming Era noget for dig?" className="bg-sand/60">
          <div className="mx-auto grid max-w-7xl gap-16 px-5 pt-24 pb-12 sm:px-8 md:grid-cols-2 md:gap-20 md:pt-32 md:pb-16 lg:px-12">
            <div className="reveal">
              <p className="text-xs tracking-[0.28em] text-moss uppercase">
                Er du klar?
              </p>
              <details className="group mt-5 border-b border-earth/15">
                <summary className={`${summaryClass} items-end`}>
                  <h2 className="font-serif text-[min(2.25rem,7.5vw)] leading-tight whitespace-nowrap text-earth md:text-[min(2.5rem,3.4vw)]">
                    Hvem er Blooming Era <em>til?</em>
                  </h2>
                  <ToggleIcon />
                </summary>
              <ul className="mt-4 space-y-6 pb-8">
                {forWhom.map((item) => (
                  <li
                    key={item}
                    className="border-t border-earth/15 pt-6 font-serif text-2xl leading-snug text-earth"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              </details>
            </div>

            <div className="reveal">
              <p className="text-xs tracking-[0.28em] text-clay uppercase">
                Efter forløbet
              </p>
              <details className="group mt-5 border-b border-earth/15">
                <summary className={`${summaryClass} items-end`}>
                  <h2 className="font-serif text-[min(2.25rem,7.5vw)] leading-tight whitespace-nowrap text-earth md:text-[min(2.5rem,3.4vw)]">
                    Hvad tager du med <em>hjem?</em>
                  </h2>
                  <ToggleIcon />
                </summary>
              <ul className="mt-4 space-y-6 pb-8">
                {takeHome.map((item) => (
                  <li
                    key={item}
                    className="border-t border-earth/15 pt-6 font-serif text-2xl leading-snug text-earth"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              </details>
            </div>
          </div>
          <div className="reveal px-5 pb-24 text-center md:pb-32">
            <SignUpButton tone="dark" />
          </div>
        </section>

        {/* Hosts */}
        <section
          id="guider"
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
            Vi er stemmerne bag BLOOM.
            <br />
            Vi har skabt Blooming Era som det forløb, vi selv manglede. Én er
            ild, én er ro.
            <br />
            Sammen holder vi et rum, hvor du både bliver udfordret og støttet.
          </p>
          <div className="relative mx-auto mt-14 aspect-[4/3] w-full max-w-2xl overflow-hidden">
            <Image
              src={aboutCoffee}
              alt="Line K og Paula sidder sammen på en trappe og griner med en kop kaffe."
              placeholder="blur"
              fill
              sizes="(max-width: 768px) 100vw, 42rem"
              className="object-cover"
            />
          </div>
          <div className="mx-auto mt-12 grid max-w-3xl gap-10 text-left text-lg leading-relaxed text-earth/80 md:mt-16 md:grid-cols-2 md:gap-12">
            <p>
              <span className="font-serif text-2xl text-earth">Line</span> er
              en ildsjæl. Hun er mama til to sammen med sin drømmetyr, uddannet
              ernæringsterapeut og Living Yolates-instruktør – og om ganske kort
              tid færdig med sin bachelor i Idræt og Sundhed. Hun brænder for
              forbindelsen mellem krop, sind og trivsel og for, hvordan
              bevægelse og nærende mad kan blive en vej hjem til os selv.
            </p>
            <p>
              <span className="font-serif text-2xl text-earth">Paula</span> er
              en slow soul og den veninde, alle drømmer om at have. Hun er
              uddannet coach hos Jay Shetty og Living Yolates-instruktør og
              arbejder med personlig udvikling og bevægelse. Hun er optaget af,
              hvordan vi kan sætte tempoet ned, leve mere autentisk og komme i
              tættere kontakt med os selv.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="scroll-mt-8 px-5 pb-24 sm:px-8 md:pb-32 lg:px-12"
        >
          <div className="reveal mx-auto max-w-3xl">
            <p className="text-center text-xs tracking-[0.28em] text-olive uppercase">
              Godt at vide
            </p>
            <h2
              id="faq-title"
              className="mt-5 text-center font-serif text-5xl leading-[0.95] text-earth sm:text-6xl"
            >
              Spørgsmål &amp; <em>svar</em>
            </h2>
            <div className="mt-12 border-b border-earth/15">
              {visibleFaq.map((item) => (
                <details
                  key={item.question}
                  id={item.id}
                  className="group scroll-mt-8 border-t border-earth/15"
                >
                  <summary className={summaryClass}>
                    <span className="font-serif text-xl text-earth sm:text-2xl">
                      {item.question}
                      {item.draft && (
                        <span className="ml-3 align-middle font-sans text-[0.65rem] tracking-[0.2em] text-clay uppercase">
                          Udkast
                        </span>
                      )}
                    </span>
                    <ToggleIcon />
                  </summary>
                  <div className="space-y-4 pb-7 text-lg leading-relaxed text-earth/80">
                    {item.answer.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
            <div className="mt-16 text-center md:mt-20">
              <SignUpButton tone="dark" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
