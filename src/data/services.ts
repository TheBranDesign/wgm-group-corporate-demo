export interface ServiceItem {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  featured?: boolean;
  deliverables: string[];
  methodology: { step: string; detail: string }[];
  relatedCapabilitySlug: string;
}

export const servicesData: ServiceItem[] = [
  {
    slug: "civil-infrastructure-engineering",
    title: "Civil & Infrastructure Engineering",
    category: "Core Engineering",
    featured: true,
    shortDescription:
      "Resilient transportation corridors, utility networks, and municipal infrastructure engineered for multi-decade performance.",
    fullDescription:
      "Our illustrative civil and infrastructure practice integrates structural rigor with lifecycle cost discipline. From complex urban utility replacements to multimodal transit corridors, every system is modeled for constructability, regulatory clarity, and long-term operational reliability.",
    image: "/images/service-infrastructure.jpg",
    deliverables: [
      "Corridor & Streetscape Engineering",
      "Potable Water & Wastewater Systems",
      "Stormwater Conveyance & Detention",
      "Construction Administration & QA",
    ],
    methodology: [
      {
        step: "01. System Diagnostics",
        detail: "Comprehensive field reconnaissance, utility mapping, and capacity modeling.",
      },
      {
        step: "02. Integrated Design",
        detail: "BIM and civil 3D coordination across structural, hydraulic, and transit layers.",
      },
      {
        step: "03. Constructability Review",
        detail: "Phasing strategies that minimize civic disruption and protect capital budgets.",
      },
    ],
    relatedCapabilitySlug: "resilient-infrastructure",
  },
  {
    slug: "urban-land-planning",
    title: "Urban & Land Planning",
    category: "Planning & Masterworks",
    featured: true,
    shortDescription:
      "Strategic master plans, mixed-use districts, and entitlement frameworks that align civic vision with economic viability.",
    fullDescription:
      "We structure land use frameworks that balance density, mobility, ecological stewardship, and market feasibility. Each master plan is built to navigate public review smoothly while preserving architectural flexibility for future phases.",
    image: "/images/service-planning.jpg",
    deliverables: [
      "District & Campus Master Planning",
      "Zoning & Entitlement Strategy",
      "Public Stakeholder Facilitation",
      "Phased Infrastructure Sequencing",
    ],
    methodology: [
      {
        step: "01. Context & Market Alignment",
        detail: "Evaluating parcel constraints, policy frameworks, and regional growth drivers.",
      },
      {
        step: "02. Spatial Framework",
        detail: "Iterative massing, circulation, and open-space network design.",
      },
      {
        step: "03. Implementation Roadmap",
        detail: "Clear phasing, governance, and capital-improvement schedules.",
      },
    ],
    relatedCapabilitySlug: "integrated-master-planning",
  },
  {
    slug: "environmental-water-stewardship",
    title: "Environmental & Water Stewardship",
    category: "Natural Systems",
    shortDescription:
      "Watershed restoration, regulatory permitting, and climate-resilient water resource management.",
    fullDescription:
      "Balancing built-environment growth with ecological integrity requires early scientific insight. This illustrative practice area covers hydrological modeling, wetland mitigation, environmental permitting, and sustainable water resource strategy.",
    image: "/images/project-civic.jpg",
    deliverables: [
      "Hydrologic & Hydraulic Modeling",
      "Environmental Impact Assessments",
      "Wetland & Riparian Restoration",
      "Water Rights & Allocation Advisory",
    ],
    methodology: [
      {
        step: "01. Baseline Ecology",
        detail: "Field sampling, watershed telemetry, and regulatory constraint mapping.",
      },
      {
        step: "02. Mitigation Architecture",
        detail: "Nature-based retention and green infrastructure integration.",
      },
      {
        step: "03. Long-Term Monitoring",
        detail: "Measurable compliance metrics and adaptive stewardship plans.",
      },
    ],
    relatedCapabilitySlug: "environmental-water",
  },
  {
    slug: "architectural-site-design",
    title: "Architectural & Landscape Design",
    category: "Design Studio",
    shortDescription:
      "Human-centered civic plazas, commercial campuses, and enduring landscape architecture.",
    fullDescription:
      "Where engineering meets placemaking, our illustrative design studio crafts civic spaces, streetscapes, and site architecture that elevate everyday experience while meeting rigorous durability and maintenance standards.",
    image: "/images/about-studio.jpg",
    deliverables: [
      "Civic Plazas & Waterfronts",
      "Commercial Campus Site Design",
      "Native & Low-Water Planting Systems",
      "Architectural Lighting & Wayfinding",
    ],
    methodology: [
      {
        step: "01. Site Immersion",
        detail: "Microclimate, solar orientation, and pedestrian flow analysis.",
      },
      {
        step: "02. Material & Form",
        detail: "Durable regional materials paired with timeless geometric clarity.",
      },
      {
        step: "03. Stewardship Detailing",
        detail: "Low-maintenance detailing engineered for four-season resilience.",
      },
    ],
    relatedCapabilitySlug: "integrated-master-planning",
  },
  {
    slug: "gis-surveying-spatial",
    title: "GIS, Surveying & Spatial Intelligence",
    category: "Digital & Geospatial",
    shortDescription:
      "High-precision topographic surveying, LiDAR capture, and enterprise GIS decision platforms.",
    fullDescription:
      "Accurate spatial data is the bedrock of zero-surprise project delivery. This illustrative discipline pairs field surveying precision with cloud-ready GIS dashboards and 3D digital twin workflows.",
    image: "/images/service-advisory.jpg",
    deliverables: [
      "Boundary & ALTA/NSPS Surveying",
      "UAV Photogrammetry & LiDAR",
      "Enterprise GIS Asset Registries",
      "3D Topographic Digital Twins",
    ],
    methodology: [
      {
        step: "01. High-Density Capture",
        detail: "Multi-sensor field surveying and aerial point-cloud acquisition.",
      },
      {
        step: "02. Spatial Normalization",
        detail: "Unified coordinate systems and attribute-rich GIS schemas.",
      },
      {
        step: "03. Executive Visualization",
        detail: "Interactive web maps and asset health intelligence for stakeholders.",
      },
    ],
    relatedCapabilitySlug: "spatial-digital-twins",
  },
  {
    slug: "strategic-capital-advisory",
    title: "Strategic Advisory & Capital Delivery",
    category: "Enterprise Advisory",
    shortDescription:
      "Program management, feasibility diagnostics, and owner's representation for complex capital initiatives.",
    fullDescription:
      "Designed for executive teams and public agencies navigating multi-year capital programs, this illustrative advisory model unifies scope governance, schedule risk modeling, and vendor coordination under a single accountable lens.",
    image: "/images/insights-strategy.jpg",
    deliverables: [
      "Capital Program Governance",
      "Feasibility & Cost-Risk Modeling",
      "Procurement & Bid Packaging",
      "Executive Stakeholder Reporting",
    ],
    methodology: [
      {
        step: "01. Governance Charter",
        detail: "Aligning executive KPIs, budget guardrails, and decision gates.",
      },
      {
        step: "02. Risk-Adjusted Forecasting",
        detail: "Continuous schedule and escalation tracking across workstreams.",
      },
      {
        step: "03. Turnkey Handover",
        detail: "Commissioning, documentation, and operational readiness.",
      },
    ],
    relatedCapabilitySlug: "capital-governance",
  },
];
