/** Shared site-wide settings. */
export const site = {
  name: "BLOOM",
  contactEmail: "bloompodcasten@gmail.com",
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


