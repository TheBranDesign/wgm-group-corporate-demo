export interface ProjectItem {
  slug: string;
  title: string;
  category: "Infrastructure" | "Urban Planning" | "Environmental" | "Civic Architecture";
  locationLabel: string;
  timeframeLabel: string;
  isIllustrative: boolean;
  featured?: boolean;
  summary: string;
  image: string;
  challenge: string;
  approach: string;
  outcomes: string[];
  disciplines: string[];
}

export const projectCategories = [
  "All",
  "Infrastructure",
  "Urban Planning",
  "Environmental",
  "Civic Architecture",
] as const;

export const projectsData: ProjectItem[] = [
  {
    slug: "riverfront-civic-corridor",
    title: "Riverfront Civic Corridor & Multimodal Bridge",
    category: "Infrastructure",
    locationLabel: "Illustrative Municipal Case Study",
    timeframeLabel: "Multi-Phase Concept",
    isIllustrative: true,
    featured: true,
    summary:
      "A unified transit, pedestrian, and utility crossing designed to reconnect a downtown commercial core with an emerging riverfront district.",
    image: "/images/service-infrastructure.jpg",
    challenge:
      "Aging crossing infrastructure created a bottleneck for transit, cyclists, and emergency vehicles while exposing adjacent embankments to seasonal high-water events.",
    approach:
      "Combined structural bridge engineering with integrated subsurface utility conduits, architectural lighting, and terraced riparian bank stabilization in a single phased delivery package.",
    outcomes: [
      "Separated multimodal deck improving pedestrian and transit safety",
      "Integrated utility corridor eliminating future street-cut disruptions",
      "Phased construction sequencing maintaining active traffic flow",
    ],
    disciplines: ["Civil Engineering", "Transportation", "Landscape Architecture"],
  },
  {
    slug: "meridian-mixed-use-district",
    title: "Meridian Mixed-Use District Master Plan",
    category: "Urban Planning",
    locationLabel: "Illustrative Commercial Concept",
    timeframeLabel: "Master Plan & Entitlements",
    isIllustrative: true,
    summary:
      "Transforming an underutilized industrial parcel into a walkable mixed-use neighborhood anchored by a central greenway spine.",
    image: "/images/service-planning.jpg",
    challenge:
      "Legacy zoning, fragmented parcel ownership, and outdated stormwater capacity stalled private investment across a 42-acre urban infill site.",
    approach:
      "Authored a form-based master plan, regional detention strategy, and phased infrastructure financing framework aligned with municipal growth goals.",
    outcomes: [
      "Cohesive 42-acre entitlement framework ready for phased vertical development",
      "Centralized greenway corridor serving both mobility and stormwater retention",
      "Clear public-private infrastructure cost allocation model",
    ],
    disciplines: ["Land Planning", "GIS & Surveying", "Water Resources"],
  },
  {
    slug: "harbor-stormwater-terrace",
    title: "Civic Waterfront Plaza & Stormwater Park",
    category: "Environmental",
    locationLabel: "Illustrative Environmental Concept",
    timeframeLabel: "Design & Permitting",
    isIllustrative: true,
    summary:
      "Dual-purpose civic waterfront park engineered to capture, filter, and detain urban runoff while creating an iconic public gathering space.",
    image: "/images/project-civic.jpg",
    challenge:
      "High-intensity storm events overwhelmed legacy outfalls, discharging untreated urban runoff into sensitive receiving waters.",
    approach:
      "Designed terraced granite and native wetland retention basins beneath cantilevered timber pavilions, turning hydraulic infrastructure into a civic amenity.",
    outcomes: [
      "Nature-based bio-filtration integrated into high-traffic public space",
      "Reduced peak hydraulic loading on downstream municipal mains",
      "Year-round pedestrian promenade with low-energy architectural lighting",
    ],
    disciplines: ["Environmental", "Water Resources", "Landscape Architecture"],
  },
  {
    slug: "enterprise-hq-campus-modernization",
    title: "Enterprise Headquarters & Innovation Campus",
    category: "Civic Architecture",
    locationLabel: "Illustrative Corporate Concept",
    timeframeLabel: "Site & Advisory Concept",
    isIllustrative: true,
    summary:
      "Site engineering, arrival plaza architecture, and smart campus utility backbone for a next-generation corporate headquarters.",
    image: "/images/hero-architecture.jpg",
    challenge:
      "A steep, constrained urban site required seamless executive arrival, subsurface parking access, and high-reliability utility redundancy.",
    approach:
      "Leveraged 3D LiDAR reality capture and BIM coordination to sculpt a tiered stone arrival plaza with concealed service logistics and dual-feed power/fiber.",
    outcomes: [
      "Zero-conflict subsurface utility and structural foundation layout",
      "Pedestrian-first civic plaza with permeable paving systems",
      "Streamlined permitting through early digital twin visualization",
    ],
    disciplines: ["A&E Consulting", "Civil Engineering", "GIS & Surveying"],
  },
  {
    slug: "regional-spatial-asset-twin",
    title: "Regional Infrastructure Spatial Twin",
    category: "Infrastructure",
    locationLabel: "Illustrative Geospatial Concept",
    timeframeLabel: "Enterprise GIS Rollout",
    isIllustrative: true,
    summary:
      "Enterprise-wide LiDAR surveying and cloud GIS registry unifying decades of fragmented utility and roadway records.",
    image: "/images/service-advisory.jpg",
    challenge:
      "Siloed CAD drawings and paper as-builts slowed capital planning and increased field excavation risk across multiple municipal departments.",
    approach:
      "Executed high-precision corridor surveying and normalized asset attributes into an interactive 3D web GIS platform for engineering and operations teams.",
    outcomes: [
      "Single source of truth for surface and subsurface asset geometry",
      "Faster capital project scoping and pre-design feasibility checks",
      "Mobile-ready field inspection workflows for maintenance crews",
    ],
    disciplines: ["GIS & CAD Drafting", "Land Surveying", "Strategic Advisory"],
  },
  {
    slug: "studio-collaborative-hub",
    title: "Multi-Disciplinary Design & Engineering Hub",
    category: "Civic Architecture",
    locationLabel: "Illustrative Workplace Concept",
    timeframeLabel: "Workplace & Studio Concept",
    isIllustrative: true,
    summary:
      "Acoustic, daylighting, and collaborative studio layout designed for integrated architecture, engineering, and client co-creation.",
    image: "/images/about-studio.jpg",
    challenge:
      "Dispersed technical teams needed a unified studio environment supporting both deep analytical focus and large-format client design reviews.",
    approach:
      "Configured glass-partitioned review suites around a central model-making and digital visualization gallery with adaptable acoustic zoning.",
    outcomes: [
      "Seamless transition between solo technical work and client charrettes",
      "High-daylight interior reducing artificial lighting demand",
      "Integrated AV and large-format CAD review infrastructure",
    ],
    disciplines: ["A&E Consulting", "Strategic Advisory"],
  },
];
