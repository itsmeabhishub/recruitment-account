import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Section, Chip } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/motion/reveal";
import { JobPostingJsonLd, BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { jobs, getJob } from "@/data/jobs";
import { imgJobDetailsSeniorExecutiveRole as img } from "@/data/images";

export function generateStaticParams() {
  return jobs.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return { title: "Role Not Found" };
  return {
    title: `${job.title} — ${job.company}`,
    description: `${job.title} at ${job.company}, ${job.location}. ${job.salary}. Apply confidentially through EliteSearch Global.`,
    alternates: { canonical: `/jobs/${job.slug}` },
    openGraph: { title: `${job.title} | EliteSearch Global`, type: "article" },
  };
}

const responsibilities = [
  "Architect and execute the global financial strategy to support rapid scaling and complex cross-border operations.",
  "Manage investor relations with Tier-1 Venture Capital firms and lead future capital raising initiatives.",
  "Oversee all financial planning, analysis, and reporting, ensuring rigorous compliance with international standards.",
  "Drive M&A activities, from initial target identification through to post-merger financial integration.",
];

const qualifications = ["15+ years of progressive financial leadership", "Previous CFO experience at a high-growth tech firm", "MBA or CPA from a top-tier institution"];
const competencies = ["Capital Markets Expertise", "Strategic Risk Management", "Collaborative Leadership Style"];

export default async function JobDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) notFound();

  const similar = jobs.filter((j) => j.slug !== job.slug).slice(0, 3);

  return (
    <Section rhythm={false} className="bg-surface pb-section-gap pt-12">
      <JobPostingJsonLd
        title={job.title}
        description={`${job.title} at ${job.company}`}
        location={job.location}
        datePosted={new Date(Date.now() - job.postedDays * 86400000).toISOString()}
        employmentType={job.employmentType.toUpperCase().replace("-", "_")}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", href: "/" },
          { name: "Job Board", href: "/jobs" },
          { name: job.title, href: `/jobs/${job.slug}` },
        ]}
      />
      <Container>
        <Link href="/jobs" className="mb-6 inline-flex items-center gap-2 font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant hover:text-secondary">
          <Icon name="arrow_back" className="text-base" /> Back to all jobs
        </Link>

        {/* Header */}
        <Reveal>
          <Chip tone="secondary" className="mb-4">Finance &amp; Venture Capital</Chip>
          <h1 className="mb-3 font-display-xl text-[2.25rem] font-extrabold leading-[1.05] tracking-[-0.02em] text-on-surface sm:text-5xl">
            {job.title}
          </h1>
          <p className="flex flex-wrap items-center gap-5 text-on-surface-variant">
            <span className="flex items-center gap-1.5"><Icon name="location_on" className="text-base text-secondary" /> {job.location}</span>
            <span className="flex items-center gap-1.5"><Icon name="payments" className="text-base text-secondary" /> {job.salary}</span>
            <span className="flex items-center gap-1.5"><Icon name="schedule" className="text-base text-secondary" /> {job.posted}</span>
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
          {/* Main column */}
          <div className="space-y-10">
            <section>
              <h2 className="mb-4 flex items-center gap-3 font-headline-md text-headline-md"><span className="h-6 w-1 rounded bg-secondary" /> The Opportunity</h2>
              <p className="leading-relaxed text-on-surface-variant">
                EliteSearch Global has been exclusively retained by a leading series-C Fintech innovator specializing in
                decentralized finance infrastructure. We are seeking a visionary {job.title} to lead the organization
                through its next phase of exponential growth, including international expansion and preparation for a
                potential public offering within the next 24–36 months.
              </p>
            </section>

            <section>
              <h2 className="mb-4 flex items-center gap-3 font-headline-md text-headline-md"><span className="h-6 w-1 rounded bg-secondary" /> Key Responsibilities</h2>
              <ul className="space-y-4">
                {responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 text-on-surface-variant">
                    <Icon name="check_circle" className="mt-0.5 shrink-0 text-secondary" /> {r}
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-surface-container-low p-8">
              <h2 className="mb-6 font-headline-md text-headline-md">Candidate Requirements</h2>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="mb-3 font-label-sm text-label-sm uppercase tracking-widest text-secondary">Qualifications</h3>
                  <ul className="space-y-3 text-on-surface-variant">
                    {qualifications.map((q) => (
                      <li key={q}>• {q}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-3 font-label-sm text-label-sm uppercase tracking-widest text-secondary">Core Competencies</h3>
                  <ul className="space-y-3 text-on-surface-variant">
                    {competencies.map((c) => (
                      <li key={c}>• {c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="mb-4 flex items-center gap-3 font-headline-md text-headline-md"><span className="h-6 w-1 rounded bg-secondary" /> About the Company</h2>
              <div className="relative mb-4 h-64 overflow-hidden rounded-2xl">
                <Image src={img[0].src} alt={img[0].alt} fill sizes="(max-width:1024px) 100vw, 60vw" className="object-cover" />
              </div>
              <p className="leading-relaxed text-on-surface-variant">
                Our client is a pioneer in the Fintech space, currently valued at $1.5B with a footprint across four
                continents. They foster a culture of radical transparency and intellectual rigor, attracting the
                sharpest minds in engineering and finance to redefine the global economic landscape.
              </p>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-6 shadow-ambient">
              <h2 className="font-headline-md text-xl font-semibold">Ready to Lead?</h2>
              <p className="mt-2 text-sm text-on-surface-variant">
                This position is highly confidential. Please submit your credentials for a private consultation.
              </p>
              <Button href="/contact" variant="dark" className="mt-5 w-full">Apply Privately</Button>
              <Button href="/contact" variant="outline" className="mt-3 w-full">Save to Shortlist</Button>
              <div className="mt-5 flex items-center justify-center gap-6 border-t border-outline-variant/40 pt-4 text-sm text-on-surface-variant">
                <button className="flex items-center gap-1.5 hover:text-secondary"><Icon name="share" className="text-base" /> Share</button>
                <button className="flex items-center gap-1.5 hover:text-secondary"><Icon name="flag" className="text-base" /> Report</button>
              </div>
            </div>

            <div className="rounded-2xl bg-surface-container-low p-6">
              <p className="mb-3 font-label-sm text-label-sm uppercase tracking-widest text-secondary">Your Dedicated Consultant</p>
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-on-primary"><Icon name="person" /></span>
                <div>
                  <p className="font-bold text-on-surface">Alexandra Sterling</p>
                  <p className="text-sm text-on-surface-variant">Senior Partner, Financial Services</p>
                </div>
              </div>
              <p className="mt-4 text-sm italic text-on-surface-variant">
                &ldquo;I am managing this search exclusively. Reach out for a discreet discussion about the role and your
                career goals.&rdquo;
              </p>
              <Link href="/contact" className="mt-3 inline-flex items-center gap-1.5 font-bold text-secondary hover:gap-2">
                <Icon name="mail" className="text-base" /> Contact Alexandra
              </Link>
            </div>

            <div>
              <p className="mb-3 font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">Similar Executive Roles</p>
              <ul className="space-y-4">
                {similar.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/jobs/${s.slug}`} className="group block">
                      <span className="block font-semibold text-on-surface group-hover:text-secondary">{s.title}</span>
                      <span className="block text-sm text-on-surface-variant">{s.company} • {s.location.split("(")[0].trim()}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
