import { site } from "@/lib/site";

const { company } = site;

/** "BLOOM · CVR 46980506 · København" style one-liner. */
export const companyLine = [
  company.legalName,
  `CVR ${company.cvr}`,
  ...company.street,
  company.city,
].join(" · ");
