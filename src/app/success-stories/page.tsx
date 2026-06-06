import type { Metadata } from "next";
import Image from "next/image";
import { Container, Section, Chip } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { CtaBand } from "@/components/sections/cta-band";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { caseStudies } from "@/data/content";
import { imgSuccessStoriesHiringOutcomesMetrics as img } from "@/data/images";

export const metadata: Metadata = {
  title: "Success Stories — Hiring Outcomes & Metrics",
  description:
    "Discover how EliteSearch Global partners with Fortune 500 enterprises and high-growth scale-ups to secure executive talent that drives market dominance.",
  alternates: { canonical: "/success-stories" },
  keywords: ["case studies", "hiring outcomes", "executive placements", "recruitment results"],
};

const sectors = [
  { icon: "account_balance", title: "Finance", body: "94% successful placement of MD and Partner-level talent in Private Equity." },
  { icon: "precision_manufacturing", title: "Manufacturing", body: "Optimized supply chain leadership for 12 of the Fortune 500 industrials." },
  { icon: "health_and_safety", title: "Healthcare", body: "Securing Chief Medical Officers for pioneering gene therapy scale-ups." },
  { icon: "shopping_bag", title: "Consumer", body: "Digital transformation leadership for legacy retail conglomerates." },
];

export default function SuccessStoriesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Success Stories", href: "/success-stories" }]} />

      <Section rhythm={false} className="bg-surface pb-12 pt-16">
        <Container>
          <Reveal className="max-w-3xl">
            <span className="mb-3 inline-block font-label-sm text-label-sm uppercase tracking-widest text-secondary">Our Impact</span>
            <h1 className="mb-5 font-display-xl text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.02em] text-on-surface sm:text-5xl">
              Global Success <span className="text-secondary">Defined by Precision.</span>
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              Discover how EliteSearch Global partners with Fortune 500 enterprises and high-growth scale-ups to secure
              the executive talent that drives market dominance.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Metrics band */}
      <Section rhythm={false} className="pb-16">
        <Container>
          <Reveal className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl bg-surface-container-lowest p-8 shadow-ambient lg:col-span-2">
              <Icon name="rocket_launch" className="mb-4 text-3xl text-secondary" />
              <h2 className="mb-3 font-headline-md text-headline-md">Transforming the Executive Search Lifecycle</h2>
              <p className="mb-6 text-on-surface-variant">Through our proprietary AI-driven vetting process, we&apos;ve redefined the industry standard for time-to-hire without compromising on cultural alignment.</p>
              <div className="flex flex-wrap gap-12">
                <div><CountUp value={30} suffix="%" className="font-display-xl text-4xl font-extrabold text-secondary" /><p className="text-sm text-on-surface-variant">Reduction in Average Time-to-Hire</p></div>
                <div><CountUp value={98} suffix="%" className="font-display-xl text-4xl font-extrabold text-secondary" /><p className="text-sm text-on-surface-variant">Placement Retention (24+ Months)</p></div>
              </div>
            </div>
            <div className="flex flex-col gap-6">
              <div className="flex-1 rounded-2xl bg-primary p-8 text-on-primary">
                <p className="font-display-xl text-3xl font-extrabold">$2.4B+</p>
                <p className="mt-1 text-sm text-on-primary/70">Cumulative Revenue Impact for Clients in 2023</p>
              </div>
              <div className="flex-1 rounded-2xl bg-secondary p-8 text-on-secondary">
                <p className="font-display-xl text-3xl font-extrabold">142</p>
                <p className="mt-1 text-sm text-on-secondary/80">C-Suite Placements in Global Tech Hubs</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Case studies */}
      <Section rhythm={false} className="pb-section-gap">
        <Container>
          <Reveal className="mb-8 flex items-center justify-between">
            <h2 className="font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">Case Studies</h2>
            <div className="flex gap-2">
              <button aria-label="Previous" className="flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant"><Icon name="chevron_left" /></button>
              <button aria-label="Next" className="flex h-9 w-9 items-center justify-center rounded-lg border border-outline-variant text-on-surface-variant"><Icon name="chevron_right" /></button>
            </div>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {caseStudies.map((c) => (
              <RevealItem key={c.title}>
                <article className="group overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest shadow-ambient transition-all hover:-translate-y-1 hover:shadow-ambient-lg">
                  <div className="relative h-44">
                    <Image src={img[c.image].src} alt={img[c.image].alt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" />
                    <Chip tone="dark" className="absolute left-4 top-4">{c.tag}</Chip>
                  </div>
                  <div className="p-6">
                    <h3 className="mb-2 font-headline-md text-lg font-semibold">{c.title}</h3>
                    <p className="text-sm text-on-surface-variant">{c.body}</p>
                    <div className="mt-5 flex gap-8 border-t border-outline-variant/30 pt-4">
                      {c.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="font-headline-md text-lg font-bold text-secondary">{m.value}</p>
                          <p className="text-xs text-on-surface-variant">{m.label}</p>
                        </div>
                      ))}
                    </div>
                    <button className="mt-4 inline-flex items-center gap-1 font-bold text-secondary hover:gap-2">Read Full Case Study <Icon name="arrow_forward" className="text-base" /></button>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Big quote */}
      <Section className="bg-surface-container">
        <Container>
          <Reveal className="relative">
            <span className="pointer-events-none absolute right-0 top-0 font-display-xl text-[12rem] leading-none text-secondary/10">&rdquo;</span>
            <span className="font-display-xl text-5xl font-extrabold text-secondary">&ldquo;</span>
            <blockquote className="mt-2 max-w-4xl font-quote text-2xl italic leading-relaxed text-on-surface md:text-3xl">
              EliteSearch Global doesn&apos;t just fill seats; they architect leadership teams. Their understanding of
              our complex regulatory environment combined with their global reach made them the only partner capable of
              delivering our current C-suite.
            </blockquote>
            <footer className="mt-8 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-on-primary"><Icon name="person" /></span>
              <div>
                <p className="font-bold text-on-surface">Marcus Thornton</p>
                <p className="text-sm text-on-surface-variant">Chairman &amp; Founder, Venturi Global Logistics</p>
              </div>
            </footer>
          </Reveal>
        </Container>
      </Section>

      {/* Sectors */}
      <Section className="bg-surface text-center">
        <Container>
          <Reveal className="mb-12">
            <h2 className="mb-3 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">Excellence Across Every Sector</h2>
            <p className="mx-auto max-w-2xl text-on-surface-variant">Our deep industry expertise allows us to navigate the unique challenges of specialized markets.</p>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sectors.map((s) => (
              <RevealItem key={s.title}>
                <div className="h-full rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 text-left shadow-ambient">
                  <Icon name={s.icon} className="mb-4 text-2xl text-secondary" />
                  <h3 className="mb-2 font-headline-md text-lg font-semibold">{s.title}</h3>
                  <p className="text-sm text-on-surface-variant">{s.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CtaBand
        title="Ready to author your next success story?"
        subtitle="Partner with the executive search firm that prioritizes precision over volume."
        actions={[
          { label: "Inquire About Services", href: "/contact" },
          { label: "View Our Practices", href: "/industries", variant: "glass" },
        ]}
      />
    </>
  );
}
