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
    ? "border-dashed border-background text-background"
    : "border-dashed border-foreground text-foreground";

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider sm:text-xs ${
        deployed ? filled : outlined
      }`}
    >
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${
          deployed
            ? inverted
              ? "bg-foreground"
              : "bg-background"
            : inverted
              ? "bg-background"
              : "bg-foreground"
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
      className={`flex flex-col border-t-2 ${
        inverted ? "border-background" : "border-foreground"
      }`}
    >
      {items.map((item) => (
        <li
          key={item.name}
          className={`flex flex-col items-start gap-1.5 border-b py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:py-3.5 ${
            inverted ? "border-charcoal" : "border-line"
          }`}
        >
          <span className="text-sm font-semibold leading-snug sm:text-lg">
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
