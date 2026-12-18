type CutShape = "a" | "b" | "c" | "d" | "e";

const cutShapes: Record<CutShape, string> = {
  a: "rounded-[1.25rem_0.75rem_1.5rem_0.9rem] sm:rounded-[2.25rem_1.25rem_2.5rem_1.5rem] -rotate-[0.6deg]",
  b: "rounded-[0.8rem_1.5rem_1rem_1.4rem] sm:rounded-[1.4rem_2.5rem_1.6rem_2.25rem] rotate-[0.5deg]",
  c: "rounded-[1.5rem_1rem_0.8rem_1.4rem] sm:rounded-[2.5rem_1.75rem_1.25rem_2.25rem] rotate-[0.7deg]",
  d: "rounded-[1rem_1.4rem_1.5rem_0.75rem] sm:rounded-[1.75rem_2.25rem_2.5rem_1.25rem] -rotate-[0.4deg]",
  e: "rounded-[1.4rem_0.9rem_1.25rem_1.5rem] sm:rounded-[2.25rem_1.5rem_2rem_2.5rem] -rotate-[0.3deg]",
};

export { cutShapes };
export type { CutShape };

type CalloutCardProps = {
  kicker: string;
  title: string;
  inverted?: boolean;
  shape?: CutShape;
  headingId: string;
  children: React.ReactNode;
};

export function CalloutCard({
  kicker,
  title,
  inverted = false,
  shape = "a",
  headingId,
  children,
}: CalloutCardProps) {
  const surface = inverted
    ? "bg-foreground text-background"
    : "bg-background text-foreground";

  return (
    <section
      aria-labelledby={headingId}
      className={`relative isolate flex flex-col gap-3 overflow-hidden border-2 border-foreground p-3 sticker sm:gap-5 sm:p-6 sm:sticker-lg ${cutShapes[shape]} ${surface}`}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/3 ${
          inverted
            ? "halftone halftone-fade text-muted opacity-50"
            : "halftone halftone-fade text-line"
        }`}
      />
      <div
        aria-hidden="true"
        className={`stipple halftone-fade-up pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/3 ${
          inverted ? "text-charcoal" : "text-line"
        }`}
      />
      <header className="flex flex-col gap-1.5">
        <p
          className={`inline-flex self-start rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.2em] sm:text-xs ${
            inverted
              ? "border-background text-background"
              : "border-foreground text-foreground"
          }`}
        >
          {kicker}
        </p>
        <h2
          id={headingId}
          className="font-display text-xl uppercase leading-[0.95] text-balance sm:text-4xl"
        >
          {title}
        </h2>
      </header>
      {children}
    </section>
  );
}
