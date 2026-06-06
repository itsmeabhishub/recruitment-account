import type { Metadata } from "next";
import Image from "next/image";
import { Container, Section } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { CtaBand } from "@/components/sections/cta-band";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { imgAboutUsOurStoryMission as img } from "@/data/images";

export const metadata: Metadata = {
  title: "About Us — Our Story & Mission",
  description:
    "EliteSearch Global elevates global leadership through precision executive recruitment. Discover our mission, our journey since 2014, and the values that guide our work.",
  alternates: { canonical: "/about" },
};

const journey = [
  { year: "2014", title: "Foundation", body: "Established in London as a boutique firm with a focus on Financial Services recruitment for the FTSE 100." },
  { year: "2018", title: "Global Expansion", body: "Opening offices in New York and Singapore to serve a growing roster of multinational Fortune 500 clients." },
  { year: "2024", title: "Digital Transformation", body: "Launching our proprietary AI-driven intelligence platform, maintaining the human touch while leveraging data." },
];

const values = [
  { icon: "verified_user", title: "Integrity", body: "Honesty and discretion are the bedrock of every partnership we forge." },
  { icon: "public", title: "Global Mindset", body: "We navigate cultures and continents to find the right talent." },
  { icon: "insights", title: "Intelligence", body: "Married intuition with proprietary data and cultural intelligence." },
  { icon: "workspace_premium", title: "Commitment", body: "We stay with you long after the placement to ensure enduring success." },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />

      {/* Hero */}
      <section className="relative flex min-h-[460px] items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src={img[0].src} alt={img[0].alt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-container/90 via-primary-container/50 to-transparent" />
        </div>
        <Container className="relative z-10">
          <Reveal className="max-w-2xl text-on-primary">
            <span className="mb-4 inline-block font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim">Our Story</span>
            <h1 className="mb-5 font-display-xl text-[2.5rem] font-extrabold leading-tight tracking-[-0.02em] sm:text-5xl lg:text-display-xl">
              Elevating Global Leadership.
            </h1>
            <p className="max-w-xl font-body-lg text-body-lg text-primary-fixed-dim/80">
              We bridge the gap between visionary organizations and the leaders who shape the future. We blend
              data-driven precision with a pursuit of human capital — elevating engineering and long-term strategic
              success.
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Mission / Vision / Approach */}
      <Section className="bg-surface">
        <Container>
          <RevealGroup className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <RevealItem>
              <div className="h-full rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-10 shadow-ambient">
                <Icon name="rocket_launch" className="mb-4 text-3xl text-secondary" />
                <h2 className="mb-3 font-headline-md text-headline-md">Our Mission</h2>
                <p className="text-on-surface-variant">
                  To empower organizations by securing transformative leaders who define the future. We believe that
                  precision in talent acquisition is not just pivotal — it&apos;s the single greatest engineering effort
                  toward long-term strategic success through human capital.
                </p>
              </div>
            </RevealItem>
            <RevealItem>
              <div className="grid h-full grid-rows-2 gap-6">
                <div className="rounded-2xl bg-primary p-8 text-on-primary">
                  <Icon name="visibility" className="mb-3 text-2xl text-secondary-fixed-dim" />
                  <h2 className="mb-2 font-headline-md text-xl font-semibold">Our Vision</h2>
                  <p className="text-on-primary/70">To be the world&apos;s most trusted partner in executive recruitment, recognized for our unwavering integrity and unparalleled global network.</p>
                </div>
                <div className="rounded-2xl bg-secondary p-8 text-on-secondary">
                  <Icon name="diversity_3" className="mb-3 text-2xl text-on-secondary/80" />
                  <h2 className="mb-2 font-headline-md text-xl font-semibold">Our Approach</h2>
                  <p className="text-on-secondary/80">A discreet, bespoke client strategy. Our team blends global perspective, ensuring 98% placement retention.</p>
                </div>
              </div>
            </RevealItem>
          </RevealGroup>
        </Container>
      </Section>

      {/* Journey timeline */}
      <Section className="bg-surface-container">
        <Container>
          <Reveal className="mb-16 text-center">
            <h2 className="font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">Our Journey</h2>
            <p className="mt-3 text-on-surface-variant">A decade of connecting excellence with opportunity.</p>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {journey.map((j) => (
              <RevealItem key={j.year}>
                <div className="h-full rounded-2xl border border-outline-variant/30 bg-surface p-8">
                  <p className="font-display-xl text-4xl font-extrabold text-secondary">{j.year}</p>
                  <h3 className="mb-2 mt-2 font-headline-md text-lg font-semibold">{j.title}</h3>
                  <p className="text-sm text-on-surface-variant">{j.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Values */}
      <Section className="bg-surface">
        <Container>
          <RevealGroup className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {values.map((v) => (
              <RevealItem key={v.title}>
                <div className="text-center">
                  <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <Icon name={v.icon} className="text-2xl" />
                  </span>
                  <h3 className="mb-2 font-headline-md text-lg font-semibold">{v.title}</h3>
                  <p className="text-sm text-on-surface-variant">{v.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Global network stats */}
      <Section className="bg-primary text-on-primary">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="mb-4 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">Global Network</h2>
            <p className="mb-8 text-on-primary/70">
              Strategically located hubs in the world&apos;s major financial and tech centers, delivering localized
              intelligence with a global perspective.
            </p>
            <div className="flex gap-12">
              <div>
                <CountUp value={14} className="font-display-xl text-5xl font-extrabold text-secondary-fixed-dim" />
                <p className="mt-1 font-label-sm text-label-sm uppercase tracking-widest text-on-primary/60">Global Offices</p>
              </div>
              <div>
                <CountUp value={85} suffix="+" className="font-display-xl text-5xl font-extrabold text-secondary-fixed-dim" />
                <p className="mt-1 font-label-sm text-label-sm uppercase tracking-widest text-on-primary/60">Countries Served</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src={img[5]?.src ?? img[4].src} alt={img[5]?.alt ?? "Global reach"} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </Reveal>
        </Container>
      </Section>

      <CtaBand
        title="Ready to find your next transformative leader?"
        subtitle="Let's discuss how our precision search methodology can support your organization's strategic goals."
        actions={[
          { label: "Schedule a Consultation", href: "/contact" },
          { label: "Download Whitebook", href: "/insights", variant: "glass" },
        ]}
      />
    </>
  );
}
