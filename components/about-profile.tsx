"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AboutExperience } from "@/components/about-experience";
import { AboutVisitorMonitor } from "@/components/about-visitor-monitor";
import { DieCutFrame } from "@/components/die-cut-frame";
import { ScrollProgress } from "@/components/motion-primitives/scroll-progress";

const SECTIONS = [
  { id: "about-profile", index: "01", nav: "Profile" },
  { id: "about-experience", index: "02", nav: "Areas" },
  { id: "about-monitor", index: "03", nav: "Monitor" },
] as const;

const DOMAINS = [
  "People Operations",
  "HR Technology",
  "Systems & Process",
  "Technical Development",
];

const SCROLL_SPRING = {
  stiffness: 260,
  damping: 32,
  mass: 0.4,
};

function SectionHeading({
  id,
  index,
  title,
  meta,
}: {
  id: string;
  index: string;
  title: string;
  meta: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <h3
        id={id}
        className="flex items-baseline gap-1.5 font-display uppercase leading-none"
      >
        <span className="inline-flex items-center gap-1 bg-foreground px-1.5 py-0.5 font-sans text-[8px] font-semibold tracking-[0.14em] text-background sm:px-2 sm:py-1 sm:text-[10px]">
          {index}
          <span aria-hidden="true" className="opacity-60">
            /
          </span>
        </span>
        <span className="text-[13px] tracking-[0.02em] sm:text-xl">
          {title}
        </span>
      </h3>
      <span aria-hidden="true" className="h-px flex-1 bg-foreground/25" />
      <span className="hidden text-[8px] font-semibold uppercase tracking-[0.2em] text-foreground/45 sm:inline sm:text-[9px]">
        {meta}
      </span>
    </div>
  );
}

export function AboutProfile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeSection, setActiveSection] = useState(0);

  function handleScroll() {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    if (
      container.scrollTop + container.clientHeight >=
      container.scrollHeight - 2
    ) {
      setActiveSection(SECTIONS.length - 1);
      return;
    }

    const containerTop = container.getBoundingClientRect().top;
    const threshold = container.scrollTop + 24;
    let currentSection = 0;

    sectionRefs.current.forEach((node, index) => {
      if (!node) {
        return;
      }

      const nodeTop =
        node.getBoundingClientRect().top -
        containerTop +
        container.scrollTop;

      if (nodeTop <= threshold) {
        currentSection = index;
      }
    });

    setActiveSection((current) =>
      current === currentSection ? current : currentSection,
    );
  }

  function scrollToSection(index: number) {
    const container = containerRef.current;
    const section = sectionRefs.current[index];

    if (!container || !section) {
      return;
    }

    const top =
      index === 0
        ? 0
        : section.getBoundingClientRect().top -
          container.getBoundingClientRect().top +
          container.scrollTop;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    container.scrollTo({
      top,
      behavior: reduceMotion ? "auto" : "smooth",
    });
    setActiveSection(index);
  }

  return (
    <DieCutFrame innerClassName="flex h-[560px] flex-col bg-background text-foreground sm:h-[580px] lg:h-[600px]">
      <section
        aria-labelledby="about-heading"
        className="flex h-full min-h-0 flex-col"
      >
        <header className="relative z-20 shrink-0 border-b-2 border-foreground bg-background">
          <div className="flex items-center justify-between gap-2 px-3 pb-2.5 pt-3 sm:gap-4 sm:px-5 sm:pb-3 sm:pt-4">
            <h2
              id="about-heading"
              className="shrink-0 bg-foreground px-2 py-1 font-display text-base uppercase leading-none tracking-[0.04em] text-background sm:px-3 sm:py-1.5 sm:text-2xl"
            >
              ABOUT.ME
            </h2>
            <div className="min-w-0 text-right font-sans text-[6.5px] font-semibold uppercase leading-[1.55] tracking-[0.08em] sm:text-[9px] sm:tracking-[0.2em]">
              <p className="truncate text-foreground">Tajae Hutchinson</p>
              <p className="truncate text-foreground/55">File No. TH—001</p>
            </div>
          </div>

          <nav aria-label="About Me sections" className="border-t border-foreground/20">
            <ul className="flex divide-x divide-foreground/15">
              {SECTIONS.map((section, index) => {
                const active = activeSection === index;

                return (
                  <li key={section.id} className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => scrollToSection(index)}
                      aria-current={active ? "location" : undefined}
                      aria-controls={section.id}
                      className={`flex min-h-8 w-full items-center justify-center gap-0.5 px-0.5 py-1.5 text-[7px] font-semibold uppercase leading-none tracking-[0.06em] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-3px] motion-reduce:transition-none sm:min-h-9 sm:gap-1.5 sm:px-2 sm:py-2 sm:text-[9.5px] sm:tracking-[0.16em] ${
                        active
                          ? "bg-foreground text-background focus-visible:outline-background"
                          : "text-foreground/65 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-foreground"
                      }`}
                    >
                      <span className="tabular-nums">{section.index}</span>
                      <span aria-hidden="true" className="opacity-50">
                        /
                      </span>
                      <span className="truncate">{section.nav}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </header>

        <div className="relative min-h-0 flex-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[3px] bg-line"
          >
            <ScrollProgress
              containerRef={containerRef}
              offset={["start start", "end end"]}
              springOptions={SCROLL_SPRING}
              className="h-full bg-foreground"
            />
          </div>

          <div
            ref={containerRef}
            onScroll={handleScroll}
            role="region"
            aria-label="About Me file contents"
            tabIndex={0}
            className="relative h-full overflow-y-auto overflow-x-hidden [scrollbar-color:var(--foreground)_var(--line)] [scrollbar-width:thin] focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-foreground [&::-webkit-scrollbar-thumb]:border-2 [&::-webkit-scrollbar-thumb]:border-solid [&::-webkit-scrollbar-thumb]:border-background [&::-webkit-scrollbar-thumb]:bg-foreground [&::-webkit-scrollbar-track]:bg-line/60 [&::-webkit-scrollbar]:w-2"
          >
            <div
              aria-hidden="true"
              className="halftone halftone-corner pointer-events-none absolute right-0 top-0 z-0 size-56 text-line sm:size-72"
            />

            <div className="relative z-10">
              <section
                id="about-profile"
                ref={(node) => {
                  sectionRefs.current[0] = node;
                }}
                aria-labelledby="about-profile-heading"
                className="px-3 py-4 sm:px-5 sm:py-5"
              >
                <SectionHeading
                  id="about-profile-heading"
                  index="01"
                  title="Profile"
                  meta="Identity record"
                />

                <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-[minmax(0,1fr)_168px] sm:items-start sm:gap-5">
                  <div className="flex min-w-0 flex-col gap-2 sm:gap-2.5">
                    <p className="font-display text-[1.4rem] uppercase leading-[0.94] tracking-[-0.01em] text-balance sm:text-[2rem]">
                      HR systems, built end to end.
                    </p>
                    <p className="text-[13px] leading-relaxed text-charcoal text-pretty sm:text-sm">
                      {
                        "Hi, I'm Tajae. I work where People Operations, HR technology, and technical development meet — turning manual processes into documented workflows and working tools."
                      }
                    </p>
                  </div>

                  <aside
                    aria-label="Profile record"
                    className="flex min-w-0 flex-col items-stretch gap-2 border-2 border-foreground bg-background p-2 shadow-[4px_4px_0_var(--foreground)] sm:gap-2.5 sm:p-2.5"
                  >
                    <div className="relative h-20 w-full overflow-hidden border border-foreground bg-line sm:h-[88px]">
                      <Image
                        src="/images/portrait-sticker.png"
                        alt=""
                        fill
                        loading="eager"
                        sizes="(min-width: 640px) 150px, 146px"
                        className="scale-[1.8] object-cover object-[50%_46%] grayscale contrast-110"
                      />
                      <span className="absolute bottom-0 left-0 bg-foreground px-1 py-0.5 font-sans text-[6px] font-semibold uppercase leading-none tracking-[0.14em] text-background sm:text-[7px]">
                        ID / TH—001
                      </span>
                    </div>

                    <dl className="flex min-w-0 flex-col gap-1 font-sans text-[7.5px] font-semibold uppercase leading-tight tracking-[0.08em] sm:gap-1.5 sm:text-[8px]">
                      <div className="flex items-start justify-between gap-2 border-b border-foreground/15 pb-1">
                        <dt className="shrink-0 text-foreground/45">File</dt>
                        <dd className="min-w-0 text-right tabular-nums">TH—001</dd>
                      </div>
                      <div className="flex items-start justify-between gap-2 border-b border-foreground/15 pb-1">
                        <dt className="shrink-0 text-foreground/45">Practice</dt>
                        <dd className="min-w-0 text-right">HR Systems / Ops</dd>
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <dt className="shrink-0 text-foreground/45">Method</dt>
                        <dd className="min-w-0 text-right">Document → Build</dd>
                      </div>
                    </dl>
                  </aside>
                </div>

                <ul
                  aria-label="Core disciplines"
                  className="mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-y border-foreground/20 py-2 sm:mt-4 sm:gap-x-4 sm:py-2.5"
                >
                  {DOMAINS.map((domain) => (
                    <li
                      key={domain}
                      className="flex items-center gap-1.5 text-[8px] font-semibold uppercase leading-none tracking-[0.14em] text-foreground/75 sm:text-[9.5px]"
                    >
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 bg-foreground"
                      />
                      {domain}
                    </li>
                  ))}
                </ul>
              </section>

              <section
                id="about-experience"
                ref={(node) => {
                  sectionRefs.current[1] = node;
                }}
                aria-labelledby="about-experience-heading"
                className="border-t border-foreground/20 px-3 py-4 sm:px-5 sm:py-5"
              >
                <SectionHeading
                  id="about-experience-heading"
                  index="02"
                  title="Areas of Experience"
                  meta="Capabilities"
                />
                <AboutExperience />
              </section>

              <section
                id="about-monitor"
                ref={(node) => {
                  sectionRefs.current[2] = node;
                }}
                aria-labelledby="about-monitor-heading"
                className="border-t border-foreground/20 px-3 py-4 sm:px-5 sm:py-5"
              >
                <SectionHeading
                  id="about-monitor-heading"
                  index="03"
                  title="Visitor Monitor"
                  meta="Live record"
                />
                <AboutVisitorMonitor />
              </section>
            </div>
          </div>
        </div>
      </section>
    </DieCutFrame>
  );
}
