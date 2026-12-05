/** Shared types and field definitions for the discovery call form. */

export const discoveryCallFields = [
  "name",
  "email",
  "phone",
  "age",
  "occupation",
  "longing",
  "obstacles",
  "intention",
  "otherNotes",
] as const;

export type DiscoveryCallField = (typeof discoveryCallFields)[number];

export type DiscoveryCallState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<DiscoveryCallField | "consent", string>>;
  /** Submitted values, so the form can be refilled after an error. */
  values?: Partial<Record<DiscoveryCallField, string>>;
};

export const initialDiscoveryCallState: DiscoveryCallState = {
  status: "idle",
};
