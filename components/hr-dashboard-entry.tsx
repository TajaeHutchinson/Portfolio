import type { ListItem } from "@/components/item-list";
import {
  CompletedBadge,
  EntryOpenLink,
  EntryTitle,
  SheetsIcon,
} from "@/components/google-entry-bits";

type KpiTile = {
  label: string;
  value: string;
  delta: string;
  tone: "up" | "down";
};

const kpis: KpiTile[] = [
  { label: "Turnover Rate", value: "20.00%", delta: "↑ 100%", tone: "up" },
  { label: "Time-to-Hire", value: "37.11", delta: "↓ 22.04%", tone: "down" },
  { label: "Engagement", value: "56.67", delta: "↑ 1.19%", tone: "down" },
];

function KpiCard({ tile }: { tile: KpiTile }) {
  const deltaTone =
    tile.tone === "up" ? "text-[#d93025]" : "text-[#188038]";

  return (
    <span className="flex min-w-0 flex-col gap-1 rounded-[3px] border border-[#dadce0] bg-white px-1.5 py-1 sm:gap-1.5 sm:px-2 sm:py-1.5">
      <span className="whitespace-nowrap text-[8px] leading-none text-[#5f6368] sm:text-[9px]">
        {tile.label}
      </span>
      <span className="flex items-baseline gap-1 whitespace-nowrap sm:flex-col sm:items-start sm:gap-1">
        <span className="text-[10px] font-medium leading-none tracking-[-0.02em] text-[#202124] sm:text-[15px]">
          {tile.value}
        </span>
        <span
          className={`text-[7.5px] font-semibold leading-none sm:text-[8.5px] ${deltaTone}`}
        >
          {tile.delta}
        </span>
      </span>
    </span>
  );
}

function TurnoverLineChart() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className="h-7 w-full sm:h-14"
      fill="none"
    >
      <path
        d="M8 10h88M8 20h88M8 30h88"
        stroke="#e8eaed"
        strokeWidth="0.6"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M8 6v28h88"
        stroke="#dadce0"
        strokeWidth="0.9"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M10 29h24l15-16h19l16 1h16"
        stroke="#4285f4"
        strokeWidth="1.8"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function EngagementBarChart() {
  const bars = [
    { x: 17, h: 24 },
    { x: 39, h: 31 },
    { x: 61, h: 21 },
    { x: 83, h: 28 },
  ];

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      className="h-7 w-full sm:h-14"
      fill="none"
    >
      <path
        d="M8 12h88M8 24h88"
        stroke="#e8eaed"
        strokeWidth="0.6"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M8 36h88"
        stroke="#dadce0"
        strokeWidth="0.9"
        vectorEffect="non-scaling-stroke"
      />
      {bars.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={36 - bar.h}
          width="10"
          height={bar.h}
          rx="1"
          fill="#ea4335"
        />
      ))}
    </svg>
  );
}

export function HrDashboardEntry({ item }: { item: ListItem }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:py-4"
    >
      <span className="relative block overflow-hidden rounded-[10px] border-2 border-foreground bg-white text-[#202124] shadow-[3px_3px_0_0_var(--foreground)] transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[4px_4px_0_0_var(--foreground)]">
        <span className="flex items-center gap-2 border-b border-[#e0e3e7] bg-white px-2 py-1.5 sm:px-3 sm:py-2">
          <SheetsIcon className="size-4 shrink-0 sm:size-5" />
          <span className="hidden items-center rounded-full bg-[#e8f0fe] px-1.5 py-0.5 text-[8px] font-medium leading-none text-[#1967d2] sm:inline-flex sm:text-[9px]">
            View only
          </span>
        </span>

        <span className="block px-2 pb-2.5 pt-2 sm:px-3.5 sm:pb-3.5 sm:pt-3">
          <span className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
            <EntryTitle className="text-[#202124] decoration-[#202124]/35 group-hover:decoration-[#202124]">
              {item.name}
            </EntryTitle>
            <CompletedBadge />
          </span>

          <span className="mt-1.5 block text-xs leading-relaxed text-pretty text-[#5f6368] sm:mt-2 sm:text-sm">
            {item.description}
          </span>

          <span
            aria-hidden="true"
            className="mt-2 block rounded-[4px] border border-[#dadce0] bg-white bg-[linear-gradient(to_right,#eef1f4_1px,transparent_1px),linear-gradient(to_bottom,#eef1f4_1px,transparent_1px)] bg-[size:14px_14px] p-1.5 sm:mt-3 sm:p-2"
          >
            <span className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:gap-1.5">
              {kpis.map((tile) => (
                <KpiCard key={tile.label} tile={tile} />
              ))}
            </span>

            <span className="mt-1 grid grid-cols-2 gap-1 sm:mt-1.5 sm:gap-1.5">
              <span className="rounded-[3px] border border-[#dadce0] bg-white px-1.5 pb-1 pt-1.5 sm:px-2 sm:pb-1.5 sm:pt-2">
                <span className="mb-1 hidden text-[8px] leading-none text-[#5f6368] sm:block">
                  Turnover Rate vs. Month
                </span>
                <TurnoverLineChart />
              </span>
              <span className="rounded-[3px] border border-[#dadce0] bg-white px-1.5 pb-1 pt-1.5 sm:px-2 sm:pb-1.5 sm:pt-2">
                <span className="mb-1 hidden text-[8px] leading-none text-[#5f6368] sm:block">
                  Avg Engagement
                </span>
                <EngagementBarChart />
              </span>
            </span>
          </span>
        </span>

        <span className="flex items-stretch gap-1.5 border-t border-[#dadce0] bg-[#f8fafd] px-1.5 sm:gap-3 sm:px-3">
          <EntryOpenLink
            label={item.linkLabel ?? "Open"}
            className="py-1.5 sm:py-2"
          />
          <span aria-hidden="true" className="my-1.5 w-px bg-[#dadce0]" />
          <span
            aria-hidden="true"
            className="flex items-stretch gap-2 sm:gap-3"
          >
            <span className="hidden items-center py-1.5 text-[9px] leading-none text-[#5f6368] sm:inline-flex">
              Workforce Dataset
            </span>
            <span className="relative flex items-center py-1.5 text-[8px] font-semibold leading-none text-[#1a73e8] sm:text-[9.5px]">
              KPI Metrics
              <span className="absolute inset-x-0 bottom-0 h-[2px] bg-[#1a73e8]" />
            </span>
          </span>
        </span>
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
