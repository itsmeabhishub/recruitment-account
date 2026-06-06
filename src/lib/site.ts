export const siteConfig = {
  name: "EliteSearch Global",
  shortName: "EliteSearch",
  title: "EliteSearch Global | Executive Search & Recruitment",
  description:
    "EliteSearch Global orchestrates executive placement for the world's most influential organizations, blending data-driven precision with human intuition across 24 global hubs.",
  url: "https://elitesearch.global",
  ogImage: "/og-image.png",
  locale: "en_US",
  email: "contact@elitesearch.global",
  phone: "+44 (0) 20 7946 0123",
  hq: "London Headquarters",
  keywords: [
    "executive search",
    "recruitment services",
    "staffing solutions",
    "talent acquisition",
    "workforce solutions",
    "hiring services",
    "recruitment agency",
    "HR consulting",
    "executive recruitment",
    "C-suite hiring",
    "leadership hiring",
    "global recruitment",
  ],
  twitter: "@elitesearch",
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
  icon?: string;
};

/** Primary navigation — mirrors the header in the source design. */
export const primaryNav: NavItem[] = [
  { label: "Solutions", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "For Employers", href: "/for-employers" },
  { label: "For Candidates", href: "/for-candidates" },
];

/** Mega-menu groupings for the sticky glass nav. */
export const megaMenu: Record<string, NavItem[]> = {
  Solutions: [
    { label: "Executive Search", href: "/services", icon: "diamond", description: "Retained C-suite and board search" },
    { label: "Leadership Hiring", href: "/services", icon: "groups", description: "VP and Director-level talent" },
    { label: "Workforce Consulting", href: "/services", icon: "lightbulb", description: "Org design and retention strategy" },
    { label: "Success Stories", href: "/success-stories", icon: "trending_up", description: "Outcomes and hiring metrics" },
  ],
  Industries: [
    { label: "Technology", href: "/industries", icon: "memory", description: "AI, Cloud & Software leadership" },
    { label: "Financial Services", href: "/industries", icon: "account_balance", description: "Banking, fintech & private equity" },
    { label: "Life Sciences", href: "/industries", icon: "health_and_safety", description: "Biotech & healthcare leaders" },
    { label: "All Practices", href: "/industries", icon: "public", description: "Every global sector we serve" },
  ],
};

export const footerNav = {
  network: {
    title: "Network",
    links: [
      { label: "Global Offices", href: "/contact" },
      { label: "Leadership Team", href: "/leadership" },
      { label: "Practice Areas", href: "/industries" },
      { label: "Partner Program", href: "/for-employers" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Insights", href: "/insights" },
      { label: "Newsletter", href: "/insights" },
      { label: "Candidate Guide", href: "/for-candidates" },
      { label: "Job Board", href: "/jobs" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
      { label: "Candidate Terms", href: "/legal/candidate-terms" },
      { label: "Cookie Policy", href: "/legal/cookies" },
    ],
  },
} as const;
