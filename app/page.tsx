import { CalloutCard } from "@/components/callout-card";
import { Introduction } from "@/components/introduction";
import { ItemList } from "@/components/item-list";
import { SiteHeader } from "@/components/site-header";
import { SocialLinks } from "@/components/social-links";

function Divider() {
  return (
    <div role="separator" className="flex items-center gap-3 opacity-60">
      <span aria-hidden="true" className="checker-band h-1.5 w-12 sm:w-20" />
      <span aria-hidden="true" className="h-px flex-1 bg-background/25" />
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:gap-16 sm:px-8 sm:py-20">
      <SiteHeader />
      <Introduction />

      <Divider />

      <div className="grid grid-cols-2 items-start gap-4 sm:gap-10">
        <div className="flex flex-col gap-5 sm:gap-10">
          <CalloutCard
            kicker="Portfolio"
            title="HR Portfolio / Projects"
            headingId="hr-portfolio-heading"
          >
            <ItemList
              items={[
                {
                  name: "HR Dashboards",
                  status: "Completed",
                  description:
                    "A workforce analytics dashboard developed as the capstone project for the HR Manager: Microsoft Data & Technology Certificate through Coursera. Demonstrates the application of data analysis and visualization to HR reporting and workforce insights.",
                  href: "https://docs.google.com/spreadsheets/d/1xydb9lLC6O47qOW5De18Mi-C3c-yWlS8rjHhfU9FtLQ/edit?gid=0#gid=0",
                },
                {
                  name: "ATS Standardization Doc",
                  status: "Completed",
                  description:
                    "A Standard Operating Procedure (SOP) outlining standardized ATS processes, configuration practices, and workflow consistency for talent acquisition operations.",
                  href: "https://docs.google.com/document/d/1re7U8DJnUrALLIlVKDwsGrlIlbvzBKPr_jee0HcW8HA/edit?tab=t.0",
                },
                {
                  name: "Implementation Standardization Doc",
                  status: "Completed",
                  description:
                    "A Standard Operating Procedure (SOP) for systems implementation, supported by situational examples illustrating implementation scenarios, operational considerations, and standardized approaches.",
                },
              ]}
            />
          </CalloutCard>

          <CalloutCard
            kicker="Builds"
            title="Deployed Builds & In Development"
            headingId="builds-heading"
            inverted
          >
            <ItemList
              inverted
              items={[
                {
                  name: "Systems Lab",
                  status: "In Development",
                  description:
                    "A multi-API integration workspace for exploring API architecture, data transformation, database interactions, and systems integration workflows.",
                  href: "https://lovable.dev/preview/BcT0cK4uziBfwEtBK1ArdTkPfVUbvWVc",
                },
                {
                  name: "HRIS Filesystem CLI",
                  status: "In Development",
                  description:
                    "A simulated HR information system that allows developers to retrieve and navigate synthetic employee datasets (with selectable dataset sizes) using Linux-inspired terminal commands and filesystem paths.",
                  href: "https://lovable.dev/preview/9q65pzKsQONms56ega04Z9yKZKtkYCbv",
                },
              ]}
            />
          </CalloutCard>
        </div>

        <div className="flex flex-col gap-5 sm:gap-10">
          <CalloutCard
            kicker="SaaS Platform"
            title="Cadence Metadata Hub"
            headingId="cadence-heading"
            inverted
          >
            <p
              aria-hidden="true"
              className="font-display text-4xl uppercase leading-[0.82] tracking-[-0.01em] sm:text-9xl"
            >
              Cadence
            </p>
            <ItemList
              inverted
              items={[
                {
                  name: "Cadence",
                  status: "Deployed",
                  description:
                    "A SaaS platform for independent artists to manage music metadata, organize track information, and support collaborative music administration. Founded and architected by me.",
                  href: "https://www.cadencemetadata.com",
                },
              ]}
            />
          </CalloutCard>

          <CalloutCard
            kicker="Documentation"
            title="Technical Docs / Documentation Links"
            headingId="docs-heading"
          >
            <ItemList
              items={[
                {
                  name: "Mind Maps",
                  description:
                    "Visual documentation of technical concepts, system architecture, data relationships, and integration workflows.",
                },
                {
                  name: "Notion Documentation",
                  description:
                    "Supporting technical documentation, project notes, implementation decisions, and research.",
                  href: "https://same-stamp-82f.notion.site/Documentation-Map-2be390d5ccca80eb9753f47d638f2ff5",
                },
              ]}
            />
          </CalloutCard>

          <CalloutCard
            kicker="Digital Products"
            title="Downloadable Templates & Workflow Tools"
            headingId="templates-heading"
            inverted
          >
            <p className="text-xs leading-relaxed text-pretty text-background/70 sm:text-sm">
              Independently created digital products designed to help users
              organize projects, improve workflows, manage information, and
              coordinate operational activities.
            </p>
            <ItemList
              inverted
              items={[
                {
                  name: "AI DevOps Tracker: Lite (v2.1)",
                  price: "Free",
                  description:
                    "A downloadable project management template for organizing AI-assisted development, tracking tasks, and coordinating technical work.",
                  href: "https://www.notion.com/templates/ai-dev-ops-tracker-lite",
                  linkLabel: "View Listing",
                },
                {
                  name: "Creative Digital Release Tracker",
                  price: "Free",
                  description:
                    "A downloadable planning tool for organizing creative projects, coordinating release activities, and tracking deliverables.",
                  href: "https://www.notion.com/templates/creative-digital-release-tracker",
                  linkLabel: "View Listing",
                },
                {
                  name: "AI Archetype DevOps System: PRO (v3.0)",
                  price: "$25",
                  description:
                    "An advanced workflow management template for structuring AI-assisted development operations, project execution, and technical processes.",
                  href: "https://www.notion.com/templates/ai-archetype-devops-system-pro",
                  linkLabel: "View Listing",
                },
                {
                  name: "Music Production Release/Metadata Tracker",
                  price: "Free",
                  description:
                    "A downloadable tracking tool for organizing music production details, managing release information, and maintaining structured metadata.",
                  href: "https://www.notion.com/templates/music-production-release-metadata-tracker",
                  linkLabel: "View Listing",
                },
              ]}
            />
          </CalloutCard>
        </div>
      </div>

      <Divider />
      <SocialLinks />
    </main>
  );
}
