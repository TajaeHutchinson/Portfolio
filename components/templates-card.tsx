import Image from "next/image";
import { CalloutCard } from "@/components/callout-card";

const tagTones = {
  blue: "bg-[#d3e5ef] text-[#1f3b52]",
  purple: "bg-[#e6e0f5] text-[#35245c]",
  orange: "bg-[#fadec9] text-[#5a3216]",
  green: "bg-[#dbeddb] text-[#1f4a2c]",
} as const;

type TagTone = keyof typeof tagTones;

type TemplateItem = {
  name: string;
  price: string;
  paid?: boolean;
  description: string;
  href: string;
  linkLabel: string;
  cover: string;
  tags: { label: string; tone: TagTone }[];
};

const templates: TemplateItem[] = [
  {
    name: "AI DevOps Tracker: Lite (v2.1)",
    price: "Free",
    description:
      "A downloadable project management template for organizing AI-assisted development, tracking tasks, and coordinating technical work.",
    href: "https://www.notion.com/templates/ai-dev-ops-tracker-lite",
    linkLabel: "View Listing",
    cover: "/images/templates/ai-dev-ops-lite.webp",
    tags: [
      { label: "Build (Master)", tone: "blue" },
      { label: "Prompts", tone: "purple" },
    ],
  },
  {
    name: "Creative Digital Release Tracker",
    price: "Free",
    description:
      "A downloadable planning tool for organizing creative projects, coordinating release activities, and tracking deliverables.",
    href: "https://www.notion.com/templates/creative-digital-release-tracker",
    linkLabel: "View Listing",
    cover: "/images/templates/creative-release-tracker.webp",
    tags: [
      { label: "Status Board", tone: "purple" },
      { label: "Campaign Timeline", tone: "blue" },
    ],
  },
  {
    name: "AI Archetype DevOps System: PRO (v3.0)",
    price: "$25",
    paid: true,
    description:
      "An advanced workflow management template for structuring AI-assisted development operations, project execution, and technical processes.",
    href: "https://www.notion.com/templates/ai-archetype-devops-system-pro",
    linkLabel: "View Listing",
    cover: "/images/templates/ai-archetype-pro.webp",
    tags: [
      { label: "Archetypes", tone: "purple" },
      { label: "Prompt Health", tone: "orange" },
    ],
  },
  {
    name: "Music Production Release/Metadata Tracker",
    price: "Free",
    description:
      "A downloadable tracking tool for organizing music production details, managing release information, and maintaining structured metadata.",
    href: "https://www.notion.com/templates/music-production-release-metadata-tracker",
    linkLabel: "View Listing",
    cover: "/images/templates/music-metadata-tracker.webp",
    tags: [
      { label: "Song Log", tone: "blue" },
      { label: "Release Calendar", tone: "green" },
    ],
  },
];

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

function TableViewIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="2.5" width="12" height="11" rx="1.5" />
      <path d="M2 6h12M6.5 6v7.5" />
    </svg>
  );
}

function CoverBand() {
  return (
    <div
      aria-hidden="true"
      className="grid h-9 grid-cols-4 gap-px overflow-hidden bg-[#d9d0bc] sm:h-14"
    >
      {templates.map((template) => (
        <div key={template.cover} className="relative bg-[#e8e1d1]">
          <Image
            src={template.cover}
            alt=""
            fill
            sizes="(min-width: 640px) 120px, 34px"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

function CreatorBar() {
  return (
    <div className="relative flex items-end gap-2 px-2.5 pb-2.5 sm:gap-2.5 sm:px-3.5 sm:pb-3">
      <Image
        src="/images/templates/creator-avatar.webp"
        alt=""
        width={96}
        height={96}
        className="-mt-3 size-7 shrink-0 rounded-full border-2 border-[#f4efe2] object-cover shadow-[0_2px_5px_rgba(0,0,0,0.18)] sm:-mt-5 sm:size-10"
      />
      <div className="min-w-0 flex-1 pb-0.5">
        <p className="text-[11px] font-semibold leading-[1.15] tracking-[-0.01em] text-[#2e2a23] sm:truncate sm:text-[13px] sm:leading-tight">
          Tajae Y. Hutchinson
        </p>
        <p className="text-[9px] leading-[1.2] text-[#635d51] sm:truncate sm:text-[10px]">
          Notion Marketplace
          <span className="hidden sm:inline"> · {templates.length} templates</span>
        </p>
      </div>
    </div>
  );
}

function ViewBar() {
  return (
    <div className="flex items-center border-y border-[#e2dac7] bg-[#ede6d6] px-1.5 sm:px-2.5">
      <span className="flex items-center gap-1.5 border-b-2 border-[#2e2a23] px-1.5 py-1.5 text-[9px] font-semibold leading-none text-[#2e2a23] sm:gap-2 sm:px-2 sm:py-2 sm:text-[11px]">
        <TableViewIcon className="size-3 sm:size-3.5" />
        All Templates
        <span className="rounded-[3px] bg-[#2e2a23]/10 px-1 py-0.5 text-[8px] font-medium leading-none sm:text-[10px]">
          {templates.length}
        </span>
      </span>
    </div>
  );
}

function TemplateRow({ template }: { template: TemplateItem }) {
  const priceTone = template.paid
    ? "bg-[#fdecc8] text-[#5c3b0d]"
    : "bg-[#d8eddb] text-[#1f4a2c]";

  return (
    <li>
      <a
        href={template.href}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col gap-2 px-2 py-2.5 transition-colors hover:bg-[#2e2a23]/[0.055] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#235f94] sm:flex-row sm:gap-3 sm:px-3.5 sm:py-3"
      >
        <span className="relative hidden h-10 w-14 shrink-0 overflow-hidden rounded-[4px] border border-[#cfc5b0] bg-[#e8e1d1] sm:block">
          <Image
            src={template.cover}
            alt=""
            fill
            sizes="56px"
            className="object-cover"
          />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-col items-start gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-2">
            <span className="flex items-start gap-1.5">
              <span className="relative mt-0.5 block size-4 shrink-0 overflow-hidden rounded-[3px] border border-[#cfc5b0] bg-[#e8e1d1] sm:hidden">
                <Image
                  src={template.cover}
                  alt=""
                  fill
                  sizes="16px"
                  className="object-cover"
                />
              </span>
              <span className="text-[12px] font-semibold leading-snug tracking-[-0.01em] text-[#2e2a23] underline decoration-1 underline-offset-[3px] decoration-[#2e2a23]/35 text-balance group-hover:decoration-[#2e2a23] sm:text-[15px]">
                {template.name}
              </span>
            </span>
            <span
              className={`inline-flex shrink-0 items-baseline rounded-[3px] px-1.5 py-0.5 text-[9px] font-semibold leading-none sm:text-[10.5px] ${priceTone}`}
            >
              <span className="sr-only">Price: </span>
              {template.price}
            </span>
          </span>

          <span className="mt-1 block text-[11px] leading-relaxed text-pretty text-[#635d51] sm:text-[12.5px]">
            {template.description}
          </span>

          <span className="mt-1.5 flex flex-col gap-1.5 sm:mt-2 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <span className="flex flex-wrap items-center gap-1">
              {template.tags.map((tag) => (
                <span
                  key={tag.label}
                  className={`rounded-[3px] px-1.5 py-0.5 text-[9px] font-medium leading-none sm:text-[10px] ${tagTones[tag.tone]}`}
                >
                  {tag.label}
                </span>
              ))}
            </span>
            <span className="inline-flex w-fit items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#235f94] sm:text-[10px]">
              {template.linkLabel}
              <ArrowUpRight />
            </span>
          </span>
        </span>

        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </li>
  );
}

export function TemplatesCard() {
  return (
    <CalloutCard
      kicker="Digital Products"
      title="Downloadable Templates & Workflow Tools"
      headingId="templates-heading"
      inverted
    >
      <p className="text-xs leading-relaxed text-pretty text-background/70 sm:text-sm">
        Independently created digital products designed to help users organize
        projects, improve workflows, manage information, and coordinate
        operational activities.
      </p>

      <div className="overflow-hidden rounded-[8px] border border-[#d8cfba] bg-[#f4efe2] text-[#2e2a23] shadow-[0_12px_28px_-20px_rgba(0,0,0,0.95)]">
        <CoverBand />
        <CreatorBar />
        <ViewBar />
        <ul className="divide-y divide-[#e4ddcc]">
          {templates.map((template) => (
            <TemplateRow key={template.name} template={template} />
          ))}
        </ul>
      </div>
    </CalloutCard>
  );
}
