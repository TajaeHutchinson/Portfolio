import type { ReactNode } from "react";

export type ItemStatus = "Deployed" | "In Development" | "Completed";

export type ListItem = {
  name: string;
  description: string;
  status?: ItemStatus;
  price?: string;
  href?: string;
  linkLabel?: string;
  render?: (item: ListItem) => ReactNode;
};

function PriceLabel({ price, inverted }: { price: string; inverted: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-baseline border-2 px-1.5 py-0.5 font-display text-sm uppercase leading-none tracking-wide sm:px-2 sm:text-lg ${
        inverted ? "border-background text-background" : "border-foreground text-foreground"
      }`}
    >
      <span className="sr-only">Price: </span>
      {price}
    </span>
  );
}

function StatusLabel({
  status,
  inverted,
}: {
  status: ItemStatus;
  inverted: boolean;
}) {
  const filledStatus = status !== "In Development";
  const filled = inverted
    ? "bg-background text-foreground border-background"
    : "bg-foreground text-background border-foreground";
  const outlined = inverted
    ? "border-background text-background"
    : "border-foreground text-foreground";

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] sm:px-2 sm:text-[11px] ${
        filledStatus ? filled : outlined
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 ${
          filledStatus
            ? inverted
              ? "bg-foreground"
              : "bg-background"
            : `border ${inverted ? "border-background" : "border-foreground"}`
        }`}
      />
      {status}
    </span>
  );
}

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

function ItemBody({
  item,
  inverted,
}: {
  item: ListItem;
  inverted: boolean;
}) {
  return (
    <>
      <span className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <span
          className={`text-sm font-semibold leading-snug tracking-tight sm:text-lg ${
            item.href
              ? "underline decoration-1 underline-offset-4 decoration-current/40 group-hover:decoration-current"
              : ""
          }`}
        >
          {item.name}
        </span>
        {item.status ? (
          <StatusLabel status={item.status} inverted={inverted} />
        ) : null}
        {item.price ? <PriceLabel price={item.price} inverted={inverted} /> : null}
      </span>
      <span
        className={`text-xs leading-relaxed text-pretty sm:text-sm ${
          inverted ? "text-background/70" : "text-foreground/70"
        }`}
      >
        {item.description}
      </span>
      {item.href ? (
        <span className="inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] sm:text-[11px]">
          {item.linkLabel ?? "Open"}
          <ArrowUpRight />
        </span>
      ) : (
        <span
          className={`inline-flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] sm:text-[11px] ${
            inverted ? "text-background/45" : "text-foreground/45"
          }`}
        >
          Coming Soon
        </span>
      )}
    </>
  );
}

export function ItemList({
  items,
  inverted = false,
}: {
  items: ListItem[];
  inverted?: boolean;
}) {
  const hover = inverted ? "hover:bg-background/[0.06]" : "hover:bg-foreground/[0.05]";
  const focusRing = inverted
    ? "focus-visible:outline-background"
    : "focus-visible:outline-foreground";

  return (
    <ul
      className={`flex flex-col border-t-[3px] ${
        inverted ? "border-background" : "border-foreground"
      }`}
    >
      {items.map((item) => (
        <li
          key={item.name}
          className={`border-b ${inverted ? "border-background/15" : "border-foreground/15"}`}
        >
          {item.render ? (
            item.render(item)
          ) : item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group -mx-2 flex flex-col gap-1.5 px-2 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:-mx-3 sm:gap-2 sm:px-3 sm:py-4 ${hover} ${focusRing}`}
            >
              <ItemBody item={item} inverted={inverted} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <div className="flex flex-col gap-1.5 py-3 sm:gap-2 sm:py-4">
              <ItemBody item={item} inverted={inverted} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}
