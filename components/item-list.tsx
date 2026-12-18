export type ItemStatus = "Deployed" | "In Development";

export type ListItem = {
  name: string;
  status?: ItemStatus;
};

function StatusLabel({
  status,
  inverted,
}: {
  status: ItemStatus;
  inverted: boolean;
}) {
  const deployed = status === "Deployed";
  const filled = inverted
    ? "bg-background text-foreground border-background"
    : "bg-foreground text-background border-foreground";
  const outlined = inverted
    ? "border-background text-background"
    : "border-foreground text-foreground";

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] sm:px-2 sm:text-[11px] ${
        deployed ? filled : outlined
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 ${
          deployed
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

export function ItemList({
  items,
  inverted = false,
}: {
  items: ListItem[];
  inverted?: boolean;
}) {
  return (
    <ul
      className={`flex flex-col border-t-[3px] ${
        inverted ? "border-background" : "border-foreground"
      }`}
    >
      {items.map((item) => (
        <li
          key={item.name}
          className={`flex flex-col items-start gap-1.5 border-b py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-4 ${
            inverted ? "border-background/15" : "border-foreground/15"
          }`}
        >
          <span className="text-sm font-medium leading-snug tracking-tight sm:text-lg">
            {item.name}
          </span>
          {item.status ? (
            <StatusLabel status={item.status} inverted={inverted} />
          ) : null}
        </li>
      ))}
    </ul>
  );
}
