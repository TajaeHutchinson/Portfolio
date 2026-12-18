import { cutShapes } from "@/components/callout-card";

function PortraitSticker() {
  return (
    <figure className="flex justify-center pt-2 sm:pt-4">
      <div className="relative w-full max-w-60 -rotate-3">
        <div className="relative rounded-[1.25rem_2rem_1.5rem_2.25rem] border-2 border-foreground bg-background p-1.5 sticker sm:rounded-[2rem_2.75rem_2.25rem_3rem] sm:p-2.5 sm:sticker-lg">
          <div
            role="img"
            aria-label="Portrait placeholder"
            className="relative flex aspect-[5/6] w-full items-end justify-center overflow-hidden rounded-[0.9rem_1.5rem_1.1rem_1.75rem] border-2 border-foreground bg-charcoal sm:rounded-[1.5rem_2.1rem_1.75rem_2.4rem]"
          >
            <div aria-hidden="true" className="halftone absolute inset-0 text-muted opacity-60" />
            <div aria-hidden="true" className="relative flex w-3/5 flex-col items-center">
              <div className="aspect-square w-3/5 rounded-full bg-line" />
              <div className="-mt-1 aspect-[2/1] w-full rounded-t-full bg-line" />
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
}

function AboutCallout() {
  return (
    <section
      aria-labelledby="about-heading"
      className={`relative isolate flex flex-col gap-3 overflow-hidden border-2 border-foreground bg-background p-3 sticker sm:gap-5 sm:p-8 sm:sticker-lg ${cutShapes.e}`}
    >
      <div
        aria-hidden="true"
        className="halftone halftone-fade pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 text-line"
      />
      <div
        aria-hidden="true"
        className="stipple halftone-fade-up pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 text-line"
      />
      <h2
        id="about-heading"
        className="inline-flex self-start rounded-full bg-foreground px-3 py-1 font-display text-base uppercase leading-none tracking-wide text-background sm:text-2xl"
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
