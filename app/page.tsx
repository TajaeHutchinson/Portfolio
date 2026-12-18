import { CalloutCard } from "@/components/callout-card";
import { Introduction } from "@/components/introduction";
import { ItemList } from "@/components/item-list";

function Divider() {
  return <hr className="h-2 border-0 checker-sm opacity-40 sm:h-3" />;
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-8 sm:gap-14 sm:px-8 sm:py-16">
      <Introduction />

      <Divider />

      <div className="grid grid-cols-2 items-start gap-4 sm:gap-10">
        <div className="flex flex-col gap-5 sm:gap-10">
          <CalloutCard
            kicker="Portfolio"
            title="HR Portfolio / Projects"
            headingId="hr-portfolio-heading"
            shape="a"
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
            shape="b"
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
            shape="c"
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
            shape="d"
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
