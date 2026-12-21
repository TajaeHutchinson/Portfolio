import { Fragment } from "react";
import { IBM_Plex_Mono, JetBrains_Mono, Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-systems-sans",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-systems-mono",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hris-mono",
});

const systemsLabUrl = "https://lovable.dev/preview/BcT0cK4uziBfwEtBK1ArdTkPfVUbvWVc";
const hrisCliUrl = "https://lovable.dev/preview/9q65pzKsQONms56ega04Z9yKZKtkYCbv";

const systemsSans = {
  fontFamily: "var(--font-systems-sans), ui-sans-serif, system-ui, sans-serif",
};
const systemsMono = {
  fontFamily: "var(--font-systems-mono), ui-monospace, monospace",
};
const hrisMono = {
  fontFamily: "var(--font-hris-mono), ui-monospace, monospace",
};

const rowLinkClass =
  "group -mx-2 flex flex-1 px-2 py-3 transition-colors hover:bg-background/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background sm:-mx-3 sm:px-3 sm:py-4";

function BoxesIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" />
      <path d="m7 16.5-4.74-2.85" />
      <path d="m7 16.5 5-3" />
      <path d="M7 16.5v5.17" />
      <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" />
      <path d="m17 16.5-5-3" />
      <path d="m17 16.5 4.74-2.85" />
      <path d="M17 16.5v5.17" />
      <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" />
      <path d="M12 8 7.26 5.15" />
      <path d="m12 8 4.74-2.85" />
      <path d="M12 13.5V8" />
    </svg>
  );
}

function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}

function ShuffleIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m18 14 4 4-4 4" />
      <path d="m18 2 4 4-4 4" />
      <path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" />
      <path d="M2 6h1.972a4 4 0 0 1 3.6 2.2" />
      <path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" />
    </svg>
  );
}

function DatabaseIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
}

function LayoutPanelTopIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="18" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const pipeline = [
  { label: "API", tile: "bg-[#1479b0]", Icon: GlobeIcon },
  { label: "Transform", tile: "bg-[#b76b1c]", Icon: ShuffleIcon },
  { label: "Database", tile: "bg-[#007b76]", Icon: DatabaseIcon },
  { label: "Frontend", tile: "bg-[#9e4f98]", Icon: LayoutPanelTopIcon },
];

export function InDevelopmentBuilds() {
  return (
    <ul className="grid grid-cols-1 border-t-[3px] border-background sm:auto-rows-fr">
      <li className="flex border-b border-background/15">
        <a
          href={systemsLabUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${rowLinkClass} ${spaceGrotesk.variable} ${ibmPlexMono.variable}`}
        >
          <div
            className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#dcdee1] bg-[#f4f5f7] text-[#13161b] shadow-[0_10px_24px_-18px_rgba(0,0,0,0.9)] transition-[border-color,box-shadow] duration-200 group-hover:border-[#007b76] group-hover:shadow-[0_0_0_1px_rgba(0,123,118,0.45),0_16px_32px_-16px_rgba(0,123,118,0.55)]"
            style={systemsSans}
          >
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-[#dcdee1] bg-white px-3 py-2">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[#13161b] text-white">
                <BoxesIcon className="size-3.5" />
              </span>
              <h3 className="text-sm font-semibold leading-tight tracking-[-0.01em] sm:text-base">
                Systems Lab
              </h3>
              <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#d6f2ef] px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.08em] text-[#003836] max-[359px]:gap-0 max-[359px]:px-1 max-[359px]:text-[8px] max-[359px]:tracking-normal sm:text-[10px]">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[#007b76] max-[359px]:hidden"
                />
                In Development
              </span>
            </div>

            <div className="relative flex flex-1 flex-col p-3 sm:p-4">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cfd1d5_1px,transparent_1px)] [background-size:14px_14px]"
              />
              <div className="relative flex flex-1 flex-col gap-3 sm:gap-3.5">
                <p
                  className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#007b76] sm:text-[10px] sm:tracking-[0.18em]"
                  style={systemsMono}
                >
                  Interactive systems sandbox
                </p>
                <p className="text-xs leading-relaxed text-pretty text-[#575b62] sm:text-sm">
                  A multi-API integration workspace for exploring API
                  architecture, data transformation, database interactions, and
                  systems integration workflows.
                </p>

                <div
                  aria-hidden="true"
                  className="mt-auto flex min-h-[58px] items-center justify-between gap-1 rounded-xl border border-[#dcdee1] bg-white px-1.5 py-2 shadow-[0_1px_0_rgba(19,22,27,0.06),0_8px_24px_-12px_rgba(19,22,27,0.25)] sm:min-h-[72px] sm:gap-1.5 sm:px-2.5"
                >
                  {pipeline.map(({ label, tile, Icon }, index) => (
                    <Fragment key={label}>
                      {index > 0 ? (
                        <ArrowRightIcon className="hidden size-3 shrink-0 text-[#575b62] transition-colors group-hover:text-[#007b76] sm:size-3.5 lg:block" />
                      ) : null}
                      <span className="flex items-center gap-1.5">
                        <span
                          className={`flex size-4 shrink-0 items-center justify-center rounded text-white sm:size-6 sm:rounded-md ${tile}`}
                        >
                          <Icon className="size-2.5 sm:size-3.5" />
                        </span>
                        <span
                          className="hidden text-[9px] font-semibold uppercase tracking-wider text-[#575b62] xl:inline"
                          style={systemsMono}
                        >
                          {label}
                        </span>
                      </span>
                    </Fragment>
                  ))}
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-[#007b76] px-3 py-1.5 text-xs font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.15)] transition-colors group-hover:bg-[#00635f] sm:px-4 sm:py-2 sm:text-sm">
                  Open
                  <ArrowRightIcon className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 sm:size-3.5" />
                </span>
              </div>
            </div>

            <span className="sr-only">(opens in a new tab)</span>
          </div>
        </a>
      </li>

      <li className="flex border-b border-background/15">
        <a
          href={hrisCliUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${rowLinkClass} ${jetbrainsMono.variable}`}
        >
          <div
            className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-[#1e2d21] bg-[#0b0f0c] text-[#c8f7d4] shadow-[0_10px_24px_-18px_rgba(0,0,0,0.9)] transition-[border-color,box-shadow] duration-200 group-hover:border-[#47da7e] group-hover:shadow-[0_0_0_1px_rgba(71,218,126,0.28),0_16px_32px_-16px_rgba(71,218,126,0.4)]"
            style={hrisMono}
          >
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-b border-[#1e2d21] px-2.5 py-2 sm:px-3">
              <span
                aria-hidden="true"
                className="flex shrink-0 items-center gap-1.5"
              >
                <span className="size-2.5 rounded-full bg-[#f14d4c] sm:size-3" />
                <span className="size-2.5 rounded-full bg-[#f0bb3b] sm:size-3" />
                <span className="size-2.5 rounded-full bg-[#47da7e] sm:size-3" />
              </span>
              <h3 className="text-[12px] font-semibold leading-tight text-[#47da7e] sm:text-[13px]">
                HRIS Filesystem CLI
              </h3>
              <span className="hidden min-w-0 truncate text-[10px] leading-none text-[#708774] xl:inline">
                acme@hris:/
              </span>
              <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded border border-[#1e2d21] bg-[#0b0f0c] px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.1em] text-[#47da7e] max-[359px]:gap-0 max-[359px]:px-1 max-[359px]:text-[8px] max-[359px]:tracking-normal sm:px-2 sm:text-[10px]">
                <span
                  aria-hidden="true"
                  className="size-1.5 bg-[#47da7e] max-[359px]:hidden"
                />
                In Development
              </span>
            </div>

            <div className="flex flex-1 flex-col p-3 sm:p-4">
              <div className="flex flex-1 flex-col gap-3 sm:gap-3.5">
                <p className="text-[10px] leading-none text-[#708774] sm:text-[11px]">
                  v0.1 — synthetic data for Acme Corporation
                </p>
                <p className="text-xs leading-relaxed text-pretty text-[#c8f7d4]/80 sm:text-sm">
                  A simulated HR information system that allows developers to
                  retrieve and navigate synthetic employee datasets (with
                  selectable dataset sizes) using Linux-inspired terminal
                  commands and filesystem paths.
                </p>

                <div
                  aria-hidden="true"
                  className="mt-auto flex min-h-[58px] flex-col justify-center overflow-hidden rounded-lg border border-[#1e2d21] bg-[#070b08] px-2 py-2 text-[10px] leading-[1.55] sm:min-h-[72px] sm:px-3 sm:py-2.5 sm:text-[11px]"
                >
                  <div className="xl:hidden">
                    <p className="truncate">
                      <span className="font-semibold text-[#47da7e]">hris</span>
                      <span className="text-[#c8f7d4]/70">:/$ </span>
                      <span>ls</span>
                    </p>
                    <p className="truncate text-[#6fd6cf]">departments/</p>
                    <p className="truncate text-[#6fd6cf]">employees/</p>
                  </div>
                  <div className="hidden xl:block">
                    <p className="truncate">
                      <span className="font-semibold text-[#47da7e]">hris</span>
                      <span className="text-[#c8f7d4]/70">:</span>
                      <span className="font-semibold text-[#6fd6cf]">
                        /organizations/acme-corp
                      </span>
                      <span className="text-[#c8f7d4]/70">$ </span>
                      <span>cat E1001/profile</span>
                    </p>
                    <p className="truncate">
                      <span className="text-[#e6c15a]">employee_id</span>
                      <span className="whitespace-pre">  E1001</span>
                    </p>
                    <p className="truncate">
                      <span className="text-[#e6c15a]">job_title</span>
                      <span className="whitespace-pre">
                        {"    "}Software Engineer
                      </span>
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center gap-1.5 rounded-md border border-[#1e2d21] bg-[#111a13] px-2.5 py-1.5 text-xs text-[#c8f7d4] transition-colors group-hover:border-[#47da7e] group-hover:bg-[#47da7e] group-hover:text-[#0b0f0c] sm:px-3 sm:py-2 sm:text-sm">
                  <span
                    aria-hidden="true"
                    className="font-semibold text-[#47da7e] group-hover:text-[#0b0f0c]"
                  >
                    $
                  </span>
                  open
                  <span
                    aria-hidden="true"
                    className="inline-block h-3.5 w-1.5 bg-[#47da7e] motion-safe:animate-pulse group-hover:bg-[#0b0f0c] sm:h-4 sm:w-2"
                  />
                </span>
              </div>
            </div>

            <span className="sr-only">(opens in a new tab)</span>
          </div>
        </a>
      </li>
    </ul>
  );
}
