import Image from "next/image";
import type { ListItem } from "@/components/item-list";

function BookmarkIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
    >
      <path d="M4 2.25h8v11.5l-4-2.85-4 2.85z" />
    </svg>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <path
        d="M5.25 7V5.25a2.75 2.75 0 0 1 5.5 0V7"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect x="3.5" y="7" width="9" height="6.5" rx="1.75" fill="currentColor" />
    </svg>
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
      className="size-2.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:size-3"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

export function NotionDocEntry({ item }: { item: ListItem }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block py-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground sm:py-4"
    >
      <span className="relative block overflow-hidden rounded-[10px] border-2 border-foreground bg-white text-[#37352f] shadow-[3px_3px_0_0_var(--foreground)] transition-[transform,box-shadow] duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[4px_4px_0_0_var(--foreground)]">
        <span className="relative block h-16 overflow-hidden bg-[#070b18] sm:h-24">
          <Image
            src="/images/notion-docs-cover.png"
            alt=""
            fill
            sizes="(min-width: 640px) 420px, 180px"
            className="object-cover object-[center_62%]"
          />
        </span>

        <span
          aria-hidden="true"
          className="relative z-10 -mt-4 ml-3 flex size-8 items-center justify-center rounded-[6px] border border-[#e3e2e0] bg-white shadow-[0_1px_3px_rgba(15,15,15,0.14)] sm:-mt-5 sm:ml-4 sm:size-10"
        >
          <BookmarkIcon className="size-4 text-[#d44c47] sm:size-5" />
        </span>

        <span className="block px-2 pb-2 sm:px-4 sm:pb-4">
          <span className="flex items-start justify-between gap-2">
            <span className="text-[12px] font-semibold leading-snug tracking-[-0.01em] text-[#37352f] underline decoration-1 underline-offset-[3px] decoration-[#37352f]/35 text-balance group-hover:decoration-[#37352f] sm:text-lg">
              {item.name}
            </span>
            <span
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-[#9b9a97] sm:mt-1"
            >
              <LockIcon className="size-3 sm:size-3.5" />
            </span>
          </span>

          <span className="mt-2 block rounded-[6px] bg-[#e7f2fa] px-2.5 py-2 text-[11px] leading-relaxed text-pretty text-[#37352f]/85 sm:mt-2.5 sm:px-3 sm:py-2.5 sm:text-[13px]">
            {item.description}
          </span>

          <span className="mt-1.5 flex rounded-[6px] bg-[#fbe9e7] px-2 py-1.5 sm:mt-2 sm:px-2.5 sm:py-2">
            <span className="inline-flex items-center gap-1 rounded-[4px] border border-[#37352f]/15 bg-white px-1.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#37352f] shadow-[0_1px_2px_rgba(15,15,15,0.08)] transition-colors duration-200 group-hover:border-[#37352f]/35 sm:gap-1.5 sm:px-2 sm:py-1.5 sm:text-[10px]">
              {item.linkLabel ?? "Open"}
              <ArrowUpRight />
            </span>
          </span>
        </span>
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
