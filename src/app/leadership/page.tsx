import type { Metadata } from "next";
import Image from "next/image";
import { Container, Section, Chip } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { CtaBand } from "@/components/sections/cta-band";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { leaders } from "@/data/content";
import { imgLeadershipTeamExecutiveExpertise as img } from "@/data/images";

export const metadata: Metadata = {
  title: "Leadership Team — Executive Expertise",
  description:
    "Meet the partners behind EliteSearch Global. Decades of collective experience in global management consulting and C-suite executive search.",
  alternates: { canonical: "/leadership" },
};

export default function LeadershipPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Leadership", href: "/leadership" }]} />

      <Section rhythm={false} className="bg-surface pb-16 pt-16">
        <Container>
          <Reveal className="max-w-3xl">
            <span className="mb-3 inline-block font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              Architects of Leadership
            </span>
            <h1 className="mb-6 font-display-xl text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.02em] text-on-surface sm:text-5xl">
              Guided by Global Vision and Unmatched Expertise.
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              Our leadership team brings together decades of experience across global markets, uniting a shared
              commitment to precision, discretion, and the advancement of high-level human capital.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Feature grid */}
      <Section rhythm={false} className="pb-section-gap">
        <Container>
          <RevealGroup className="grid grid-cols-1 gap-6 lg:grid-cols-3" stagger={0.08}>
            {/* Founder — large */}
            <RevealItem className="lg:col-span-2">
              <article className="group relative h-full min-h-[360px] overflow-hidden rounded-2xl">
                <Image src={img[0].src} alt={img[0].alt} fill sizes="(max-width:1024px) 100vw, 66vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 text-on-primary">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim">{leaders[0].role}</span>
                  <h2 className="mt-1 font-headline-lg text-3xl font-bold">{leaders[0].name}</h2>
                  <p className="mt-3 max-w-lg text-on-primary/80">{leaders[0].bio}</p>
                  <div className="mt-4 flex gap-2">
                    {leaders[0].tags?.map((t) => (
                      <span key={t} className="rounded-full border border-on-primary/30 px-3 py-1 text-xs">{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            </RevealItem>

            {/* MD Americas */}
            <RevealItem>
              <article className="group relative h-full min-h-[360px] overflow-hidden rounded-2xl">
                <Image src={img[1].src} alt={img[1].alt} fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-on-primary">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim">{leaders[1].role}</span>
                  <h2 className="mt-1 font-headline-md text-xl font-semibold">{leaders[1].name}</h2>
                  <p className="mt-2 text-sm text-on-primary/80">{leaders[1].bio}</p>
                </div>
              </article>
            </RevealItem>

            {/* Stats card */}
            <RevealItem>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-ambient">
                <div>
                  <Icon name="workspace_premium" className="mb-4 text-3xl text-secondary" />
                  <h2 className="mb-2 font-headline-md text-lg font-semibold">Board-Level Impact</h2>
                  <p className="text-sm text-on-surface-variant">Our leaders don&apos;t just find talent; they shape the future of governance and corporate culture.</p>
                </div>
                <div className="mt-6 flex gap-8 border-t border-outline-variant/30 pt-6">
                  <div>
                    <CountUp value={500} suffix="+" className="font-display-xl text-3xl font-extrabold text-on-surface" />
                    <p className="font-label-sm text-label-sm uppercase tracking-wide text-on-surface-variant">Placements</p>
                  </div>
                  <div>
                    <CountUp value={30} suffix="+" className="font-display-xl text-3xl font-extrabold text-secondary" />
                    <p className="font-label-sm text-label-sm uppercase tracking-wide text-on-surface-variant">Countries</p>
                  </div>
                </div>
              </div>
            </RevealItem>

            {/* Two profile cards */}
            {[2, 3].map((i) => (
              <RevealItem key={leaders[i].name}>
                <article className="overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest shadow-ambient">
                  <div className="relative h-56">
                    <Image src={img[i].src} alt={img[i].alt} fill sizes="(max-width:1024px) 100vw, 33vw" className="object-cover grayscale" />
                  </div>
                  <div className="p-6">
                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">{leaders[i].role}</span>
                    <h2 className="mt-1 font-headline-md text-lg font-semibold">{leaders[i].name}</h2>
                    <p className="mt-2 text-sm text-on-surface-variant">{leaders[i].bio}</p>
                    <button className="mt-4 inline-flex items-center gap-1 font-label-sm text-label-sm uppercase tracking-widest text-secondary hover:gap-2">
                      View Profile <Icon name="arrow_forward" className="text-base" />
                    </button>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Standards (dark) */}
      <Section className="bg-primary text-on-primary">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="mb-6 font-headline-lg text-[1.75rem] font-bold leading-tight md:text-headline-lg">
              Uncompromising Standards. Universal Reach.
            </h2>
            <p className="mb-8 font-quote text-quote italic text-on-primary/80">
              &ldquo;In the world of executive search, proximity is not about distance — it&apos;s about the depth of
              connection and the clarity of insight.&rdquo;
            </p>
            <ul className="space-y-5">
              <li className="flex gap-3">
                <Icon name="check_circle" className="mt-0.5 text-secondary-fixed-dim" />
                <span><strong className="block">Global Governance</strong><span className="text-on-primary/70">Strict adherence to international data privacy and ethical recruitment standards.</span></span>
              </li>
              <li className="flex gap-3">
                <Icon name="check_circle" className="mt-0.5 text-secondary-fixed-dim" />
                <span><strong className="block">Discreet Engagement</strong><span className="text-on-primary/70">Ensuring total confidentiality for both high-profile clients and C-suite candidates.</span></span>
              </li>
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-tertiary-container">
            <Image src={img[4]?.src ?? img[0].src} alt={img[4]?.alt ?? "Boardroom"} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover opacity-60" />
            <div className="relative z-10 text-center">
              <CountUp value={98} suffix="%" className="font-display-xl text-6xl font-extrabold text-on-primary" />
              <p className="font-label-sm text-label-sm uppercase tracking-widest text-on-primary/70">Client Satisfaction</p>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CtaBand
        title="Partner with the Elite."
        subtitle="Connect with one of our regional partners to discuss your board or executive recruitment needs in total confidence."
        actions={[
          { label: "Schedule Advisory", href: "/contact" },
          { label: "Download Company Overview", href: "/insights", variant: "glass" },
        ]}
      />
      <span className="sr-only">
        {leaders.map((l) => (
          <Chip key={l.name}>{l.name}</Chip>
        ))}
      </span>
    </>
  );
}
