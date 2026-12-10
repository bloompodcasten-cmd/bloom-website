"use server";

import { cookies } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  discoveryCallFields,
  type DiscoveryCallField,
  type DiscoveryCallState,
} from "./discovery-call";
import { SIGNUP_COOKIE, SIGNUP_COOKIE_MAX_AGE } from "./signup-cookie";

const MAX_SHORT = 200;
const MAX_LONG = 3000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const requiredMessages: Partial<Record<DiscoveryCallField, string>> = {
  name: "Skriv gerne dit navn.",
  email: "Skriv din e-mail, så vi kan kontakte dig.",
  phone: "Skriv dit telefonnummer, så vi kan ringe dig op.",
  age: "Skriv din alder.",
  occupation: "Fortæl kort, hvad du laver til daglig.",
  longing: "Fortæl os, hvad du længes efter.",
  obstacles: "Fortæl os, hvad der står i vejen.",
  intention: "Fortæl os om din intention.",
};

export async function requestDiscoveryCall(
  _previousState: DiscoveryCallState,
  formData: FormData,
): Promise<DiscoveryCallState> {
  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get("website") ?? "").trim() !== "") {
    return { status: "success" };
  }

  const values = Object.fromEntries(
    discoveryCallFields.map((field) => [
      field,
      String(formData.get(field) ?? "").trim(),
    ]),
  ) as Record<DiscoveryCallField, string>;

  const errors: DiscoveryCallState["errors"] = {};

  for (const [field, message] of Object.entries(requiredMessages)) {
    if (!values[field as DiscoveryCallField]) {
      errors[field as DiscoveryCallField] = message;
    }
  }

  if (values.email && !EMAIL_PATTERN.test(values.email)) {
    errors.email = "Tjek venligst din e-mail.";
  }

  const age = Number(values.age);
  if (values.age && (!Number.isInteger(age) || age < 16 || age > 120)) {
    errors.age = "Skriv din alder som et tal.";
  }

  for (const field of discoveryCallFields) {
    const limit = ["name", "email", "phone", "age", "occupation"].includes(
      field,
    )
      ? MAX_SHORT
      : MAX_LONG;
    if (values[field].length > limit) {
      errors[field] = "Teksten er lidt for lang.";
    }
  }

  if (formData.get("consent") !== "on") {
    errors.consent = "Vi skal have dit samtykke for at gemme dine svar.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Der mangler lidt, før vi kan sende din forespørgsel.",
      errors,
      values,
    };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    console.error(
      "Discovery call form: Supabase environment variables are missing.",
    );
    return {
      status: "error",
      message:
        "Formularen er ikke helt klar endnu. Prøv igen senere, eller skriv til os på mail.",
      values,
    };
  }

  const { data, error } = await supabase
    .from("discovery_call_requests")
    .insert({
    programme: "blooming-era",
    name: values.name,
    email: values.email,
    phone: values.phone,
    age,
    occupation: values.occupation,
    longing: values.longing,
    obstacles: values.obstacles,
    intention: values.intention,
    other_notes: values.otherNotes || null,
    consent_at: new Date().toISOString(),
    })
    .select("id")
    .single();

  if (error || !data) {
    console.error("Discovery call form: insert failed.", error?.message);
    return {
      status: "error",
      message:
        "Noget gik galt, da vi skulle gemme dine svar. Prøv igen om lidt.",
      values,
    };
  }

  // Paying is only possible after the form is sent; checkout checks this cookie.
  (await cookies()).set(SIGNUP_COOKIE, data.id, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SIGNUP_COOKIE_MAX_AGE,
  });

  return { status: "success" };
}
