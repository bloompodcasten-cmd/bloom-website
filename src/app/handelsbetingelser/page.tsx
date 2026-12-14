import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import {
  bloomingEra,
  discountedPriceOre,
  formatKr,
} from "@/app/blooming-era/programme";
import { companyLine } from "@/lib/company";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Handelsbetingelser",
  description: "Betingelser for køb af en plads på Blooming Era.",
};

const mail = (
  <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
);
const rateDates = bloomingEra.laterInstalments.map((rate) => rate.label);

export default function TermsPage() {
  return (
    <LegalPage title="Handelsbetingelser" updated="14. december 2026">
      <LegalSection title="Hvem er vi?">
        <p>
          {companyLine}
          <br />
          {mail}
        </p>
      </LegalSection>

      <LegalSection title="Hvad du køber">
        <p>
          En plads på {bloomingEra.name}: {bloomingEra.description}. Søndagene
          foregår på husbåden i Sluseholmen kl. 10–17, og retreatet foregår på
          Möllan i Sverige. Der er {bloomingEra.seats} pladser, og de fordeles
          efter først til mølle.
        </p>
        <p>
          Prisen dækker undervisning, mad og drikke på søndagene, retreatet og
          adgang til Living Yolates Circle. Transport til og fra husbåden og
          Möllan står du selv for.
        </p>
      </LegalSection>

      <LegalSection title="Pris">
        <ul>
          <li>Normalpris: {formatKr(bloomingEra.priceOre)}</li>
          <li>
            Early bird til og med {bloomingEra.earlyBirdLabel}:{" "}
            {formatKr(discountedPriceOre)}
          </li>
          <li>
            Betaler du hele beløbet på én gang, er prisen også{" "}
            {formatKr(discountedPriceOre)}.
          </li>
        </ul>
        <p>Alle priser er i danske kroner inkl. moms.</p>
      </LegalSection>

      <LegalSection title="Betaling">
        <p>
          Du betaler med kort via vores betalingsudbyder Stripe. Du kan betale
          hele beløbet med det samme eller dele det i rater: den første rate
          betaler du ved tilmelding, og de næste trækkes automatisk på dit kort
          den {rateDates.join(", ").replace(/, ([^,]*)$/, " og $1")}. Du kan se
          beløbene, inden du betaler.
        </p>
        <p>
          Kan en rate ikke trækkes, får du besked fra Stripe og skriver vi til
          dig, så vi sammen kan finde en løsning. Du hæfter for hele prisen,
          også for de rater, der endnu ikke er trukket.
        </p>
        <p>Du får en kvittering på mail for hver betaling.</p>
      </LegalSection>

      <LegalSection title="Fortrydelsesret">
        <p>
          Forløbet ligger på faste datoer, og vi holder din plads, så snart du
          har tilmeldt dig. Derfor er der ikke 14 dages fortrydelsesret, jf.
          forbrugeraftalelovens § 18, stk. 2, nr. 12, om fritidsaktiviteter på
          bestemte datoer.
        </p>
      </LegalSection>

      <LegalSection title="Afbud og refusion">
        <p>
          Din tilmelding er bindende, og vi kan ikke refundere betalingen.
          Det gælder også, hvis du ikke kan deltage en eller flere af dagene,
          og de rater, der endnu ikke er trukket.
        </p>
        <p>
          Bliver du forhindret, må du gerne give din plads videre til en anden
          kvinde. Skriv til {mail}, så ordner vi det praktiske.
        </p>
      </LegalSection>

      <LegalSection title="Personoplysninger">
        <p>
          Læs, hvordan vi passer på dine oplysninger, i vores{" "}
          <a href="/privatlivspolitik">privatlivspolitik</a>.
        </p>
      </LegalSection>

      <LegalSection title="Klage">
        <p>
          Er du utilfreds, så skriv til {mail}, så finder vi en løsning sammen.
        </p>
        <p>
          Kan vi ikke blive enige, kan du klage til Nævnenes Hus, Toldboden 2,
          8800 Viborg, via{" "}
          <a href="https://www.naevneneshus.dk" target="_blank" rel="noreferrer">
            naevneneshus.dk
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
