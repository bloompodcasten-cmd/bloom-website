/** Shared site-wide settings. */
export const site = {
  name: "BLOOM",
  contactEmail: "bloompodcasten@gmail.com",
} as const;

/** Builds a mailto link with a prefilled subject line. */
export function mailtoLink(subject: string) {
  return `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}`;
}
