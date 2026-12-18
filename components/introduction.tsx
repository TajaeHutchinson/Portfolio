import { DieCutFrame } from "@/components/die-cut-frame";

function PortraitSticker() {
  return (
    <figure className="w-full max-w-60 justify-self-center">
      <DieCutFrame inverted innerClassName="bg-charcoal">
        <div
          role="img"
          aria-label="Portrait placeholder"
          className="relative flex aspect-[4/5] w-full items-end justify-center"
        >
          <div aria-hidden="true" className="halftone absolute inset-0 text-muted opacity-30" />
          <div aria-hidden="true" className="relative flex w-3/5 flex-col items-center">
            <div className="aspect-square w-3/5 rounded-full bg-line" />
            <div className="-mt-1 aspect-[2/1] w-full rounded-t-full bg-line" />
          </div>
        </div>
      </DieCutFrame>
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
          6+ years of experience supporting employee lifecycle operations,
          optimizing HR operations and talent systems across tech, nonprofit,
          entertainment, and marketing sectors. Deep focus in ATS/HRIS
          implementation/troubleshooting, workflow optimization, data governance,
          API integrations, and building scalable automation solutions. Founder
          and architect of Cadence Metadata Hub, a SaaS platform for music
          metadata management, applying database modeling and normalization
          principles for practice.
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
