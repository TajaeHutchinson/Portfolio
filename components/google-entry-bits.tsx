export function SheetsIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <rect x="2" y="1.5" width="12" height="13" rx="2.5" fill="#0f9d58" />
      <path
        d="M5 5.5h6M5 8h6M5 10.5h6M8 5.5v5"
        stroke="#ffffff"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DocsIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <path
        d="M3.75 1.75h5.1l3.4 3.4v9.1a.75.75 0 0 1-.75.75H3.75a.75.75 0 0 1-.75-.75V2.5a.75.75 0 0 1 .75-.75Z"
        fill="#4285f4"
      />
      <path
        d="M4.75 7h6.5M4.75 9.25h6.5M4.75 11.5h4"
        stroke="#ffffff"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DocTabIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={className}
    >
      <rect x="3" y="2.5" width="10" height="11" rx="1.5" />
      <path d="M6 6h4M6 8.5h4M6 11h2.5" />
    </svg>
  );
}

export function CompletedBadge() {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 border border-foreground bg-foreground px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-background sm:px-2 sm:text-[11px]">
      <span aria-hidden="true" className="size-1.5 bg-background" />
      Completed
    </span>
  );
}

export function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      className="size-2.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-3"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

export function GoogleOpenButton({ label = "Open" }: { label?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#1a73e8] px-1.5 py-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-white shadow-[0_1px_2px_rgba(26,115,232,0.4)] transition-colors duration-200 group-hover:bg-[#1765cc] sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-[10px]">
      {label}
      <ArrowUpRight />
    </span>
  );
}

export function EntryTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`text-xs font-semibold leading-snug tracking-[-0.01em] underline decoration-1 underline-offset-[3px] text-balance sm:text-lg ${className}`}
    >
      {children}
    </span>
  );
}
