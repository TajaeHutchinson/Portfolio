"use client";

import { useRef, useState } from "react";
import {
  useReducedMotion,
  type Transition,
  type Variant,
} from "motion/react";
import { TransitionPanel } from "@/components/motion-primitives/transition-panel";

type RelatedProject = {
  name: string;
  detail: string;
  href?: string;
  external?: boolean;
};

type ExperienceArea = {
  id: string;
  code: string;
  tab: string;
  title: string;
  summary: string;
  projects: RelatedProject[];
  skills: string[];
};

const ATS_DOC_URL =
  "https://docs.google.com/document/d/1re7U8DJnUrALLIlVKDwsGrlIlbvzBKPr_jee0HcW8HA/edit?tab=t.0";
const HR_DASHBOARD_URL =
  "https://docs.google.com/spreadsheets/d/1xydb9lLC6O47qOW5De18Mi-C3c-yWlS8rjHhfU9FtLQ/edit?gid=0#gid=0";

const AREAS: ExperienceArea[] = [
  {
    id: "people-ops",
    code: "A",
    tab: "People & Business",
    title: "People & Business Operations",
    summary:
      "Talent coordination, recruitment operations, employee lifecycle processes, and People Ops.",
    projects: [
      {
        name: "HR Portfolio / Projects",
        detail:
          "HR systems implementation, process standardization, and workforce analytics.",
        href: "#hr-portfolio-heading",
      },
      {
        name: "ATS Standardization Doc",
        detail:
          "Standardized ATS processes, configuration practices, and workflow consistency.",
        href: ATS_DOC_URL,
        external: true,
      },
      {
        name: "Implementation Standardization Doc",
        detail:
          "A systems implementation SOP supported by situational examples.",
      },
    ],
    skills: [
      "Talent Coordination",
      "Recruitment Operations",
      "Employee Lifecycle",
      "People Ops",
    ],
  },
  {
    id: "systems-process",
    code: "B",
    tab: "Systems & Process",
    title: "Systems & Process Improvement",
    summary:
      "ATS configuration, workflow design, process standardization, user experience, and troubleshooting.",
    projects: [
      {
        name: "ATS Standardization Doc",
        detail:
          "ATS configuration, process consistency, and workflow documentation.",
        href: ATS_DOC_URL,
        external: true,
      },
      {
        name: "Implementation Standardization Doc",
        detail:
          "Implementation scenarios, operational considerations, and standardized approaches.",
        href: "#hr-portfolio-heading",
      },
      {
        name: "HR Dashboards",
        detail:
          "Workforce analytics and HR reporting built for practical insight.",
        href: HR_DASHBOARD_URL,
        external: true,
      },
    ],
    skills: [
      "ATS Configuration",
      "Workflow Design",
      "Process Standardization",
      "User Experience",
      "Troubleshooting",
    ],
  },
  {
    id: "technical-development",
    code: "C",
    tab: "Technical Projects",
    title: "Technical Projects & Development",
    summary:
      "API integrations, database modeling, SaaS development, and application architecture.",
    projects: [
      {
        name: "Cadence Metadata Hub",
        detail:
          "SaaS platform for music metadata management and collaborative administration.",
        href: "https://www.cadencemetadata.com",
        external: true,
      },
      {
        name: "Music Production Release/Metadata Tracker",
        detail:
          "Project management database for music production workflows and metadata.",
        href: "https://www.notion.com/templates/music-production-release-metadata-tracker",
        external: true,
      },
      {
        name: "HR Portfolio",
        detail:
          "HR systems implementation, process standardization, and workforce analytics.",
        href: "#hr-portfolio-heading",
      },
    ],
    skills: [
      "API Integrations",
      "Database Modeling",
      "SaaS Development",
      "Application Architecture",
    ],
  },
];

const PANEL_TRANSITION: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 32,
  mass: 0.6,
};

const PANEL_VARIANTS: {
  enter: Variant;
  center: Variant;
  exit: Variant;
} = {
  enter: { opacity: 0, y: 8 },
  center: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

function ArrowUpRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      className="size-2.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none sm:size-3"
    >
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      className="size-2.5 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none sm:size-3"
    >
      <path d="M8 3v10M4 9l4 4 4-4" />
    </svg>
  );
}

function ProjectRow({ project }: { project: RelatedProject }) {
  const content = (
    <>
      <span className="min-w-0">
        <span className="block text-[11px] font-semibold leading-snug tracking-[-0.01em] text-foreground sm:text-[13px]">
          {project.name}
        </span>
        <span className="mt-0.5 block text-[10px] leading-relaxed text-foreground/60 text-pretty sm:text-[11.5px]">
          {project.detail}
        </span>
      </span>
      <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[7.5px] font-semibold uppercase tracking-[0.16em] text-foreground/55 sm:text-[8.5px]">
        {project.href ? (project.external ? "Open" : "Jump") : "Listed"}
        {project.href ? project.external ? <ArrowUpRight /> : <ArrowDown /> : null}
      </span>
    </>
  );

  if (!project.href) {
    return (
      <div className="flex items-start justify-between gap-2 py-1.5 sm:py-2">
        {content}
      </div>
    );
  }

  const external = Boolean(project.external);

  return (
    <a
      href={project.href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group flex items-start justify-between gap-2 py-1.5 transition-colors hover:bg-foreground/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transition-none sm:py-2"
    >
      {content}
      {external ? <span className="sr-only">(opens in a new tab)</span> : null}
    </a>
  );
}

export function AboutExperience() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduceMotion = useReducedMotion();

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const lastIndex = AREAS.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = index === lastIndex ? 0 : index + 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = index === 0 ? lastIndex : index - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Areas of experience"
        className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-4 sm:gap-2"
      >
        {AREAS.map((area, index) => {
          const selected = activeIndex === index;

          return (
            <button
              key={area.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`experience-tab-${area.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`experience-panel-${area.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`group flex min-h-[54px] flex-col items-start justify-between gap-1.5 border-2 px-2 py-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none sm:min-h-[62px] sm:px-2.5 ${
                selected
                  ? "border-foreground bg-foreground text-background focus-visible:outline-foreground"
                  : "border-foreground/35 bg-background text-foreground hover:border-foreground hover:bg-foreground/[0.05] focus-visible:outline-foreground"
              }`}
            >
              <span className="flex w-full items-center justify-between text-[7px] font-semibold uppercase leading-none tracking-[0.18em] sm:text-[8.5px]">
                <span>{area.code}</span>
                <span
                  aria-hidden="true"
                  className={`size-1.5 border ${
                    selected
                      ? "border-background bg-background"
                      : "border-foreground/50 group-hover:border-foreground"
                  }`}
                />
              </span>
              <span className="text-[8.5px] font-semibold uppercase leading-[1.15] tracking-[0.02em] text-balance sm:text-[11px]">
                {area.tab}
              </span>
            </button>
          );
        })}
      </div>

      <TransitionPanel
        activeIndex={activeIndex}
        transition={reduceMotion ? { duration: 0 } : PANEL_TRANSITION}
        variants={PANEL_VARIANTS}
        className="mt-3 sm:mt-4"
      >
        {AREAS.map((area) => (
          <div
            key={area.id}
            id={`experience-panel-${area.id}`}
            role="tabpanel"
            aria-labelledby={`experience-tab-${area.id}`}
            tabIndex={0}
            className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <h4 className="font-display text-[13px] uppercase leading-none tracking-[0.01em] text-balance sm:text-[19px]">
              {area.title}
            </h4>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-charcoal text-pretty sm:mt-2 sm:text-sm">
              {area.summary}
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 border-t border-foreground/20 pt-3 sm:mt-4 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] sm:gap-5">
              <div className="min-w-0">
                <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-foreground/55 sm:text-[9px]">
                  Related projects
                </p>
                <ul className="mt-1.5 flex flex-col">
                  {area.projects.map((project) => (
                    <li
                      key={project.name}
                      className="border-b border-foreground/15 first:border-t first:border-foreground/15"
                    >
                      <ProjectRow project={project} />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0">
                <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-foreground/55 sm:text-[9px]">
                  Hard skills
                </p>
                <ul className="mt-1.5 flex flex-wrap gap-1">
                  {area.skills.map((skill) => (
                    <li
                      key={skill}
                      className="border border-foreground/35 px-1.5 py-1 text-[8px] font-semibold uppercase leading-none tracking-[0.06em] sm:text-[9px]"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </TransitionPanel>
    </>
  );
}
