import Image from "next/image";
import { DieCutFrame } from "@/components/die-cut-frame";

function PortraitSticker() {
  return (
    <figure className="w-full max-w-64 justify-self-center">
      <Image
        src="/images/portrait-sticker.png"
        alt="Black-and-white portrait, smiling, printed on a round peeling sticker"
        width={524}
        height={537}
        priority
        sizes="(min-width: 1024px) 256px, 40vw"
        className="h-auto w-full -rotate-3 drop-shadow-[6px_8px_0_rgba(0,0,0,0.65)]"
      />
    </figure>
  );
}

function AboutCallout() {
  return (
    <DieCutFrame>
      <section
        aria-labelledby="about-heading"
        className="flex flex-col gap-3 p-3 sm:gap-6 sm:p-9"
      >
        <div
          aria-hidden="true"
          className="halftone halftone-corner pointer-events-none absolute right-0 top-0 -z-10 size-48 text-line sm:size-96"
        />
        <h2
          id="about-heading"
          className="self-start bg-foreground px-2 py-1 font-display text-base uppercase leading-none tracking-[0.04em] text-background sm:px-3 sm:py-1.5 sm:text-2xl"
        >
          About Me
        </h2>
        <p className="text-sm leading-relaxed text-charcoal text-pretty sm:text-lg sm:leading-relaxed">
          Hi, I'm Tajae.

          **Areas of Experience**

          1. **People & Business Operations** — Talent coordination, recruitment operations, employee lifecycle processes, and People Ops.
          2. **Systems & Process Improvement** — ATS configuration, workflow design, process standardization, user experience, and troubleshooting.
          3. **Technical Projects & Development** — API integrations, database modeling, SaaS development, and application architecture.

          **Highlighted Projects**
          
          - **Cadence:** SaaS development, music metadata management, and database architecture.
          - **HR Portfolio:** HR systems implementation, process standardization, and workforce analytics.
          - **Music Production Release/Metadata Tracker:** A music workflow and metadata management project management database.
        </p>
      </section>
    </DieCutFrame>
  );
}

export function Introduction() {
  return (
    <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,5fr)] items-start gap-4 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
      <PortraitSticker />
      <AboutCallout />
    </div>
  );
}
