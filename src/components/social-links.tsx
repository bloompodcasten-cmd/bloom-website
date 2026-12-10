import { site } from "@/lib/site";

const iconClass = "size-4 sm:size-5";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={iconClass} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SpotifyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className={iconClass} aria-hidden="true">
      <circle cx="12" cy="12" r="9.2" />
      <path d="M7 9.4c3.4-1 7.2-.7 10.2 1" />
      <path d="M7.6 12.5c2.8-.8 5.8-.5 8.3.8" />
      <path d="M8.2 15.4c2.2-.6 4.4-.4 6.3.6" />
    </svg>
  );
}

const links = [
  { label: "BLOOM på Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "BLOOM Podcast på Spotify", href: site.social.spotify, Icon: SpotifyIcon },
];

/** Small Instagram and Spotify icons linking to BLOOM's profiles. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-1.5 ${className}`}>
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid size-9 place-items-center rounded-full border border-current/30 transition-colors duration-300 hover:bg-linen hover:text-ink sm:size-10"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
