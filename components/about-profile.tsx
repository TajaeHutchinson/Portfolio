"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { AboutExperience } from "@/components/about-experience";
import { AboutVisitorMonitor } from "@/components/about-visitor-monitor";
import { DieCutFrame } from "@/components/die-cut-frame";
import { ScrollProgress } from "@/components/motion-primitives/scroll-progress";
import type { ReactNode } from "react";
import { TextEffectWithExit } from "@/components/motion-primitives/text-effect-with-exit";

const SECTIONS = [
  { id: "about-profile", index: "01", nav: "Profile" },
  { id: "about-experience", index: "02", nav: "Areas" },
  { id: "about-monitor", index: "03", nav: "Monitor" },
] as const;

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
  title: ReactNode;
  meta?: string;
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
      {meta ? (
        <span className="hidden text-[8px] font-semibold uppercase tracking-[0.2em] text-foreground/45 sm:inline sm:text-[9px]">
          {meta}
        </span>
      ) : null}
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
            {/* Min sizes reserve room for the longest rotating title so the badge stays steady through its exit gap. */}
            <h2
              id="about-heading"
              className="min-h-[17px] min-w-[124px] shrink-0 bg-foreground px-1.5 py-1 font-display text-[9px] uppercase leading-none tracking-[0.02em] text-background sm:min-h-[25px] sm:min-w-[192px] sm:px-3 sm:py-1.5 sm:text-[13px] sm:tracking-[0.04em] md:min-h-[32px] md:min-w-[283px] md:text-xl lg:min-h-[36px] lg:min-w-[334px] lg:text-2xl"
            >
              <span className="sr-only">About Me</span>
              <span aria-hidden="true" className="flex">
                <TextEffectWithExit />
              </span>
            </h2>
            <div className="hidden min-w-0 text-right font-sans text-[6.5px] font-semibold uppercase leading-[1.55] tracking-[0.08em] min-[390px]:block sm:text-[9px] sm:tracking-[0.2em]">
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
                  title="About Me"
                />

                <div className="mt-3 flex flex-col gap-3 sm:mt-4 sm:grid sm:grid-cols-[minmax(0,1fr)_128px] sm:items-center sm:gap-5 lg:grid-cols-[minmax(0,1fr)_176px]">
                  <p className="text-[13px] leading-relaxed text-charcoal text-pretty sm:text-sm lg:text-[15px]">
                    {
                      "Hi, I'm Tajae. Big fan of HR/Recruitment operations and systems. Workflow and HRIS nerd. Even bigger nerd for operating systems. Currently building tools that bridge those worlds together."
                    }
                  </p>

                  <Image
                    src="/images/portrait-sticker.png"
                    alt="Black-and-white portrait of Tajae smiling, printed on a round peeling sticker"
                    width={524}
                    height={537}
                    sizes="(min-width: 1024px) 176px, 128px"
                    className="h-auto w-32 self-end sm:w-full"
                  />
                </div>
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
