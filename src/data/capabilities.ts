export interface CapabilityItem {
  slug: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  headline: string;
  description: string;
  image: string;
  highlights: string[];
  deliverableFocus: string;
}

export const capabilitiesData: CapabilityItem[] = [
  {
    slug: "integrated-master-planning",
    title: "Integrated Master Planning",
    shortTitle: "Master Planning",
    eyebrow: "01 · Spatial Strategy",
    headline: "Aligning land use, infrastructure, and capital phasing from day one.",
    description:
      "We unite urban designers, civil engineers, and economists around a single spatial model—eliminating late-stage redesigns and accelerating public-private consensus.",
    image: "/images/service-planning.jpg",
    highlights: [
      "Multi-parcel feasibility and entitlement roadmaps",
      "Pedestrian, transit, and freight circulation modeling",
      "Phased utility and capital cost sequencing",
    ],
    deliverableFocus: "Comprehensive District & Campus Frameworks",
  },
  {
    slug: "resilient-infrastructure",
    title: "Resilient Infrastructure Systems",
    shortTitle: "Infrastructure",
    eyebrow: "02 · Civil & Structural",
    headline: "Engineering civic networks built to perform under tomorrow's demands.",
    description:
      "From multimodal corridors to municipal water mains, our illustrative engineering workflow pairs digital 3D coordination with practical field constructability.",
    image: "/images/service-infrastructure.jpg",
    highlights: [
      "Complete-street and multimodal corridor engineering",
      "Subsurface utility conflict resolution via 3D BIM",
      "Lifecycle maintenance and asset durability modeling",
    ],
    deliverableFocus: "Bid-Ready Engineering & Construction Support",
  },
  {
    slug: "spatial-digital-twins",
    title: "Spatial Data & Digital Twins",
    shortTitle: "Spatial & GIS",
    eyebrow: "03 · Geospatial Intelligence",
    headline: "Turning survey-grade reality capture into live executive clarity.",
    description:
      "High-density LiDAR, UAV photogrammetry, and enterprise GIS schemas empower infrastructure owners to inspect conditions, plan capital renewals, and model scenarios.",
    image: "/images/service-advisory.jpg",
    highlights: [
      "Sub-centimeter topographic & ALTA boundary surveys",
      "Cloud-hosted GIS asset registries and web dashboards",
      "3D terrain and subsurface utility twin integration",
    ],
    deliverableFocus: "Enterprise GIS & Reality-Capture Platforms",
  },
  {
    slug: "environmental-water",
    title: "Environmental & Water Stewardship",
    shortTitle: "Water & Ecology",
    eyebrow: "04 · Natural Systems",
    headline: "Integrating watershed resilience directly into site and civic design.",
    description:
      "Our illustrative environmental practice embeds green stormwater infrastructure, riparian restoration, and regulatory permitting early in the project lifecycle.",
    image: "/images/project-civic.jpg",
    highlights: [
      "Hydrologic & hydraulic floodplain modeling",
      "Bio-retention and greenway stormwater parks",
      "Streamlined environmental permitting & compliance",
    ],
    deliverableFocus: "Permitted Watershed & Resilience Programs",
  },
  {
    slug: "capital-governance",
    title: "Capital Program Governance",
    shortTitle: "Capital Advisory",
    eyebrow: "05 · Executive Delivery",
    headline: "Predictable execution for multi-year, multi-stakeholder initiatives.",
    description:
      "Structured stage-gate governance, transparent budget controls, and unified consultant coordination keep complex enterprise programs on schedule.",
    image: "/images/insights-strategy.jpg",
    highlights: [
      "Stage-gate scope, schedule, and risk controls",
      "Public & executive stakeholder alignment workshops",
      "Procurement strategy and vendor performance oversight",
    ],
    deliverableFocus: "Turnkey Program Management & Advisory",
  },
];
