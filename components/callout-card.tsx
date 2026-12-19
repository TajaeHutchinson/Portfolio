import { DieCutFrame } from "@/components/die-cut-frame";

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
  return (
    <DieCutFrame inverted={inverted}>
      <section
        aria-labelledby={headingId}
        className="flex flex-col gap-3 p-3 sm:gap-6 sm:p-7"
      >
        <div
          aria-hidden="true"
          className={`halftone halftone-corner pointer-events-none absolute right-0 top-0 -z-10 size-40 sm:size-72 ${
            inverted ? "text-muted opacity-25" : "text-line"
          }`}
        />
        <header className="flex flex-col gap-2 sm:gap-3">
          <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.28em] sm:gap-3 sm:text-[11px]">
            <span>{kicker}</span>
            <span
              aria-hidden="true"
              className={`h-px flex-1 ${inverted ? "bg-background/30" : "bg-foreground/25"}`}
            />
          </p>
          <h2
            id={headingId}
            className="font-display text-xl uppercase leading-[0.92] tracking-[0.01em] text-balance sm:text-[2.75rem]"
          >
            {title}
          </h2>
        </header>
        {children}
      </section>
    </DieCutFrame>
  );
}
