import type { Metadata } from "next";
import Image from "next/image";
import { Container, Section, Chip } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { insights } from "@/data/content";
import { imgInsightsResourcesMarketIntelligence as img } from "@/data/images";

export const metadata: Metadata = {
  title: "Insights & Resources — Market Intelligence",
  description:
    "Deep-dive analysis into executive compensation, global leadership trends, and the future of human capital. Research that empowers decision-makers to lead with foresight.",
  alternates: { canonical: "/insights" },
  keywords: ["market intelligence", "executive compensation", "leadership trends", "whitepapers", "talent research"],
};

export default function InsightsPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Insights", href: "/insights" }]} />

      <Section rhythm={false} className="bg-surface pb-12 pt-16">
        <Container>
          <Reveal className="max-w-3xl">
            <span className="mb-3 inline-block font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              The Strategic Edge
            </span>
            <h1 className="mb-5 font-display-xl text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.02em] text-on-surface sm:text-5xl">
              Intelligence for the Modern C-Suite
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              Deep-dive analysis into executive compensation, global leadership trends, and the future of human capital.
              Our research empowers decision-makers to lead with foresight.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Featured + sidebar */}
      <Section rhythm={false} className="pb-16">
        <Container>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Reveal className="lg:col-span-2">
              <article className="group relative h-full min-h-[360px] overflow-hidden rounded-2xl">
                <Image src={img[0].src} alt={img[0].alt} fill priority sizes="(max-width:1024px) 100vw, 66vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-8 text-on-primary">
                  <Chip tone="secondary" className="mb-3 w-fit">Featured Report</Chip>
                  <h2 className="font-headline-lg text-2xl font-bold md:text-3xl">Navigating the 2024 Global Talent Shift: An Executive Playbook</h2>
                  <p className="mt-3 max-w-xl text-on-primary/80">How top-tier leadership is evolving in the face of decentralized technology and shifting geopolitical landscapes.</p>
                  <Button href="#repository" variant="glass" className="mt-5 w-fit border-on-primary/30" size="sm">
                    Read Full Report <Icon name="arrow_forward" />
                  </Button>
                </div>
              </article>
            </Reveal>

            <div className="flex flex-col gap-6">
              <Reveal delay={0.1} className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-ambient">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">Hiring Intelligence</span>
                <h3 className="mb-2 mt-1 font-headline-md text-lg font-semibold">Q3 Tech Sector Compensation Benchmark</h3>
                <p className="text-sm text-on-surface-variant">Analysis of base pay and equity structures for CTOs in EMEA and North America.</p>
                <button className="mt-4 inline-flex items-center gap-1 font-bold text-secondary hover:gap-2">View Data <Icon name="show_chart" className="text-base" /></button>
              </Reveal>
              <Reveal delay={0.15} className="rounded-2xl bg-primary p-6 text-on-primary">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim">Upcoming Webinar</span>
                <h3 className="mb-2 mt-1 font-headline-md text-lg font-semibold">The Future of AI in Boardroom Selection</h3>
                <p className="text-sm text-on-primary/70">Join our Managing Partners for an exclusive discussion on October 14th.</p>
                <Button variant="dark" size="sm" className="mt-4 border border-on-primary/20">Reserve Seat</Button>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      {/* Knowledge repository */}
      <Section id="repository" className="bg-surface-container">
        <Container>
          <Reveal className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="mb-2 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">Knowledge Repository</h2>
              <p className="text-on-surface-variant">Downloadable whitepapers and proprietary data sets for strategic planning.</p>
            </div>
            <div className="hidden gap-2 md:flex">
              <button aria-label="Filter" className="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant"><Icon name="filter_list" /></button>
              <button aria-label="Search" className="flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant bg-surface-container-lowest text-on-surface-variant"><Icon name="search" /></button>
            </div>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {insights.map((r) => (
              <RevealItem key={r.title}>
                <article className="group overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest shadow-ambient transition-all hover:-translate-y-1 hover:shadow-ambient-lg">
                  <div className="relative h-44">
                    <Image src={img[r.image].src} alt={img[r.image].alt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <div className="mb-3 flex items-center gap-2">
                      <Chip tone="neutral">{r.type}</Chip>
                      <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">{r.tag}</span>
                    </div>
                    <h3 className="mb-2 font-headline-md text-lg font-semibold group-hover:text-secondary">{r.title}</h3>
                    <p className="text-sm text-on-surface-variant">{r.body}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-outline-variant/30 pt-4 text-sm text-on-surface-variant">
                      <span>{r.meta}</span>
                      <span>{r.date}</span>
                    </div>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Newsletter */}
      <Section className="bg-surface text-center">
        <Container>
          <Reveal className="mx-auto max-w-2xl">
            <span className="mb-3 inline-block font-label-sm text-label-sm uppercase tracking-widest text-secondary">Global Insights Delivered</span>
            <h2 className="mb-4 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">EliteSearch Weekly Executive Brief</h2>
            <p className="mb-8 text-on-surface-variant">
              Join 15,000+ board members and CEOs receiving our curated intelligence every Monday morning. No noise,
              just the data you need.
            </p>
            <div className="flex justify-center">
              <NewsletterForm placeholder="Business Email Address" />
            </div>
            <p className="mt-4 text-xs text-on-surface-variant">By subscribing, you agree to our Privacy Policy regarding data handling.</p>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
