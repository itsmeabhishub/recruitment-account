import type { Metadata } from "next";
import Image from "next/image";
import { Container, Section, Chip } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { CtaBand } from "@/components/sections/cta-band";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { employerMethodology } from "@/data/content";
import { imgForEmployersEnterpriseHiringSolutions as img } from "@/data/images";

export const metadata: Metadata = {
  title: "For Employers — Enterprise Hiring Solutions",
  description:
    "EliteSearch Global partners with Fortune 500 enterprises to secure transformative leadership talent through a data-driven, six-step precision methodology.",
  alternates: { canonical: "/for-employers" },
  keywords: ["enterprise recruitment", "hiring solutions", "retained search", "volume hiring", "RPO"],
};

const advantages = [
  { icon: "public", title: "Unrivaled Network", body: "Access 98% of passive candidates through our global database of 2.4 million pre-vetted executive professionals across 40+ countries." },
  { icon: "insights", title: "AI-Driven Insights", body: "We utilize proprietary behavioral analytics and AI-match scoring to ensure cultural alignment and performance predictability." },
  { icon: "verified", title: "Elite Retention", body: "Our placements have a 96% retention rate after 24 months, significantly exceeding the industry standard for executive roles." },
];

export default function ForEmployersPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "For Employers", href: "/for-employers" }]} />

      {/* Hero with mandates card */}
      <Section rhythm={false} className="bg-surface pb-16 pt-16">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-secondary-fixed px-4 py-1.5 font-label-sm text-label-sm uppercase tracking-widest text-on-secondary-fixed-variant">
              <Icon name="bolt" className="text-base" /> Global Executive Search
            </span>
            <h1 className="mb-6 font-display-xl text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.02em] text-on-surface sm:text-5xl">
              The Precision Lead for <span className="text-secondary">C-Suite</span> Success.
            </h1>
            <p className="mb-8 max-w-xl font-body-lg text-body-lg text-on-surface-variant">
              EliteSearch Global partners with Fortune 500 enterprises to secure the world&apos;s most transformative
              leadership talent through data-driven methodology and exclusive networks.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="/contact">
                Request Talent Brief <Icon name="arrow_forward" />
              </Button>
              <Button href="#methodology" variant="outline">
                Our Method
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-6 shadow-ambient-lg">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-headline-md text-lg font-semibold">Active Mandates</h2>
                <Chip tone="secondary">Q4 2024</Chip>
              </div>
              <ul className="space-y-3">
                {[
                  { icon: "deployed_code", role: "Chief Technology Officer", co: "FinTech | New York", status: "Shortlisting" },
                  { icon: "inventory_2", role: "VP Global Operations", co: "Logistics | Singapore", status: "Interview" },
                ].map((m) => (
                  <li key={m.role} className="flex items-center gap-3 rounded-xl border border-outline-variant/30 p-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-on-primary">
                      <Icon name={m.icon} className="text-xl" />
                    </span>
                    <span className="flex-1">
                      <span className="block font-semibold text-on-surface">{m.role}</span>
                      <span className="block text-sm text-on-surface-variant">{m.co}</span>
                    </span>
                    <Chip tone="neutral" className="text-secondary">{m.status}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Why leaders choose us */}
      <Section className="bg-surface">
        <Container>
          <Reveal className="mb-12 text-center">
            <h2 className="font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">
              Why Industry Leaders Choose EliteSearch
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-secondary" />
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {advantages.map((a) => (
              <RevealItem key={a.title}>
                <div className="h-full rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-8 text-center shadow-ambient">
                  <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <Icon name={a.icon} className="text-2xl" />
                  </span>
                  <h3 className="mb-3 font-headline-md text-xl font-semibold">{a.title}</h3>
                  <p className="text-on-surface-variant">{a.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* 6-step methodology (dark) */}
      <Section id="methodology" className="bg-primary text-on-primary">
        <Container>
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="mb-4 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">
              Our 6-Step Precision Methodology
            </h2>
            <p className="text-on-primary/70">
              We don&apos;t just fill reserves; we engineer placements. Our methodology is rooted in rigorous search
              protocols and stakeholder alignment.
            </p>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
            {employerMethodology.map((m) => (
              <RevealItem key={m.step}>
                <div className="flex gap-5 border-t border-on-primary/10 pt-6">
                  <span className="font-display-xl text-3xl font-extrabold text-on-primary/20">{m.step}</span>
                  <div>
                    <h3 className="mb-1 font-headline-md text-lg font-semibold">{m.title}</h3>
                    <p className="text-on-primary/70">{m.body}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-10 inline-flex items-center gap-4 rounded-xl bg-tertiary-container px-6 py-4">
            <Icon name="speed" className="text-secondary-fixed-dim" />
            <span className="text-sm text-on-primary/70">Average time-to-hire for Executive Search</span>
            <span className="font-bold text-on-primary">42 Days</span>
          </Reveal>
        </Container>
      </Section>

      {/* Talent pipeline visualization */}
      <Section className="bg-surface">
        <Container>
          <Reveal className="mb-12 flex items-end justify-between">
            <h2 className="font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">
              Visualizing Your Talent Pipeline
            </h2>
            <span className="hidden items-center gap-1 font-bold text-secondary md:inline-flex">
              View Demo Dashboard <Icon name="arrow_forward" className="text-base" />
            </span>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-ambient">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-semibold">Candidate Funnel</h3>
                <Icon name="filter_list" className="text-on-surface-variant" />
              </div>
              <div className="space-y-3">
                {[
                  { label: "Identified", value: "482", w: "100%", tone: "bg-surface-container" },
                  { label: "Engaged", value: "126", w: "62%", tone: "bg-surface-container-high" },
                  { label: "Interviewed", value: "38", w: "40%", tone: "bg-secondary text-on-primary" },
                  { label: "Shortlist", value: "5", w: "18%", tone: "bg-primary text-on-primary" },
                ].map((row) => (
                  <div key={row.label} className={`flex items-center justify-between rounded-lg px-4 py-3 ${row.tone}`} style={{ width: row.w }}>
                    <span className="text-sm font-medium">{row.label}</span>
                    <span className="rounded bg-white/20 px-2 py-0.5 text-xs font-bold">{row.value}</span>
                  </div>
                ))}
              </div>
            </Reveal>
            <div className="grid grid-cols-1 gap-6">
              <Reveal delay={0.1} className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-ambient">
                <p className="mb-4 text-sm font-medium text-on-surface-variant">Global Distribution</p>
                <div className="relative h-28 overflow-hidden rounded-xl">
                  <Image src={img[2]?.src ?? img[0].src} alt={img[2]?.alt ?? "Global distribution"} fill sizes="50vw" className="object-cover opacity-80" />
                </div>
                <div className="mt-6">
                  <CountUp value={94} suffix="%" className="font-display-xl text-4xl font-extrabold text-secondary" />
                  <p className="text-sm text-on-surface-variant">Quality of Hire</p>
                </div>
              </Reveal>
              <Reveal delay={0.2} className="flex items-center gap-4 rounded-2xl bg-primary p-6 text-on-primary">
                <Icon name="shield" className="text-secondary-fixed-dim" filled />
                <div>
                  <p className="font-semibold">Screening</p>
                  <p className="text-sm text-on-primary/70">Rigorous background and reference auditing integrated.</p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Enterprise-scale solutions */}
      <Section className="bg-surface">
        <Container>
          <Reveal className="mb-10">
            <h2 className="mb-3 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">
              Enterprise-Scale Solutions
            </h2>
            <p className="max-w-2xl text-on-surface-variant">
              From niche executive mandates to high-volume recruitment process outsourcing, we scale with your business
              objectives.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                img: 0,
                title: "Retained Executive Search",
                body: "Exclusive, consultant-led search for critical leadership roles. We provide dedicated resources and a 100% success guarantee on every mandate.",
                points: ["C-Suite & board level", "Confidential replacements", "Succession planning"],
                cta: "Download Search Prospectus",
                variant: "outline" as const,
              },
              {
                img: 1,
                title: "Volume & Project Hiring",
                body: "Rapidly scale entire departments or new market entries. Our agile teams deploy at scale to fill multiple mid-to-senior roles simultaneously.",
                points: ["High-volume RPO", "NPO (Recruitment Process Outsourcing)", "Cost Per Hire Optimization"],
                cta: "Request Volume Quote",
                variant: "dark" as const,
              },
            ].map((card) => (
              <Reveal key={card.title} className="overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest shadow-ambient">
                <div className="relative h-48">
                  <Image src={img[card.img].src} alt={img[card.img].alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
                </div>
                <div className="p-8">
                  <h3 className="mb-3 font-headline-md text-xl font-semibold">{card.title}</h3>
                  <p className="mb-5 text-on-surface-variant">{card.body}</p>
                  <ul className="mb-6 space-y-2">
                    {card.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-on-surface-variant">
                        <Icon name="check_circle" className="text-base text-secondary" /> {p}
                      </li>
                    ))}
                  </ul>
                  <Button href="/contact" variant={card.variant} className="w-full">
                    {card.cta}
                  </Button>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Ready to Secure Your Next Leader?"
        subtitle="Speak with one of our Senior Managing Partners today for a confidential consultation regarding your executive talent needs."
        actions={[
          { label: "Book Consultation", href: "/contact" },
          { label: "Call Global HQ", href: "/contact", variant: "glass" },
        ]}
      />
    </>
  );
}
