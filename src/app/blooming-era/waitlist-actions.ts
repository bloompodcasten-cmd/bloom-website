"use server";

import { createAdminClient } from "@/lib/supabase/admin";
import { site } from "@/lib/site";
import { bloomingEra } from "./programme";

export type WaitlistField = "name" | "email" | "consent";

export type WaitlistState = {
  status?: "success" | "error";
  message?: string;
  errors?: Partial<Record<WaitlistField, string>>;
  values?: { name: string; email: string };
};

const MAX_LENGTH = 200;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** Postgres unique_violation: the email is already on the list. */
const ALREADY_ON_LIST = "23505";

export async function joinWaitlist(
  _previousState: WaitlistState,
  formData: FormData,
): Promise<WaitlistState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success" };
  }

  const values = {
    name: String(formData.get("name") ?? "").trim(),
    email: String(formData.get("email") ?? "").trim(),
  };
  const errors: WaitlistState["errors"] = {};

  if (!values.name) errors.name = "Skriv gerne dit navn.";
  else if (values.name.length > MAX_LENGTH) errors.name = "Navnet er lidt for langt.";

  if (!values.email) errors.email = "Skriv din e-mail, så vi kan give dig besked.";
  else if (values.email.length > MAX_LENGTH || !EMAIL_PATTERN.test(values.email)) {
    errors.email = "Tjek venligst din e-mail.";
  }

  if (formData.get("consent") !== "on") {
    errors.consent = "Sæt flueben, så vi må skrive til dig.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Der mangler lidt, før du er på listen.",
      errors,
      values,
    };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    console.error("Waitlist: Supabase environment variables are missing.");
    return {
      status: "error",
      message: `Ventelisten er ikke helt klar endnu. Skriv til os på ${site.contactEmail}, så skriver vi dig på.`,
      values,
    };
  }

  const row = {
    programme: bloomingEra.id,
    name: values.name,
    email: values.email,
    consent_at: new Date().toISOString(),
  };
  let { error } = await supabase.from("waitlist_signups").insert(row);

  // A database that has been idle can take a moment to wake up; try again
  // a couple of times before giving up.
  for (let attempt = 1; error && error.code !== ALREADY_ON_LIST && attempt <= 2; attempt++) {
    console.warn(`Waitlist: insert failed, retrying (${attempt}).`, error.message.slice(0, 200));
    await new Promise((resolve) => setTimeout(resolve, attempt * 1500));
    ({ error } = await supabase.from("waitlist_signups").insert(row));
  }

  if (error && error.code !== ALREADY_ON_LIST) {
    console.error("Waitlist: insert failed.", error.message.slice(0, 500));
    return {
      status: "error",
      message: `Noget gik galt, da vi skulle gemme dig på listen. Prøv igen om lidt – eller skriv til os på ${site.contactEmail}, så skriver vi dig på.`,
      values,
    };
  }

  return { status: "success" };
}
