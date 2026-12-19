import { DieCutFrame } from "@/components/die-cut-frame";

export const socialProfiles = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/tajae-hutchinson",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z",
  },
  {
    name: "GitHub",
    href: "https://github.com/TajaeHutchinson",
    path: "M12 .297a12 12 0 0 0-3.793 23.385c.6.111.82-.261.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.304-5.467-1.333-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.5 11.5 0 0 1 6.006 0c2.291-1.553 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.233 1.91 1.233 3.221 0 4.61-2.807 5.624-5.479 5.921.43.372.814 1.102.814 2.222v3.293c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297Z",
  },
];

export function SocialLinks() {
  return (
    <DieCutFrame className="w-full sm:mx-auto sm:max-w-sm">
      <footer
        aria-label="Social media profiles"
        className="flex flex-col gap-3 px-4 pb-3 pt-3 sm:gap-4 sm:px-6 sm:pb-4 sm:pt-4"
      >
        <h2 className="flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.28em] sm:text-[11px]">
          <span>Links</span>
          <span aria-hidden="true" className="h-px flex-1 bg-foreground/25" />
        </h2>
        <ul className="flex items-center justify-center gap-7 sm:gap-9">
          {socialProfiles.map(({ name, href, path }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} profile (opens in a new tab)`}
                className="group inline-flex size-12 items-center justify-center text-foreground/70 transition-all duration-200 hover:-translate-y-1 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground motion-reduce:transition-none"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-7 transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none"
                >
                  <path d={path} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </DieCutFrame>
  );
}
