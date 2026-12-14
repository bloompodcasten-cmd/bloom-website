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
          BLOOM er dataansvarlig for de oplysninger, du giver os her på siden.
        </p>
        <p>
          {companyLine}
          <br />
          {mail}
        </p>
      </LegalSection>

      <LegalSection title="Hvad gemmer vi – og hvorfor?">
        <p>
          <strong>Når du skriver dig på ventelisten</strong>, gemmer vi dit navn,
          din e-mail og tidspunktet for dit samtykke. Vi bruger dem kun til at
          skrive til dig om Blooming Era, fx når salget åbner. Det sker på
          grundlag af dit samtykke (databeskyttelsesforordningens art. 6, stk.
          1, litra a).
        </p>
        <p>
          <strong>Når du køber en plads</strong>, gemmer vi dit navn, din
          e-mail, dit telefonnummer, hvilken betalingsplan du har valgt, og om
          dine betalinger er gennemført. Vi bruger oplysningerne til at give dig
          din plads, trække dine rater og skrive til dig om det praktiske.
          Grundlaget er vores aftale med dig (art. 6, stk. 1, litra b) og
          bogføringsloven (art. 6, stk. 1, litra c).
        </p>
        <p>
          <strong>Dine kortoplysninger ser vi aldrig.</strong> De indtastes
          direkte hos vores betalingsudbyder Stripe og gemmes kun dér.
        </p>
      </LegalSection>

      <LegalSection title="Hvem hjælper os?">
        <p>
          Vi deler ikke dine oplysninger med andre end de virksomheder, der
          hjælper os med at drive siden. De behandler kun oplysningerne efter
          vores anvisning:
        </p>
        <ul>
          <li>
            <strong>Supabase</strong> – database, hvor ventelisten og
            tilmeldingerne ligger. Serverne står i Irland (EU).
          </li>
          <li>
            <strong>Stripe</strong> – betalinger, kvitteringer og rater.
          </li>
          <li>
            <strong>Vercel</strong> – drift af hjemmesiden.
          </li>
          <li>
            <strong>Google (Gmail)</strong> – vores e-mail, når vi skriver
            med dig.
          </li>
        </ul>
        <p>
          Stripe, Vercel og Google kan overføre oplysninger til USA. Det sker
          under EU-U.S. Data Privacy Framework eller EU-Kommissionens
          standardkontraktbestemmelser, som sikrer samme beskyttelse som i EU.
        </p>
      </LegalSection>

      <LegalSection title="Hvor længe gemmer vi dem?">
        <ul>
          <li>
            <strong>Ventelisten:</strong> indtil du beder os slette dig, og
            senest når Blooming Era 2027 er slut.
          </li>
          <li>
            <strong>Køb og betalinger:</strong> i 5 år efter udgangen af det
            regnskabsår, købet hører til, fordi bogføringsloven kræver det.
            Kontaktoplysninger, vi ikke skal bruge til regnskabet, sletter vi,
            når forløbet er slut.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Vi bruger ingen cookies til statistik eller markedsføring, og vi
          følger dig ikke rundt på nettet. Når du betaler, sætter Stripe de
          cookies, der er nødvendige for, at betalingen er sikker.
        </p>
      </LegalSection>

      <LegalSection title="Dine rettigheder">
        <p>Du har altid ret til at:</p>
        <ul>
          <li>se, hvilke oplysninger vi har om dig</li>
          <li>få rettet forkerte oplysninger</li>
          <li>få dine oplysninger slettet</li>
          <li>trække dit samtykke tilbage, fx og komme af ventelisten</li>
          <li>gøre indsigelse mod eller begrænse vores brug af dem</li>
          <li>få dine oplysninger udleveret, så du kan tage dem med videre</li>
        </ul>
        <p>Skriv til {mail}, så hjælper vi dig hurtigst muligt og senest inden for en måned.</p>
        <p>
          Er du utilfreds med, hvordan vi behandler dine oplysninger, kan du
          klage til Datatilsynet på{" "}
          <a href="https://www.datatilsynet.dk" rel="noopener noreferrer">datatilsynet.dk</a>.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
