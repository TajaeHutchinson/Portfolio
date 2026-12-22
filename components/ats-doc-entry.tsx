import type { ListItem } from "@/components/item-list";
import {
  CompletedBadge,
  DocTabIcon,
  DocsIcon,
  EntryOpenLink,
  EntryTitle,
} from "@/components/google-entry-bits";

const docSections = [
  "Pipeline Stages",
  "Email Templates",
  "Tagging System",
  "Interview Kits",
];

function SectionName({ index, label }: { index: number; label: string }) {
  return (
    <span className="flex items-baseline gap-1 truncate">
      <span className="font-semibold text-[#1a73e8]">{index}.</span>
      <span className="truncate">{label}</span>
    </span>
  );
}

export function AtsDocEntry({ item }: { item: ListItem }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:py-4"
    >
      <span className="relative block overflow-hidden rounded-[10px] border-2 border-foreground bg-white text-[#202124] shadow-[3px_3px_0_0_var(--foreground)] transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[4px_4px_0_0_var(--foreground)]">
        <span className="flex items-center gap-2 border-b border-[#e8eaed] bg-white px-2 py-1.5 sm:px-3 sm:py-2">
          <DocsIcon className="size-4 shrink-0 sm:size-5" />
          <span className="hidden items-center gap-1 rounded-full bg-[#e8f0fe] px-1.5 py-0.5 text-[8.5px] font-semibold leading-none text-[#1967d2] sm:inline-flex sm:text-[9.5px]">
            <DocTabIcon className="size-2.5 sm:size-3" />
            Tab 1
          </span>
        </span>

        <span className="flex gap-2 bg-[#f8fafd] p-1.5 sm:gap-2.5 sm:p-2.5">
          <span
            aria-hidden="true"
            className="hidden w-[102px] shrink-0 flex-col gap-1 lg:flex"
          >
            <span className="px-1 text-[8px] font-medium leading-none text-[#5f6368]">
              Document tabs
            </span>
            <span className="flex items-center gap-1.5 rounded-[7px] bg-[#e8f0fe] px-1.5 py-1.5 text-[9.5px] font-semibold leading-none text-[#1967d2]">
              <DocTabIcon className="size-3" />
              Tab 1
            </span>
            <span className="flex flex-col gap-1.5 pl-2 pt-0.5 text-[8.5px] leading-none text-[#5f6368]">
              {docSections.map((section, index) => (
                <SectionName
                  key={section}
                  index={index + 1}
                  label={section}
                />
              ))}
            </span>
          </span>

          <span className="min-w-0 flex-1 rounded-[2px] border border-[#dadce0] bg-white px-2 py-2 shadow-[0_1px_3px_rgba(60,64,67,0.16)] sm:px-3 sm:py-3">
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
              className="mt-2 flex flex-col gap-1 border-t border-[#e8eaed] pt-2 lg:hidden"
            >
              <span className="flex items-center gap-1 text-[8px] font-medium leading-none text-[#5f6368]">
                <DocTabIcon className="size-2.5 text-[#4285f4]" />
                Document tabs
              </span>
              <span className="flex flex-col gap-1 text-[8px] leading-none text-[#202124] sm:text-[9px]">
                {docSections.map((section, index) => (
                  <SectionName
                    key={section}
                    index={index + 1}
                    label={section}
                  />
                ))}
              </span>
            </span>

            <EntryOpenLink
              label={item.linkLabel ?? "Open"}
              className="mt-2 sm:mt-3"
            />
          </span>
        </span>
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
