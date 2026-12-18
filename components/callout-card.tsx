type CalloutCardProps = {
  kicker: string;
  title: string;
  inverted?: boolean;
  headingId: string;
  children: React.ReactNode;
};

export function CalloutCard({
  kicker,
  title,
  inverted = false,
  headingId,
  children,
}: CalloutCardProps) {
  const surface = inverted
    ? "bg-foreground text-background"
    : "bg-background text-foreground";

  return (
    <section
      aria-labelledby={headingId}
      className={`relative isolate flex flex-col gap-3 overflow-hidden rounded-2xl border-2 border-foreground p-3 shadow-pop-sm sm:gap-5 sm:rounded-3xl sm:p-6 sm:shadow-pop ${surface}`}
    >
      <div
        aria-hidden="true"
        className={`halftone halftone-fade pointer-events-none absolute inset-y-0 right-0 -z-10 w-2/3 ${
          inverted ? "text-charcoal" : "text-line"
        }`}
      />
      <header className="flex flex-col gap-1">
        <p
          className={`text-[10px] font-semibold uppercase tracking-[0.2em] sm:text-xs ${
            inverted ? "text-line" : "text-muted"
          }`}
        >
          {kicker}
        </p>
        <h2
          id={headingId}
          className="font-display text-xl uppercase leading-none text-balance sm:text-4xl"
        >
          {title}
        </h2>
      </header>
      {children}
    </section>
  );
}
