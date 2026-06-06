export const services = [
  { title: "Executive Search", icon: "diamond", body: "Retained strategic search for Board, C-suite, and senior leadership positions globally." },
  { title: "Leadership Hiring", icon: "groups", body: "Securing VP and Director-level talent to drive your business units and regional operations." },
  { title: "Lateral Hiring", icon: "group_add", body: "Expert recruitment of specialized individual contributors and management professionals." },
  { title: "Permanent Staffing", icon: "badge", body: "Full-time placement services that focus on cultural alignment and long-term retention." },
  { title: "Contract Staffing", icon: "assignment", body: "Agile workforce solutions for project-based requirements and interim leadership needs." },
  { title: "RPO", icon: "hub", body: "End-to-end recruitment process outsourcing to optimize scale, cost, and candidate experience." },
  { title: "Talent Mapping", icon: "map", body: "Deep market intelligence and competitor analysis to identify future leadership pipelines." },
  { title: "Workforce Consulting", icon: "lightbulb", body: "Strategic advisory on organizational design, compensation, and talent retention strategies." },
];

export const homeIndustries = [
  { title: "Technology", icon: "memory", body: "AI, Cloud, and Software Engineering leadership for hyper-growth firms." },
  { title: "Financial Services", icon: "account_balance", body: "Global banking, fintech, and private equity executive search." },
  { title: "Life Sciences", icon: "health_and_safety", body: "Biotech and healthcare administration for global medical leaders." },
  { title: "Consumer Goods", icon: "shopping_bag", body: "Brand and retail leadership for the digital-first era." },
];

export const methodology = [
  { step: 1, title: "Discovery", body: "Defining the ideal profile and cultural requirements." },
  { step: 2, title: "Market Mapping", body: "Scanning global markets for passive and active talent." },
  { step: 3, title: "Initial Vetting", body: "Deep psychological and professional assessment." },
  { step: 4, title: "Shortlisting", body: "Presenting a curated slate of exceptional candidates." },
  { step: 5, title: "Placement", body: "Final negotiations and onboarding integration." },
];

export const employerMethodology = [
  { step: "01", title: "Immersion & Calibration", body: "Deep dive into your culture, strategic goals, and the nuanced DNA of the ideal leader." },
  { step: "02", title: "Market Mapping", body: "Comprehensive landscape analysis of direct competitors and analogous industries." },
  { step: "03", title: "Targeted Outreach", body: "Discreet, peer-to-peer engagement by our senior partners to ignite interest." },
  { step: "04", title: "Psychometric Assessment", body: "Multi-stage vetting including behavioral interviews and leadership benchmarking." },
  { step: "05", title: "Candidate Presentation", body: "A curated shortlist of 3–5 high-potential leaders with detailed dossier reports." },
  { step: "06", title: "Negotiation & Integration", body: "Managing offer closure and a 100-day onboarding support program for success." },
];

export const homeStats = [
  { id: "placements", label: "Placements Made", sub: "Executive leaders placed worldwide.", value: 10000, suffix: "+", compact: true },
  { id: "clients", label: "Enterprise Clients", sub: "Strategic partnerships across 40 countries.", value: 500, suffix: "+", compact: false },
  { id: "retention", label: "Retention Rate", sub: "Our leaders stay longer and impact deeper.", value: 98, suffix: "%", compact: false },
];

export type Sector = { title: string; body: string; icon: string; image: number; large?: boolean };

export const sectors: Sector[] = [
  { title: "Information Technology", body: "Bridging the gap between legacy systems and future-proof innovation with CTOs and Engineering VPs.", icon: "terminal", image: 0, large: true },
  { title: "Banking & Finance", body: "Investment banking, fintech, and asset management leadership.", icon: "account_balance", image: 1 },
  { title: "Healthcare", body: "Pioneering medical and administrative leadership.", icon: "health_and_safety", image: 2 },
  { title: "Manufacturing", body: "Operational excellence for global production.", icon: "precision_manufacturing", image: 3 },
  { title: "Engineering", body: "Infrastructure and design leadership at scale.", icon: "architecture", image: 4 },
  { title: "Consumer & Retail", body: "Driving digital transformation in the global consumer market through visionary leadership.", icon: "shopping_bag", image: 5, large: true },
  { title: "Logistics & Supply Chain", body: "Optimizing the global flow of goods with executives who understand scale and complexity.", icon: "local_shipping", image: 6, large: true },
  { title: "Telecommunications", body: "Connectivity leaders for the next era.", icon: "cell_tower", image: 7 },
  { title: "Energy & Sustainability", body: "Powering the transition to a greener future.", icon: "bolt", image: 8 },
];

export type Leader = {
  name: string;
  role: string;
  bio: string;
  image: number;
  tags?: string[];
  feature?: boolean;
};

export const leaders: Leader[] = [
  {
    name: "Alexander Sterling",
    role: "Founder & CEO",
    bio: "With over 25 years in executive search for Fortune 100 firms, Alexander leads our global vision from the London headquarters, specializing in C-suite digital transformation.",
    image: 0,
    tags: ["Digital Transformation", "Board Advisory"],
    feature: true,
  },
  {
    name: "Elena Rodriguez",
    role: "Managing Director, Americas",
    bio: "Overseeing our New York and São Paulo operations, focusing on Finance and Fintech recruitment.",
    image: 1,
    feature: true,
  },
  {
    name: "David Chen",
    role: "Partner, Asia-Pacific",
    bio: "Specialist in Healthcare & Life Sciences across the APAC region.",
    image: 2,
  },
  {
    name: "Sarah Jenkins",
    role: "Head of Talent Strategy",
    bio: "Architect of our proprietary 'EliteCore' candidate assessment methodology.",
    image: 3,
  },
];

export const insights = [
  {
    tag: "Market Report",
    type: "PDF",
    title: "2024 Executive Compensation: Banking & Finance",
    body: "Detailed breakdown of bonus structures and retention strategies for Tier 1 institutions.",
    meta: "24 Pages",
    date: "May 2024",
    image: 1,
  },
  {
    tag: "Whitepaper",
    type: "PDF",
    title: "The ESG Leadership Gap: Sustainability in the C-Suite",
    body: "How global firms are bridging the expertise void in Chief Sustainability Officer roles.",
    meta: "18 Pages",
    date: "April 2024",
    image: 2,
  },
  {
    tag: "Quarterly Trends",
    type: "PDF",
    title: "Life Sciences Recruitment: Global Mobility Report",
    body: "Tracking the relocation patterns of top R&D executives between major biotech hubs.",
    meta: "32 Pages",
    date: "March 2024",
    image: 3,
  },
];

export const caseStudies = [
  {
    tag: "Fintech",
    title: "Global NeoBank: CEO Succession & Transformation",
    body: "Navigating a critical leadership transition during a high-growth IPO phase. We secured a visionary CEO.",
    metrics: [
      { value: "60 Days", label: "Search to Signature" },
      { value: "100%", label: "Board Alignment" },
    ],
    image: 0,
  },
  {
    tag: "Life Sciences",
    title: "Biotech Giant: Building the R&D Leadership Team",
    body: "A multi-hire engagement involving the recruitment of a CTO, Chief Scientific Officer, and 3 VPs.",
    metrics: [
      { value: "5 key", label: "Executive Hires" },
      { value: "2.5x", label: "Patent Output Inc." },
    ],
    image: 1,
  },
  {
    tag: "SaaS",
    title: "Enterprise SaaS: Scaling for Global Expansion",
    body: "Recruiting a VP of Global Sales and EMEA Managing Director to drive a $500M market expansion.",
    metrics: [
      { value: "150%", label: "EMEA Revenue Growth" },
      { value: "Tier 1", label: "Talent Pedigree" },
    ],
    image: 2,
  },
];

export const offices = [
  { city: "New York", region: "Americas", address: "45th Floor, One World Trade Center, New York, NY 10007" },
  { city: "London", region: "EMEA", address: "One Canary Wharf, London, E14 5AB" },
  { city: "Dubai", region: "Middle East", address: "Index Tower, DIFC, Dubai, UAE" },
  { city: "Singapore", region: "APAC", address: "Marina Bay Financial Centre, Singapore 018981" },
];
