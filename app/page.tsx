import { CalloutCard } from "@/components/callout-card";
import { Introduction } from "@/components/introduction";
import { ItemList } from "@/components/item-list";

function Divider() {
  return <hr className="border-t border-line" />;
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-3 py-6 sm:gap-12 sm:px-8 sm:py-16">
      <Introduction />

      <Divider />

      <div className="grid grid-cols-2 items-start gap-3 sm:gap-8">
        <div className="flex flex-col gap-3 sm:gap-8">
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
          >
            <ItemList
              items={[
                { name: "Systems Lab", status: "In Development" },
                { name: "HRIS Filesystem CLI", status: "In Development" },
              ]}
            />
          </CalloutCard>
        </div>

        <div className="flex flex-col gap-3 sm:gap-8">
          <CalloutCard
            kicker="SaaS Platform"
            title="Cadence Metadata Hub"
            headingId="cadence-heading"
            inverted
          >
            <p
              aria-hidden="true"
              className="font-display text-4xl uppercase leading-[0.85] tracking-tight sm:text-8xl"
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
