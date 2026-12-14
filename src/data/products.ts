export interface ProductItem {
  slug: string;
  sku: string;
  title: string;
  category: "Advisory Packages" | "Spatial & GIS" | "Feasibility Studies" | "Digital Toolkits";
  price: number;
  billingUnit: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  deliverables: string[];
  timeline: string;
  isIllustrative: boolean;
}

export const productCategories = [
  "All",
  "Advisory Packages",
  "Spatial & GIS",
  "Feasibility Studies",
  "Digital Toolkits",
] as const;

export const productsData: ProductItem[] = [
  {
    slug: "spatial-gis-baseline-assessment",
    sku: "WGM-SOL-101",
    title: "Spatial GIS Baseline Assessment",
    category: "Spatial & GIS",
    price: 4800,
    billingUnit: "Fixed-Scope Diagnostic (Illustrative)",
    shortDescription:
      "Rapid geospatial audit, parcel constraint mapping, and cloud-ready GIS layer packaging for site due diligence.",
    fullDescription:
      "An illustrative fixed-scope engagement designed to give development and municipal teams immediate spatial clarity before committing to full engineering design. Includes unified coordinate normalization, utility overlay synthesis, and executive web-map access.",
    image: "/images/service-advisory.jpg",
    gallery: ["/images/service-advisory.jpg", "/images/service-planning.jpg"],
    deliverables: [
      "Consolidated GIS geodatabase & web viewer",
      "Topographic & floodplain constraint memo",
      "Utility proximity & access assessment",
      "Executive briefing deck (PDF & interactive)",
    ],
    timeline: "2–3 Weeks",
    isIllustrative: true,
  },
  {
    slug: "site-stormwater-feasibility-package",
    sku: "WGM-SOL-102",
    title: "Site & Stormwater Feasibility Package",
    category: "Feasibility Studies",
    price: 6500,
    billingUnit: "Fixed-Scope Study (Illustrative)",
    shortDescription:
      "Preliminary civil grading, stormwater detention sizing, and regulatory pathway review for commercial or civic sites.",
    fullDescription:
      "Built for owners and architects evaluating parcel viability prior to acquisition or schematic design. This illustrative package quantifies earthwork, hydraulic retention requirements, and municipal permitting milestones.",
    image: "/images/project-civic.jpg",
    gallery: ["/images/project-civic.jpg", "/images/service-infrastructure.jpg"],
    deliverables: [
      "Conceptual grading & drainage exhibit",
      "Preliminary detention volume calculations",
      "Permitting & entitlement risk matrix",
      "Order-of-magnitude civil cost range",
    ],
    timeline: "3–4 Weeks",
    isIllustrative: true,
  },
  {
    slug: "capital-program-readiness-audit",
    sku: "WGM-SOL-201",
    title: "Capital Program Readiness Audit",
    category: "Advisory Packages",
    price: 9200,
    billingUnit: "Executive Advisory Sprint (Illustrative)",
    shortDescription:
      "Structured governance review, schedule stress-testing, and procurement roadmap for multi-phase capital initiatives.",
    fullDescription:
      "Ideal for organizations launching major infrastructure or campus expansions. Our illustrative advisory sprint aligns executive leadership on scope boundaries, budget contingencies, and consultant procurement sequencing.",
    image: "/images/insights-strategy.jpg",
    gallery: ["/images/insights-strategy.jpg", "/images/about-studio.jpg"],
    deliverables: [
      "Stage-gate governance charter",
      "Risk-adjusted master schedule",
      "Consultant & contractor RFP framework",
      "Executive board presentation",
    ],
    timeline: "3 Weeks",
    isIllustrative: true,
  },
  {
    slug: "corridor-mobility-diagnostic",
    sku: "WGM-SOL-204",
    title: "Corridor Mobility & Access Diagnostic",
    category: "Feasibility Studies",
    price: 7400,
    billingUnit: "Corridor Review (Illustrative)",
    shortDescription:
      "Multimodal traffic flow review, intersection safety screening, and streetscape modernization concepts.",
    fullDescription:
      "An illustrative diagnostic evaluating vehicular, transit, freight, and pedestrian performance along priority commercial or municipal corridors, complete with phased improvement concepts.",
    image: "/images/service-infrastructure.jpg",
    gallery: ["/images/service-infrastructure.jpg", "/images/hero-architecture.jpg"],
    deliverables: [
      "Peak-hour circulation & conflict analysis",
      "Complete-street cross-section concepts",
      "Signalization & curb-management options",
      "Phased implementation summary",
    ],
    timeline: "4 Weeks",
    isIllustrative: true,
  },
  {
    slug: "master-plan-charrette-blueprint",
    sku: "WGM-SOL-301",
    title: "Executive Master Plan Charrette",
    category: "Advisory Packages",
    price: 11500,
    billingUnit: "Intensive Workshop & Concept (Illustrative)",
    shortDescription:
      "Facilitated multi-stakeholder design charrette producing a unified spatial concept and phasing strategy.",
    fullDescription:
      "Accelerates alignment across executives, planners, and community stakeholders. This illustrative engagement condenses months of back-and-forth into a focused workshop series and visual master plan brief.",
    image: "/images/service-planning.jpg",
    gallery: ["/images/service-planning.jpg", "/images/about-studio.jpg"],
    deliverables: [
      "2-day facilitated stakeholder charrette",
      "Illustrative site massing & open-space plan",
      "Phasing & infrastructure trigger matrix",
      "Stakeholder alignment summary report",
    ],
    timeline: "3–4 Weeks",
    isIllustrative: true,
  },
  {
    slug: "bim-cad-standards-toolkit",
    sku: "WGM-SOL-402",
    title: "Enterprise BIM & CAD Standards Toolkit",
    category: "Digital Toolkits",
    price: 3600,
    billingUnit: "Digital Framework License (Illustrative)",
    shortDescription:
      "Standardized Civil 3D, GIS, and QA/QC digital delivery templates for internal capital project teams.",
    fullDescription:
      "An illustrative digital toolkit establishing consistent layer naming, coordinate governance, and submittals QA across internal engineering teams and external design consultants.",
    image: "/images/about-studio.jpg",
    gallery: ["/images/about-studio.jpg", "/images/service-advisory.jpg"],
    deliverables: [
      "Civil 3D & CAD layer/template library",
      "GIS attribute schema & metadata guide",
      "Submittal QA/QC checklist suite",
      "Team onboarding walkthrough session",
    ],
    timeline: "1–2 Weeks",
    isIllustrative: true,
  },
];
