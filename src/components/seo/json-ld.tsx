import { siteConfig } from "@/lib/site";

/** Organization + Website schema for rich results. Rendered server-side. */
export function OrganizationJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    sameAs: ["https://www.linkedin.com/company/elitesearch-global", "https://twitter.com/elitesearch"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "One Canary Wharf",
      addressLocality: "London",
      postalCode: "E14 5AB",
      addressCountry: "GB",
    },
    areaServed: "Worldwide",
    knowsAbout: [
      "Executive Search",
      "Recruitment Services",
      "Talent Acquisition",
      "Workforce Solutions",
      "HR Consulting",
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON-LD is static and trusted; this is the standard Next.js pattern.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

/** Breadcrumb schema helper for interior pages. */
export function BreadcrumbJsonLd({ items }: { items: { name: string; href: string }[] }) {
  const json = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.url}${item.href}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />;
}

/** JobPosting schema for job detail pages. */
export function JobPostingJsonLd({
  title,
  description,
  location,
  datePosted,
  employmentType,
}: {
  title: string;
  description: string;
  location: string;
  datePosted: string;
  employmentType: string;
}) {
  const json = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title,
    description,
    datePosted,
    employmentType,
    hiringOrganization: {
      "@type": "Organization",
      name: siteConfig.name,
      sameAs: siteConfig.url,
    },
    jobLocation: {
      "@type": "Place",
      address: { "@type": "PostalAddress", addressLocality: location },
    },
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />;
}
