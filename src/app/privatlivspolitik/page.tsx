import type { Metadata } from "next";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { companyLine } from "@/lib/company";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privatlivspolitik",
  description: "Sådan passer BLOOM på dine personoplysninger.",
};

const mail = (
  <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
);

export default function PrivacyPage() {
  return (
    <LegalPage title="Privatlivspolitik" updated="14. december 2026">
      <LegalSection title="Hvem er vi?">
        <p>
          Det er os, der passer på de oplysninger, du giver os her på siden.
        </p>
        <p>
          {companyLine}
          <br />
          {mail}
        </p>
      </LegalSection>

      <LegalSection title="Hvad gemmer vi?">
        <p>
          <strong>Når du skriver dig på ventelisten</strong>, gemmer vi dit navn
          og din e-mail, fordi du har sagt ja til, at vi må skrive til dig om
          Blooming Era.
        </p>
        <p>
          <strong>Når du køber en plads</strong>, gemmer vi dit navn, din
          e-mail, dit telefonnummer og dine betalinger, så vi kan give dig din
          plads, trække dine rater og skrive til dig om det praktiske.
        </p>
        <p>
          <strong>Dit kort ser vi aldrig.</strong> Du taster det direkte hos
          Stripe, som tager sig af betalingen.
        </p>
      </LegalSection>

      <LegalSection title="Hvem hjælper os?">
        <p>
          Vi sælger aldrig dine oplysninger. Vi deler dem kun med de tjenester,
          der får siden til at køre, som database, betaling, hjemmeside og
          mail. Nogle af dem kan sende oplysninger til USA under EU&apos;s
          regler, som sikrer samme beskyttelse som herhjemme.
        </p>
      </LegalSection>

      <LegalSection title="Hvor længe?">
        <p>
          Du står på ventelisten, til du beder os fjerne dig, og højst til
          Blooming Era 2027 er slut.
        </p>
        <p>
          Når forløbet er slut, sletter vi dine kontaktoplysninger. Selve
          købet gemmer vi i 5 år, fordi bogføringsloven kræver det.
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Vi bruger ingen cookies til statistik eller reklamer, og vi følger
          dig ikke rundt på nettet. Når du betaler, bruger Stripe kun de
          cookies, der skal til for at gøre betalingen sikker.
        </p>
      </LegalSection>

      <LegalSection title="Dine rettigheder">
        <p>
          Du bestemmer over dine oplysninger. Du kan altid bede os om at se,
          rette, slette eller udlevere dem, eller tage dit ja tilbage. Skriv
          til {mail}, så hjælper vi dig hurtigst muligt og senest inden for en
          måned.
        </p>
        <p>
          Er du utilfreds med, hvordan vi passer på dine oplysninger, kan du
          klage til{" "}
          <a href="https://www.datatilsynet.dk" rel="noopener noreferrer">
            Datatilsynet
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
