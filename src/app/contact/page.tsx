import type { Metadata } from "next";
import { Container, Section, Chip } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { InquiryForm } from "@/components/sections/inquiry-form";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { offices } from "@/data/content";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us — Global Offices & Consultation",
  description:
    "Connect with EliteSearch Global across four continents. Book a confidential consultation with a practice lead or reach our global headquarters in London.",
  alternates: { canonical: "/contact" },
  keywords: ["contact recruitment agency", "executive search consultation", "global offices"],
};

const days = ["S", "M", "T", "W", "T", "F", "S"];
const dates = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />

      <Section rhythm={false} className="bg-surface pb-12 pt-16 text-center">
        <Container>
          <Reveal>
            <span className="mb-3 inline-flex rounded-full bg-secondary-fixed px-4 py-1.5 font-label-sm text-label-sm uppercase tracking-widest text-on-secondary-fixed-variant">Global Presence</span>
            <h1 className="mx-auto mb-4 max-w-3xl font-display-xl text-[2.25rem] font-extrabold leading-tight tracking-[-0.02em] text-on-surface sm:text-5xl">
              Our World-Wide Reach
            </h1>
            <p className="mx-auto max-w-xl font-body-lg text-body-lg text-on-surface-variant">
              Connecting elite talent with world-class opportunities across four continents and ten time zones.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Form + consultation */}
      <Section rhythm={false} className="pb-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px]">
            <Reveal className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-8 shadow-ambient md:p-10">
              <h2 className="mb-6 font-headline-lg text-2xl font-bold md:text-3xl">Send an Inquiry</h2>
              <InquiryForm />
            </Reveal>

            <div className="flex flex-col gap-6">
              <Reveal delay={0.1} className="rounded-2xl bg-primary p-6 text-on-primary">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="font-headline-md text-lg font-semibold">Book a Consultation</h2>
                  <div className="flex gap-1">
                    <button aria-label="Previous month" className="flex h-7 w-7 items-center justify-center rounded-md border border-on-primary/20"><Icon name="chevron_left" className="text-base" /></button>
                    <button aria-label="Next month" className="flex h-7 w-7 items-center justify-center rounded-md border border-on-primary/20"><Icon name="chevron_right" className="text-base" /></button>
                  </div>
                </div>
                <p className="mb-4 text-sm text-on-primary/60">Schedule a 15-minute introductory call with a practice lead.</p>
                <div className="grid grid-cols-7 gap-1 text-center text-xs">
                  {days.map((d, i) => (
                    <span key={i} className="py-1 text-on-primary/40">{d}</span>
                  ))}
                  {dates.map((d) => (
                    <button
                      key={d}
                      className={`rounded-md py-1.5 text-sm transition-colors ${d === 4 ? "bg-secondary text-on-primary" : "text-on-primary/80 hover:bg-on-primary/10"}`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
                <button className="mt-4 w-full rounded-lg bg-surface-container-lowest py-2.5 font-bold text-on-surface">Select Time</button>
              </Reveal>

              <Reveal delay={0.15} className="rounded-2xl bg-surface-container-low p-6">
                <p className="mb-3 font-label-sm text-label-sm uppercase tracking-widest text-secondary">Global Headquarters</p>
                <ul className="space-y-3 text-on-surface-variant">
                  <li className="flex items-start gap-3"><Icon name="location_on" className="text-secondary" /><span>One Canary Wharf<br />London, E14 5AB, United Kingdom</span></li>
                  <li className="flex items-center gap-3"><Icon name="call" className="text-secondary" />{siteConfig.phone}</li>
                  <li className="flex items-center gap-3"><Icon name="mail" className="text-secondary" />{siteConfig.email}</li>
                </ul>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Hubs */}
      <Section className="bg-surface-container">
        <Container>
          <Reveal className="mb-8 flex items-end justify-between">
            <div>
              <h2 className="mb-2 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">Our Hubs</h2>
              <p className="max-w-xl text-on-surface-variant">Strategic locations chosen for their proximity to world financial markets and emerging technology corridors.</p>
            </div>
            <div className="hidden gap-2 md:flex">
              <Chip tone="neutral" className="border border-outline-variant bg-transparent">All Regions</Chip>
              <Chip tone="neutral" className="border border-outline-variant bg-transparent">View as List</Chip>
            </div>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((o) => (
              <RevealItem key={o.city}>
                <div className="h-full rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-ambient">
                  <h3 className="font-headline-md text-lg font-semibold">{o.city}</h3>
                  <p className="mb-3 font-label-sm text-label-sm uppercase tracking-widest text-secondary">{o.region}</p>
                  <p className="text-sm text-on-surface-variant">{o.address}</p>
                  <button className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-secondary hover:gap-2">Explore <Icon name="arrow_forward" className="text-base" /></button>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Newsletter (dark) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#001022] to-primary-container py-section-gap text-center text-on-primary">
        <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
        <Container className="relative z-10">
          <Reveal className="mx-auto max-w-2xl">
            <h2 className="mb-4 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">Stay Informed on Global Trends</h2>
            <p className="mb-8 text-on-primary/70">Subscribe to our monthly insights report for exclusive data on executive search, compensation, and leadership strategy.</p>
            <div className="flex justify-center">
              <NewsletterForm placeholder="Your work email" tone="dark" />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
