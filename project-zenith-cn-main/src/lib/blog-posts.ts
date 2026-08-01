export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingTime: string;
  body: { heading?: string; paragraphs: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-a-china-sourcing-agent",
    title: "How to Choose a China Sourcing Agent (Without Getting Burned)",
    description:
      "A practical checklist for evaluating a China sourcing agent: engineering depth, factory access, fee transparency, and reporting standards.",
    date: "2026-05-12",
    readingTime: "6 min read",
    body: [
      {
        paragraphs: [
          "Most buyers meet their first sourcing agent through a trade platform, get three quotes in a week, and assume the hard part is over. The hard part starts at tooling kick-off, when nobody on the ground can read your drawing.",
          "A sourcing agent who only forwards emails adds a margin, not a capability. Here is how to tell the difference before you place a deposit.",
        ],
      },
      {
        heading: "1. Ask who reviews the drawing",
        paragraphs: [
          "Request a DFM comment on one of your own 2D/3D files before signing anything. A technical partner will come back with tolerance, draft angle, and assembly concerns. A trading office will come back with a price.",
        ],
      },
      {
        heading: "2. Verify factory access, not factory lists",
        paragraphs: [
          "Anyone can send a supplier directory. Ask when they were last physically inside the plant, who they spoke to, and what line the product runs on. On-site presence is the whole value proposition.",
        ],
      },
      {
        heading: "3. Insist on transparent fees",
        paragraphs: [
          "Commission hidden inside the unit price creates an incentive to protect the supplier, not you. A flat monthly or per-project fee keeps the agent on your side of the table during a dispute.",
        ],
      },
      {
        heading: "4. Define the reporting standard up front",
        paragraphs: [
          "Weekly written updates in English, with photos, open-issue lists, and dated commitments, are the minimum. If reporting is ad hoc during the sales conversation, it will be worse during a crisis.",
        ],
      },
    ],
  },
  {
    slug: "manufacturing-project-management-timeline-control",
    title: "Manufacturing Project Management: Controlling the Timeline You Were Promised",
    description:
      "Why OEM/ODM schedules slip in China and the project management routines that keep NPI programmes on track to mass production.",
    date: "2026-06-03",
    readingTime: "7 min read",
    body: [
      {
        paragraphs: [
          "Schedules rarely collapse in one dramatic week. They erode: a two-day mold-steel delay here, a late material approval there, a sample shipped without an inspection report.",
          "Timeline control is a routine, not a spreadsheet.",
        ],
      },
      {
        heading: "Lock the milestone chain, not the ship date",
        paragraphs: [
          "Work backwards from the required delivery to T0 mold kick-off, T1 samples, tooling modification cycles, pilot run, and DUPRO. Every milestone gets a named owner inside the factory, not just a date.",
        ],
      },
      {
        heading: "Expedite on site, weekly",
        paragraphs: [
          "A physical visit converts a vague 'next week' into a photo of the machining centre with your tool on it. Remote expediting produces optimism; on-site expediting produces facts.",
        ],
      },
      {
        heading: "Escalate on leading indicators",
        paragraphs: [
          "Late material arrival, an unapproved sub-supplier, or a missing fixture predicts a slip weeks before the milestone is formally missed. Track those, and you buy back recovery time.",
        ],
      },
    ],
  },
  {
    slug: "dupro-vs-psi-factory-inspection",
    title: "DUPRO vs PSI: Which Factory Inspection Actually Protects Your Order",
    description:
      "The difference between during-production and pre-shipment inspection, and how to combine both to stop defects before they are packed.",
    date: "2026-06-24",
    readingTime: "5 min read",
    body: [
      {
        paragraphs: [
          "Pre-shipment inspection is the industry default, and it is also the latest possible moment to find a problem. By then the tooling is worn, the material is consumed, and the vessel is booked.",
        ],
      },
      {
        heading: "DUPRO: during production",
        paragraphs: [
          "Run at roughly 20–40% completion, a DUPRO catches systemic issues — wrong weld sequence, mis-set injection parameters, incorrect hardware — while there is still time and material to correct them.",
        ],
      },
      {
        heading: "PSI: pre-shipment",
        paragraphs: [
          "A PSI on finished, packed goods verifies AQL sampling, function, packaging, labelling, and carton drop. It confirms what you are paying for and gives you leverage before the balance payment.",
        ],
      },
      {
        heading: "Use both, and report with photos",
        paragraphs: [
          "For mechanical and leisure-vehicle products, the combination of one DUPRO plus one PSI, backed by a photo-documented English report, removes most warranty surprises.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}
