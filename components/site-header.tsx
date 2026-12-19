import { socialProfiles } from "@/components/social-links";

export function SiteHeader() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-background/25 pb-4">
      <p className="font-sans text-base font-semibold tracking-wide text-background sm:text-lg">
        Tajae Hutchinson
      </p>
      <ul aria-label="Social profiles" className="flex items-center gap-2">
        {socialProfiles.map(({ name, href, path }) => (
          <li key={name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} profile (opens in a new tab)`}
              className="group inline-flex size-10 items-center justify-center text-background/70 transition-all duration-200 hover:-translate-y-0.5 hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background motion-reduce:transition-none"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-5 transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none"
              >
                <path d={path} />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
