export type WorkMode = "On-site" | "Remote" | "Hybrid";
export type EmploymentType = "Full-time" | "Contract" | "Consulting";

export type Job = {
  slug: string;
  title: string;
  company: string;
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  industry: string;
  salary: string;
  salaryValue: number;
  posted: string;
  postedDays: number;
  icon: string;
  featured?: boolean;
  isNew?: boolean;
  confidential?: boolean;
};

export const jobs: Job[] = [
  {
    slug: "chief-technology-officer-stratosphere-ai",
    title: "Chief Technology Officer",
    company: "Stratosphere AI",
    location: "San Francisco, CA (Remote)",
    workMode: "Remote",
    employmentType: "Full-time",
    industry: "Technology",
    salary: "$320,000 - $450,000",
    salaryValue: 320000,
    posted: "Posted 2 days ago",
    postedDays: 2,
    icon: "deployed_code",
    isNew: true,
  },
  {
    slug: "vp-global-compliance-vanguard-finance",
    title: "VP of Global Compliance",
    company: "Vanguard Finance Group",
    location: "London, UK",
    workMode: "On-site",
    employmentType: "Full-time",
    industry: "Financial Services",
    salary: "£280,000 + Equity",
    salaryValue: 350000,
    posted: "Posted 5 days ago",
    postedDays: 5,
    icon: "account_balance",
  },
  {
    slug: "director-product-strategy-horizon-ventures",
    title: "Director of Product Strategy",
    company: "Horizon Ventures",
    location: "New York, NY (Hybrid)",
    workMode: "Hybrid",
    employmentType: "Full-time",
    industry: "Technology",
    salary: "$240,000 - $310,000",
    salaryValue: 240000,
    posted: "Posted 3 days ago",
    postedDays: 3,
    icon: "star",
    featured: true,
    confidential: true,
  },
  {
    slug: "medical-director-oncology-biolumina",
    title: "Medical Director, Oncology",
    company: "Biolumina Pharmaceuticals",
    location: "Zurich, Switzerland",
    workMode: "On-site",
    employmentType: "Full-time",
    industry: "Life Sciences",
    salary: "CHF 350,000 + Performance",
    salaryValue: 380000,
    posted: "Posted 1 week ago",
    postedDays: 7,
    icon: "medical_services",
  },
  {
    slug: "chief-financial-officer-cfo",
    title: "Chief Financial Officer (CFO)",
    company: "Confidential — Series-C Fintech",
    location: "New York, NY (Hybrid)",
    workMode: "Hybrid",
    employmentType: "Full-time",
    industry: "Financial Services",
    salary: "$350k - $450k + Equity",
    salaryValue: 350000,
    posted: "Posted 2 days ago",
    postedDays: 2,
    icon: "payments",
    confidential: true,
  },
  {
    slug: "chief-operating-officer-meridian",
    title: "Chief Operating Officer",
    company: "Meridian Industrial Group",
    location: "Singapore",
    workMode: "On-site",
    employmentType: "Full-time",
    industry: "Manufacturing",
    salary: "$300,000 - $400,000",
    salaryValue: 300000,
    posted: "Posted 4 days ago",
    postedDays: 4,
    icon: "factory",
  },
  {
    slug: "head-of-data-science-nimbus",
    title: "Head of Data Science",
    company: "Nimbus Cloud Systems",
    location: "Berlin, Germany (Remote)",
    workMode: "Remote",
    employmentType: "Contract",
    industry: "Technology",
    salary: "€220,000 + Bonus",
    salaryValue: 250000,
    posted: "Posted 6 days ago",
    postedDays: 6,
    icon: "monitoring",
  },
  {
    slug: "general-counsel-aurora-retail",
    title: "General Counsel",
    company: "Aurora Retail Holdings",
    location: "Austin, TX",
    workMode: "Hybrid",
    employmentType: "Consulting",
    industry: "Consumer Goods",
    salary: "$280,000 - $360,000",
    salaryValue: 280000,
    posted: "Posted 1 week ago",
    postedDays: 8,
    icon: "gavel",
  },
];

export const jobIndustries = [
  "All Industries",
  "Technology",
  "Financial Services",
  "Life Sciences",
  "Manufacturing",
  "Consumer Goods",
] as const;

export function getJob(slug: string) {
  return jobs.find((j) => j.slug === slug);
}
