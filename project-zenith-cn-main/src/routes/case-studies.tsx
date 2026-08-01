import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Section } from "@/components/site-layout";

const TITLE = "Manufacturing Case Studies in China | Quality & Lead Time Wins | MyVeloGo";
const DESCRIPTION =
  "Real project case studies from Zhejiang factories: leisure vehicle frame quality overhaul, tooling lead-time rescue, and supplier communication turnarounds.";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/case-studies" }],
  }),
  component: CaseStudiesPage,
});

const cases = [
  {
    title: "Leisure Vehicle Frame Quality Overhaul",
    sector: "Go-karts & Scooters",
    problem: "High warranty claims due to poor welding and fitment on frame components.",
    action:
      "Redefined quality standards with local engineers and implemented custom welding fixtures on-site.",
    result: "Defect rate dropped by 85% within 2 production runs.",
  },
  {
    title: "Tooling Development & Lead Time Rescue",
    sector: "Molds & Plastics",
    problem: "T1 mold delayed by 4 weeks, with dimensional tolerance errors.",
    action:
      "Held direct technical reviews with mold makers, corrected DFM flaws, and tracked the schedule weekly on site.",
    result: "Shortened the modification cycle by 2 weeks and achieved 100% drawing compliance.",
  },
  {
    title: "Hardware Programme Communication Reset",
    sector: "Mechanical & Hardware",
    problem:
      "US engineering questions were routed through a sales contact, producing guessed answers and repeated rework.",
    action:
      "Established direct weekly engineering calls with the factory technical team plus a written open-issue log in English.",
    result: "Engineering response time fell from 5 days to under 24 hours.",
  },
  {
    title: "Pre-Shipment Hold That Saved a Season",
    sector: "Leisure Vehicles",
    problem:
      "Packed goods showed inconsistent fastener torque and missing labelling on a peak-season order.",
    action:
      "Issued a PSI hold with photo evidence, agreed a 100% rework and re-inspection plan with the plant.",
    result: "Shipment released 6 days later with zero field returns on the batch.",
  },
];

function CaseStudiesPage() {
  return (
    <PageShell
      eyebrow="Case Studies"
      title="Proven Results on Real Projects in Zhejiang"
      intro="Every engagement below started with a delayed schedule, a quality escape, or a supplier who had stopped communicating. Here is the problem, the action taken on site, and the measurable result."
    >
      <Section title="Core niche" lead="Where I have the deepest factory network and technical depth.">
        <div className="flex flex-wrap gap-3">
          {[
            "Leisure Vehicles (Go-karts/Scooters)",
            "Tooling & Plastics",
            "Mechanical & Hardware",
          ].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border bg-off-white px-4 py-2 text-sm font-medium text-navy"
            >
              {tag}
            </span>
          ))}
        </div>
      </Section>

      <Section tone="muted" title="Selected projects">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
          {cases.map((c) => (
            <article
              key={c.title}
              className="flex h-full flex-col rounded-lg border border-border bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-slate">
                {c.sector}
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-navy">
                {c.title}
              </h3>
              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate">
                    Problem
                  </p>
                  <p className="mt-1 leading-relaxed text-slate">{c.problem}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate">
                    Action
                  </p>
                  <p className="mt-1 leading-relaxed text-slate">{c.action}</p>
                </div>
              </div>
              <div className="mt-6 rounded-md bg-navy/5 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-navy">
                  Result
                </p>
                <p className="mt-1 font-medium leading-relaxed text-navy">{c.result}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </PageShell>
  );
}
