import Image from "next/image";
import { DieCutFrame } from "@/components/die-cut-frame";

const cadenceUrl = "https://www.cadencemetadata.com";

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-3.5"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

export function CadenceCard() {
  return (
    <DieCutFrame
      outlineClassName="bg-[#5bc8e8]"
      shadowClassName="drop-shadow-[6px_6px_0_#1f6549] sm:drop-shadow-[12px_12px_0_#1f6549]"
      surfaceClassName="bg-[#0b3b2e] text-white"
      innerClassName="bg-[radial-gradient(circle_at_88%_8%,rgba(91,200,232,0.22),transparent_38%),linear-gradient(155deg,#124a38_0%,#0b3b2e_55%,#07261e_100%)]"
    >
      <section
        aria-labelledby="cadence-heading"
        className="flex flex-col gap-3 p-3 sm:gap-6 sm:p-7"
      >
        <header className="flex flex-col gap-2 sm:gap-3">
          <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-white/70 sm:gap-3 sm:text-[11px]">
            <span>SaaS Platform</span>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-[linear-gradient(90deg,rgba(158,72,224,0.9),rgba(255,176,5,0.9))]"
            />
          </p>
          <h2
            id="cadence-heading"
            className="font-sans text-xl font-bold leading-[0.95] tracking-[-0.04em] text-white text-balance sm:text-[2.25rem]"
          >
            Cadence Metadata Hub
          </h2>
        </header>

        <div className="relative h-24 overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(135deg,#5c8e62,#165f44)] sm:h-[105px]">
          <Image
            src="/images/cadence-banner.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 464px, (min-width: 640px) 40vw, 50vw"
            className="object-contain sm:object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07261e]/80 via-transparent to-transparent"
          />
          <p className="absolute bottom-2 left-3 hidden text-[10px] font-medium tracking-[-0.01em] text-white/90 sm:block sm:text-xs">
            Music metadata, organized.
          </p>
        </div>

        <a
          href={cadenceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col gap-2 rounded-lg border border-white/10 bg-black/35 p-3 transition-colors hover:border-white/20 hover:bg-black/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5bc8e8] sm:gap-3 sm:p-4"
        >
          <span className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <span className="text-sm font-semibold leading-snug tracking-tight text-white underline decoration-1 underline-offset-4 decoration-white/30 group-hover:decoration-white sm:text-lg">
              Cadence
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-emerald-300 sm:text-[11px]">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-emerald-400"
              />
              Deployed
            </span>
          </span>
          <span className="text-xs leading-relaxed text-white/70 text-pretty sm:text-sm">
            A SaaS platform for independent artists to manage music metadata,
            organize track information, and support collaborative music
            administration. Founded and architected by me.
          </span>
          <span
            className="inline-flex w-fit items-center gap-1.5 rounded-md px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_0_18px_rgba(158,72,224,0.25)] transition-[filter,transform] duration-200 group-hover:scale-[1.02] group-hover:brightness-110 sm:text-[11px]"
            style={{
              backgroundImage: "linear-gradient(135deg, #9e48e0, #c2410c)",
            }}
          >
            Open
            <ArrowUpRight />
          </span>
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </section>
    </DieCutFrame>
  );
}
