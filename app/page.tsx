import { AtsDocEntry } from "@/components/ats-doc-entry";
import { CadenceCard } from "@/components/cadence-card";
import { CalloutCard } from "@/components/callout-card";
import { HrDashboardEntry } from "@/components/hr-dashboard-entry";
import { InDevelopmentBuilds } from "@/components/in-development-builds";
import { Introduction } from "@/components/introduction";
import { ItemList } from "@/components/item-list";
import { NotionDocEntry } from "@/components/notion-doc-entry";
import { SiteHeader } from "@/components/site-header";
import { SocialLinks } from "@/components/social-links";
import { TemplatesCard } from "@/components/templates-card";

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
                  render: (item) => <HrDashboardEntry item={item} />,
                },
                {
                  name: "ATS Standardization Doc",
                  status: "Completed",
                  description:
                    "A Standard Operating Procedure (SOP) outlining standardized ATS processes, configuration practices, and workflow consistency for talent acquisition operations.",
                  href: "https://docs.google.com/document/d/1re7U8DJnUrALLIlVKDwsGrlIlbvzBKPr_jee0HcW8HA/edit?tab=t.0",
                  render: (item) => <AtsDocEntry item={item} />,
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
            <InDevelopmentBuilds />
          </CalloutCard>
        </div>

        <div className="flex flex-col gap-5 sm:gap-10">
          <CadenceCard />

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
                  render: (item) => <NotionDocEntry item={item} />,
                },
              ]}
            />
          </CalloutCard>

          <TemplatesCard />
        </div>
      </div>

      <Divider />
      <SocialLinks />
    </main>
  );
}
