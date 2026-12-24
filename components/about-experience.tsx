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
  number: string;
  title: string;
  expandedHeading: string;
  tagline: string;
  surface: {
    active: string;
    idle: string;
  };
  projects: RelatedProject[];
  skills: string[];
  systemsHeading: string;
  systems: string[];
};

const ATS_DOC_URL =
  "https://docs.google.com/document/d/1re7U8DJnUrALLIlVKDwsGrlIlbvzBKPr_jee0HcW8HA/edit?tab=t.0";
const HR_DASHBOARD_URL =
  "https://docs.google.com/spreadsheets/d/1xydb9lLC6O47qOW5De18Mi-C3c-yWlS8rjHhfU9FtLQ/edit?gid=0#gid=0";
const NOTION_DOCS_URL =
  "https://same-stamp-82f.notion.site/Documentation-Map-2be390d5ccca80eb9753f47d638f2ff5";
const AI_DEV_OPS_TRACKER_URL =
  "https://www.notion.com/templates/ai-dev-ops-tracker-lite";
const AI_ARCHETYPE_PRO_URL =
  "https://www.notion.com/templates/ai-archetype-devops-system-pro";
const CADENCE_URL = "https://www.cadencemetadata.com";
const MUSIC_TRACKER_URL =
  "https://www.notion.com/templates/music-production-release-metadata-tracker";
const SYSTEMS_LAB_URL =
  "https://lovable.dev/preview/BcT0cK4uziBfwEtBK1ArdTkPfVUbvWVc";
const HRIS_CLI_URL =
  "https://lovable.dev/preview/9q65pzKsQONms56ega04Z9yKZKtkYCbv";

const ATS_PROJECT: RelatedProject = {
  name: "ATS Standardization",
  detail:
    "Standardized ATS processes, configuration practices, and workflow consistency.",
  href: ATS_DOC_URL,
  external: true,
};

const AI_DEV_OPS_TRACKER_PROJECT: RelatedProject = {
  name: "AI Dev Ops Tracker",
  detail:
    "A project management template for organizing AI-assisted development, tracking tasks, and coordinating technical work.",
  href: AI_DEV_OPS_TRACKER_URL,
  external: true,
};

const AI_ARCHETYPE_PROJECT: RelatedProject = {
  name: "AI Archetype DevOps System: PRO",
  detail:
    "An advanced workflow management template for structuring AI-assisted development operations, project execution, and technical processes.",
  href: AI_ARCHETYPE_PRO_URL,
  external: true,
};

const AREAS: ExperienceArea[] = [
  {
    id: "people-ops",
    number: "01",
    title: "People & Business",
    surface: {
      active: "bg-area-people",
      idle: "bg-area-people-soft group-hover:bg-area-people",
    },
    expandedHeading: "People & Business Operations",
    tagline:
      "People Ops, lifecycle processes, recruitment operations, and ATS configuration.",
    projects: [
      ATS_PROJECT,
      {
        name: "HR Dashboard",
        detail:
          "Workforce analytics and HR reporting built for practical insight.",
        href: HR_DASHBOARD_URL,
        external: true,
      },
    ],
    skills: [
      "Talent Coordination",
      "Recruitment Operations",
      "ATS Configuration",
      "HRIS Implementation",
      "Lifecycle Processes",
    ],
    systemsHeading: "Systems",
    systems: ["Greenhouse", "Workday", "ADP", "Ashby", "Oracle HCM"],
  },
  {
    id: "systems-process",
    number: "02",
    title: "Systems & Process",
    surface: {
      active: "bg-area-systems",
      idle: "bg-area-systems-soft group-hover:bg-area-systems",
    },
    expandedHeading: "Systems & Process Improvement",
    tagline:
      "Workflow design, process documentation, standardization, user experience, and systems implementation.",
    projects: [
      AI_DEV_OPS_TRACKER_PROJECT,
      {
        name: "Notion Documentation",
        detail:
          "Supporting technical documentation, project notes, implementation decisions, and research.",
        href: NOTION_DOCS_URL,
        external: true,
      },
      AI_ARCHETYPE_PROJECT,
    ],
    skills: [
      "Workflow Design",
      "Process Standardization",
      "Systems Implementation",
      "Documentation",
      "Data Governance",
      "User Experience",
      "Troubleshooting",
    ],
    systemsHeading: "Systems",
    systems: ["Notion", "GitLab", "Miro", "Lovable", "ChatGPT", "Claude"],
  },
  {
    id: "technical-development",
    number: "03",
    title: "Technical Projects",
    surface: {
      active: "bg-area-technical",
      idle: "bg-area-technical-soft group-hover:bg-area-technical",
    },
    expandedHeading: "Technical Projects & Development",
    tagline:
      "API integrations, database modeling, application development, and application architecture.",
    projects: [
      {
        name: "Cadence Metadata Hub",
        detail:
          "SaaS platform for music metadata management and collaborative administration.",
        href: CADENCE_URL,
        external: true,
      },
      {
        name: "Systems Lab",
        detail:
          "A multi-API integration workspace for exploring API architecture, data transformation, database interactions, and systems integration workflows.",
        href: SYSTEMS_LAB_URL,
        external: true,
      },
      {
        name: "HRIS Filesystem CLI",
        detail:
          "A simulated HR information system for retrieving and navigating synthetic employee datasets with Linux-inspired terminal commands and filesystem paths.",
        href: HRIS_CLI_URL,
        external: true,
      },
      {
        name: "Music Production Release/Metadata Tracker",
        detail:
          "Project management database for music production workflows and metadata.",
        href: MUSIC_TRACKER_URL,
        external: true,
      },
    ],
    skills: [
      "REST API Integration",
      "SQL",
      "Relational Database Modeling",
      "Data Transformation",
      "Application Development",
      "Component-Based Development",
      "Systems Integration",
      "Serverless Functions",
    ],
    systemsHeading: "Systems & Technologies",
    systems: [
      "Supabase",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Linux",
      "Ollama",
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
        {project.href ? project.external ? <ArrowUpRight /> : null : null}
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
        className="mt-4 grid grid-cols-3 items-stretch gap-x-1.5 gap-y-3 sm:mt-5 sm:gap-x-2.5"
      >
        {AREAS.map((area, index) => {
          const selected = activeIndex === index;
          const surface = selected ? area.surface.active : area.surface.idle;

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
              className={`group relative flex flex-col pt-4 text-left transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-foreground motion-reduce:transition-none sm:pt-5 lg:pt-[22px] ${
                selected ? "-translate-y-1" : "hover:-translate-y-0.5"
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-[filter] duration-200 motion-reduce:transition-none ${
                  selected
                    ? "drop-shadow-[3px_3px_0_var(--foreground)]"
                    : "drop-shadow-[2px_2px_0_rgba(10,10,10,0.3)] group-hover:drop-shadow-[3px_3px_0_var(--foreground)]"
                }`}
              >
                <span
                  className={`absolute inset-x-0 bottom-0 top-4 border-2 border-foreground sm:top-5 lg:top-[22px] ${surface}`}
                />
                <span className="absolute left-0 top-0 h-[18px] w-9 sm:h-[22px] sm:w-11 lg:h-6 lg:w-12">
                  <span className="die-cut absolute inset-0 bg-foreground [--cut:7px] sm:[--cut:9px] lg:[--cut:10px]" />
                  <span
                    className={`die-cut absolute inset-0.5 [--cut:5px] sm:[--cut:7px] lg:[--cut:8px] ${surface}`}
                  />
                </span>
                <span
                  className={`absolute left-0.5 top-4 h-0.5 w-8 sm:top-5 sm:w-10 lg:top-[22px] lg:w-11 ${surface}`}
                />
              </span>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-20 flex h-[18px] w-9 items-center pl-1.5 font-sans text-[7px] font-medium leading-none tracking-[0.04em] text-ink-soft/80 sm:h-[22px] sm:w-11 sm:pl-2 sm:text-[8.5px] lg:h-6 lg:w-12 lg:pl-2.5 lg:text-[10px]"
              >
                {area.number}
              </span>

              <span className="relative z-10 flex min-h-14 flex-1 flex-col justify-end px-1 pb-1.5 pt-3 sm:min-h-[72px] sm:px-1.5 sm:pb-2 sm:pt-3.5 lg:min-h-[88px] lg:px-2 lg:pb-2 lg:pt-4">
                <span
                  aria-hidden="true"
                  className={`absolute right-1.5 top-1.5 size-1.5 border border-ink-soft/60 transition-colors duration-200 motion-reduce:transition-none sm:right-2 sm:top-2 sm:size-1.5 lg:size-[7px] ${
                    selected ? "bg-ink-soft" : "bg-transparent"
                  }`}
                />
                <span className="block font-display text-[7.5px] uppercase leading-[0.94] tracking-[0.005em] text-ink-soft text-balance break-words sm:text-[10px] md:text-[11.5px] lg:text-[16px] xl:text-[18px]">
                  {area.title}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <TransitionPanel
        activeIndex={activeIndex}
        transition={reduceMotion ? { duration: 0 } : PANEL_TRANSITION}
        variants={PANEL_VARIANTS}
        className="mt-4 sm:mt-5"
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
            <h4 className="font-display text-[17px] uppercase leading-[1.02] tracking-[0.01em] text-ink-soft text-balance sm:text-[20px] lg:text-[21px]">
              {area.expandedHeading}
            </h4>
            <p className="mt-1.5 max-w-[64ch] text-[12px] leading-relaxed text-charcoal/80 text-pretty sm:text-[13px]">
              {area.tagline}
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 border-t border-foreground/20 pt-3 sm:mt-4 sm:grid-cols-2 sm:gap-5">
              <div className="min-w-0">
                <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-foreground sm:text-[9px]">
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
                <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-foreground sm:text-[9px]">
                  Skills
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

                <div className="mt-2.5">
                  <p className="text-[7.5px] font-semibold uppercase tracking-[0.16em] text-foreground/60 sm:text-[8px]">
                    {area.systemsHeading}
                  </p>
                  <ul className="mt-1 flex flex-wrap gap-1">
                    {area.systems.map((system) => (
                      <li
                        key={system}
                        className="border border-foreground/15 bg-foreground/[0.07] px-1.5 py-1 text-[8px] font-semibold uppercase leading-none tracking-[0.06em] sm:text-[9px]"
                      >
                        {system}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        ))}
      </TransitionPanel>
    </>
  );
}
