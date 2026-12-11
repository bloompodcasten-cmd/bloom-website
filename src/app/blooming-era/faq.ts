import { bloomingEra } from "./programme";

/**
 * Questions and answers for the Blooming Era FAQ.
 *
 * `draft: true` marks text that BLOOM has not approved yet. Drafts are shown
 * (with a label) when running locally, and hidden on the live site, so
 * nothing unapproved — especially refund terms — is ever published.
 */
export type FaqItem = {
  question: string;
  answer: string[];
  draft?: boolean;
  /** Anchor id, for items linked from elsewhere on the page. */
  id?: string;
};

export const faq: FaqItem[] = [
  {
    question: "Hvor foregår det?",
    answer: [
      "De fem søndagsmoduler foregår på husbåden i Sluseholmen, København. Forløbet slutter med et integrerende retreat på Möllan i Sverige den 18.–20. juni 2027.",
    ],
  },
  {
    question: "Hvornår er datoerne?",
    answer: [
      "Søndag 28. februar, 21. marts, 11. april, 2. maj og 23. maj 2027, hver gang kl. 10–17. Retreatet på Möllan er den 18.–20. juni 2027.",
    ],
  },
  {
    question: "Hvad er inkluderet i prisen?",
    answer: [
      "Alle fem moduler på husbåden med nærende frokost og lækre drikke, det integrerende retreat på Möllan, din journal og adgang til Living Yolates Circle.",
    ],
  },
  {
    question: "Hvordan fungerer det at betale i rater?",
    answer: [
      `Du betaler første rate, når du tilmelder dig – så er din plads sikret. Resten trækkes automatisk på dit kort ${bloomingEra.laterInstalments
        .map((instalment) => instalment.label)
        .join(", ")
        .replace(/, ([^,]*)$/, " og $1")}. Du får en kvittering fra Stripe hver gang.`,
    ],
  },
  {
    question: "Hvor mange deltagere er vi?",
    answer: [
      `Vi er en lille gruppe på højst ${bloomingEra.seats} deltagere, så der er plads til at blive set og mødt.`,
    ],
  },
  {
    question: "Skal jeg have erfaring med yoga, pilates eller dans?",
    answer: [
      "Nej. Forløbet er for alle kroppe og alle niveauer. Vi guider dig hele vejen, og du mærker selv, hvor meget du vil give.",
    ],
    draft: true,
  },
  {
    question: "Hvad hvis jeg ikke kan deltage en af søndagene?",
    answer: ["[Udkast – skal aftales: hvad gør man, hvis man må melde afbud til et modul?]"],
    draft: true,
  },
  {
    question: "Hvordan kommer jeg til Möllan?",
    answer: ["[Udkast – skal aftales: transport, samkørsel og hvornår man ankommer.]"],
    draft: true,
  },
  {
    question: "Hvad hvis jeg fortryder eller bliver forhindret?",
    id: "refusion",
    answer: [
      "[Udkast – refusionspolitik skal aftales: fx frist for fuld refusion, mulighed for at give pladsen videre og hvad der gælder for rater.]",
    ],
    draft: true,
  },
];
