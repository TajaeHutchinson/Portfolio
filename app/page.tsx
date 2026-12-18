import { CalloutCard } from "@/components/callout-card";
import { Introduction } from "@/components/introduction";
import { ItemList } from "@/components/item-list";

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
                { name: "HR Dashboards" },
                { name: "ATS Standardization Doc" },
                { name: "Implementation Standardization Doc" },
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
                { name: "Systems Lab", status: "In Development" },
                { name: "HRIS Filesystem CLI", status: "In Development" },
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
              items={[{ name: "Cadence", status: "Deployed" }]}
            />
          </CalloutCard>

          <CalloutCard
            kicker="Documentation"
            title="Technical Docs / Documentation Links"
            headingId="docs-heading"
          >
            <ItemList
              items={[{ name: "Mind Maps" }, { name: "Notion Documentation" }]}
            />
          </CalloutCard>
        </div>
      </div>

      <Divider />
    </main>
  );
}
