export interface ArticleItem {
  slug: string;
  title: string;
  category: "Engineering" | "Urban Strategy" | "Geospatial" | "Leadership";
  publishedLabel: string;
  readingTime: string;
  authorRole: string;
  featured?: boolean;
  excerpt: string;
  image: string;
  keyTakeaways: string[];
  sections: { heading: string; body: string }[];
}

export const articleCategories = [
  "All",
  "Engineering",
  "Urban Strategy",
  "Geospatial",
  "Leadership",
] as const;

export const insightsData: ArticleItem[] = [
  {
    slug: "integrated-infrastructure-digital-twins",
    title: "Why Spatial Digital Twins Are Redefining Capital Project Delivery",
    category: "Geospatial",
    publishedLabel: "Editorial Concept · 2026",
    readingTime: "5 min read",
    authorRole: "Geospatial & Digital Practice (Illustrative)",
    featured: true,
    excerpt:
      "How combining survey-grade LiDAR with cloud GIS reduces subsurface surprises and accelerates executive decision-making across multi-year programs.",
    image: "/images/service-advisory.jpg",
    keyTakeaways: [
      "Unified coordinate systems eliminate costly translation errors between survey, civil, and architectural teams.",
      "Subsurface utility visualization before excavation dramatically lowers change-order exposure.",
      "Interactive web-based spatial twins keep non-technical executives and public stakeholders aligned.",
    ],
    sections: [
      {
        heading: "Moving Beyond Static As-Built Drawings",
        body: "For decades, capital infrastructure owners inherited fragmented PDFs and disconnected CAD files at project closeout. When the next corridor upgrade or campus expansion arrived, engineering teams spent weeks re-surveying and reconciling conflicting records. A spatial digital twin replaces static archives with a living, queryable geometric baseline.",
      },
      {
        heading: "Integrating Field Precision with Executive Dashboards",
        body: "When high-density LiDAR and traditional boundary surveying feed directly into normalized GIS schemas, design teams gain sub-centimeter confidence while leadership gains portfolio-level visibility. Budgets, phasing, and utility conflicts become visible in real time rather than during construction.",
      },
      {
        heading: "Practical Adoption for Enterprise Teams",
        body: "Successful digital twin adoption does not require replacing every legacy tool overnight. Starting with standardized coordinate governance and priority corridor capture delivers immediate ROI on feasibility studies and bid-package accuracy.",
      },
    ],
  },
  {
    slug: "resilient-stormwater-civic-plazas",
    title: "Designing Civic Plazas That Perform as Green Infrastructure",
    category: "Engineering",
    publishedLabel: "Editorial Concept · 2026",
    readingTime: "4 min read",
    authorRole: "Water & Landscape Practice (Illustrative)",
    excerpt:
      "Turning mandatory stormwater detention into high-value public gathering spaces through integrated civil and landscape architecture.",
    image: "/images/project-civic.jpg",
    keyTakeaways: [
      "Treating stormwater as a visible design element reduces underground vault costs.",
      "Native bio-retention terraces improve water quality while softening urban microclimates.",
      "Early collaboration between civil engineers and landscape architects prevents value-engineering compromises.",
    ],
    sections: [
      {
        heading: "The Hidden Cost of Buried Detention",
        body: "Traditional urban developments often bury massive concrete detention vaults beneath plazas—incurring steep structural costs with zero visible return for tenants or citizens. By grading plazas and streetscapes to convey and detain runoff naturally, projects achieve hydraulic compliance while elevating the human experience.",
      },
      {
        heading: "Engineering Durability Across Seasons",
        body: "High-performing green infrastructure demands rigorous soil specification, overflow bypass engineering, and maintenance-conscious planting palettes. When detailed properly, terraced retention basins remain crisp, legible, and resilient year-round.",
      },
    ],
  },
  {
    slug: "phasing-mixed-use-master-plans",
    title: "Phasing Mixed-Use Master Plans for Capital Resilience",
    category: "Urban Strategy",
    publishedLabel: "Editorial Concept · 2026",
    readingTime: "6 min read",
    authorRole: "Planning & Entitlements Practice (Illustrative)",
    excerpt:
      "Structuring infrastructure triggers and entitlement flexibility so long-horizon districts thrive across shifting market cycles.",
    image: "/images/service-planning.jpg",
    keyTakeaways: [
      "Modular utility backbones allow early phases to generate revenue without overbuilding Day-1 capacity.",
      "Clear public-realm standards preserve district identity even as market demand evolves.",
      "Early municipal alignment shortens entitlement timelines for subsequent vertical parcels.",
    ],
    sections: [
      {
        heading: "Avoiding the Over-Infrastructure Trap",
        body: "Ambitious district master plans often stall when upfront backbone utilities consume disproportionate capital before vertical phases are leased. Modular phasing—sizing primary trunks thoughtfully while deferring branch extensions—protects early project economics.",
      },
      {
        heading: "Designing for Entitlement Durability",
        body: "By establishing clear streetscape, open-space, and mobility metrics at the master-plan level, developers retain architectural agility on individual blocks without reopening lengthy public hearings.",
      },
    ],
  },
  {
    slug: "governance-frameworks-capital-programs",
    title: "Stage-Gate Governance for Complex Capital Initiatives",
    category: "Leadership",
    publishedLabel: "Editorial Concept · 2026",
    readingTime: "5 min read",
    authorRole: "Strategic Advisory Practice (Illustrative)",
    excerpt:
      "How disciplined decision gates, transparent risk registers, and integrated consultant teams protect schedule and budget certainty.",
    image: "/images/insights-strategy.jpg",
    keyTakeaways: [
      "Formal stage gates prevent premature design commitments before feasibility risks are retired.",
      "Unified KPIs align civil, architectural, and environmental consultants around owner outcomes.",
      "Consistent executive reporting turns complex technical progress into clear financial decisions.",
    ],
    sections: [
      {
        heading: "Clarity Before Commitment",
        body: "Most capital cost overruns originate in early scoping assumptions rather than late construction surprises. A disciplined stage-gate framework ensures geotechnical, environmental, and utility constraints are resolved before full design fees are deployed.",
      },
      {
        heading: "One Accountable Lens",
        body: "When planning, engineering, and advisory disciplines operate inside a shared governance cadence, handoff friction disappears—giving executive sponsors predictable milestones from concept through commissioning.",
      },
    ],
  },
];
