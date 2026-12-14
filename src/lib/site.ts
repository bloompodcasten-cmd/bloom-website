/** Shared site-wide settings. */
export const site = {
  name: "BLOOM",
  contactEmail: "bloompodcasten@gmail.com",
  /** Legal details shown in the footer, terms and privacy policy. */
  company: {
    legalName: "Bloompodcasten",
    cvr: "46980506",
    /** Street address lines; leave empty to show the city only. */
    street: [] as string[],
    city: "København",
  },
  social: {
    instagram: "https://www.instagram.com/bloompodcasten/",
    spotify: "https://open.spotify.com/show/033FO5qRIgDJbFhhLNZabr",
  },
} as const;

/**
 * The homepage is hidden until retreats and programmes go on sale:
 * "/" redirects to Blooming Era (see next.config.ts). Set this to true
 * and remove that redirect to bring the homepage back.
 */
export const homepageLive = false;

/** Where the BLOOM logo links to. */
export const homeHref = homepageLive ? "/" : "/blooming-era";


