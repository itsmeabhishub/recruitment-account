import Image from "next/image";
import type { Metadata } from "next";
import { Container, Section, Eyebrow } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CountUp } from "@/components/motion/count-up";
import { imgElitesearchGlobalHomepage as img } from "@/data/images";
import { homeStats, homeIndustries, methodology } from "@/data/content";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Executive Search & Recruitment",
  description:
    "EliteSearch Global orchestrates executive placement for the world's most influential organizations across 24 global hubs — 10,000+ leaders placed, 98% retention.",
  alternates: { canonical: "/" },
};

const hero = img[0];
const logos = img.slice(1, 6);
const mapImage = img[6];
const testimonialAvatar = img[7];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[760px] items-center overflow-hidden lg:min-h-[860px]">
        <div className="absolute inset-0 z-0">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-container/90 via-primary-container/40 to-transparent" />
        </div>
        <Container className="relative z-10 w-full">
          <div className="max-w-3xl">
            <Reveal>
              <span className="mb-4 inline-block font-label-sm text-label-sm uppercase tracking-widest text-secondary-fixed-dim">
                Global Leadership Partners
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mb-6 font-display-xl text-[2.5rem] font-extrabold leading-[1.1] tracking-[-0.02em] text-on-primary sm:text-5xl lg:text-display-xl">
                Elevating Global Talent. Empowering Enterprise Growth.
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mb-10 max-w-xl font-body-lg text-body-lg leading-relaxed text-primary-fixed-dim/80">
                We orchestrate executive placement for the world&apos;s most influential organizations, blending
                data-driven precision with human intuition.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="flex flex-wrap gap-4">
                <Button href="/for-employers" size="lg">
                  Partner With Us
                </Button>
                <Button href="/industries" variant="glass" size="lg">
                  Explore Practices
                  <Icon name="arrow_forward" />
                </Button>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Trusted logos */}
      <section className="border-y border-outline-variant/30 bg-surface py-12">
        <Container>
          <p className="mb-8 text-center font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
            Trusted by Fortune 500 Leaders
          </p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40 grayscale transition-all duration-700 hover:grayscale-0 md:gap-20">
            {logos.map((logo, i) => (
              <div key={i} className="relative h-8 w-28">
                <Image src={logo.src} alt={logo.alt} fill sizes="112px" className="object-contain" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Stats */}
      <Section className="bg-surface-container-lowest">
        <Container className="grid grid-cols-1 gap-gutter md:grid-cols-3">
          {homeStats.map((stat, i) => (
            <Reveal
              key={stat.id}
              delay={i * 0.1}
              className={`p-8 text-center ${i === 1 ? "md:border-x md:border-outline-variant/30" : ""}`}
            >
              <h3 className="mb-2 font-display-xl text-display-xl text-secondary">
                <CountUp value={stat.value} suffix={stat.suffix} compact={stat.compact} />
              </h3>
              <p className="font-headline-md text-headline-md text-on-surface">{stat.label}</p>
              <p className="mt-2 text-on-surface-variant">{stat.sub}</p>
            </Reveal>
          ))}
        </Container>
      </Section>

      {/* Global reach */}
      <Section className="relative overflow-hidden bg-primary-container text-on-primary">
        <Container className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <Reveal>
            <h2 className="mb-6 font-headline-lg text-[2rem] leading-tight md:text-headline-lg">Our Global Reach</h2>
            <p className="mb-8 font-body-lg text-body-lg leading-relaxed text-on-primary-container">
              EliteSearch Global operates as a unified entity across 24 regional hubs. Our localized intelligence and
              global perspective allow us to source rare talent that others miss.
            </p>
            <ul className="space-y-4">
              {[
                { icon: "public", text: "24 Hubs across EMEA, APAC, and Americas" },
                { icon: "diversity_3", text: "200+ Specialized Industry Consultants" },
                { icon: "query_stats", text: "Real-time Market Intelligence Dashboard" },
              ].map((item) => (
                <li key={item.icon} className="flex items-center gap-4">
                  <Icon name={item.icon} className="text-secondary-fixed-dim" />
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-none shadow-2xl">
              <Image src={mapImage.src} alt={mapImage.alt} fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-secondary/10" />
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Industry expertise */}
      <Section>
        <Container>
          <Reveal className="mb-16 flex items-end justify-between">
            <div className="max-w-2xl">
              <h2 className="mb-4 font-headline-lg text-[2rem] leading-tight text-primary md:text-headline-lg">
                Precision Across Industries
              </h2>
              <p className="font-body-lg text-on-surface-variant">
                Specialized practices led by experts who have sat in the seats they now fill.
              </p>
            </div>
            <Link
              href="/industries"
              className="hidden items-center gap-2 font-bold text-secondary transition-all hover:gap-3 md:flex"
            >
              View All Practices <Icon name="east" />
            </Link>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {homeIndustries.map((card) => (
              <RevealItem key={card.title}>
                <Link
                  href="/industries"
                  className="group block h-full cursor-pointer rounded-2xl bg-surface-container-low p-8 transition-all duration-500 hover:-translate-y-2 hover:bg-secondary"
                >
                  <Icon
                    name={card.icon}
                    className="mb-6 text-4xl text-secondary transition-colors group-hover:text-on-primary"
                  />
                  <h3 className="mb-3 font-headline-md text-headline-md transition-colors group-hover:text-on-primary">
                    {card.title}
                  </h3>
                  <p className="text-on-surface-variant transition-colors group-hover:text-on-primary/80">{card.body}</p>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Methodology */}
      <Section className="overflow-hidden bg-surface-container">
        <Container>
          <Reveal className="mb-16 text-center">
            <h2 className="mb-4 font-headline-lg text-[2rem] leading-tight md:text-headline-lg">
              Our Search Methodology
            </h2>
            <p className="mx-auto max-w-2xl font-body-lg text-on-surface-variant">
              A rigorous, multi-phase process designed to ensure cultural alignment and professional excellence.
            </p>
          </Reveal>
          <div className="relative">
            <div className="absolute left-0 top-1/2 hidden h-0.5 w-full -translate-y-1/2 bg-outline-variant/30 md:block" />
            <RevealGroup className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-5">
              {methodology.map((m) => (
                <RevealItem key={m.step}>
                  <div className="h-full rounded-xl border border-outline-variant/30 bg-surface p-6">
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-bold text-on-primary">
                      {m.step}
                    </div>
                    <h3 className="mb-2 font-bold">{m.title}</h3>
                    <p className="text-sm text-on-surface-variant">{m.body}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </Container>
      </Section>

      {/* Testimonial + success stories */}
      <Section className="overflow-hidden">
        <Container>
          <div className="grid grid-cols-1 items-center gap-20 lg:grid-cols-2">
            <Reveal className="relative">
              <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-secondary-fixed/30 blur-3xl" />
              <div className="glass-card relative z-10 rounded-3xl border-none p-12 shadow-2xl shadow-primary-container/10">
                <Icon name="format_quote" className="mb-6 block text-6xl text-secondary/20" />
                <p className="mb-8 font-quote text-quote italic leading-relaxed text-on-surface">
                  &ldquo;EliteSearch Global doesn&apos;t just fill roles; they architect leadership teams. Their
                  understanding of our complex industry landscape was unparalleled, delivering candidates who
                  weren&apos;t even on our radar.&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-14 overflow-hidden rounded-full bg-surface-container">
                    <Image src={testimonialAvatar.src} alt={testimonialAvatar.alt} fill sizes="56px" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-bold">Sarah Chambers</p>
                    <p className="text-sm text-on-surface-variant">CHRO, Global Tech Dynamics</p>
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mb-6 font-headline-lg text-[2rem] leading-tight md:text-headline-lg">Success Stories</h2>
              <div className="space-y-6">
                {[
                  { title: "Scaling a Fintech Disruptor to IPO", body: "How we placed 12 C-suite executives in 18 months to lead a successful $4B public offering." },
                  { title: "Global Supply Chain Transformation", body: "Sourcing a visionary COO to restructure logistics for a legacy manufacturing giant." },
                ].map((c) => (
                  <Link
                    key={c.title}
                    href="/success-stories"
                    className="group block cursor-pointer rounded-2xl border border-transparent bg-surface-container-low p-6 transition-colors hover:border-outline-variant/30 hover:bg-white"
                  >
                    <Eyebrow className="mb-2 block">Case Study</Eyebrow>
                    <h3 className="mb-2 font-bold transition-colors group-hover:text-secondary">{c.title}</h3>
                    <p className="text-on-surface-variant">{c.body}</p>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <section className="bg-primary py-24 text-center text-on-primary">
        <Container>
          <Reveal>
            <h2 className="mb-6 font-headline-lg text-[2rem] leading-tight md:text-headline-lg">
              Ready to Define Your Future?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl font-body-lg text-body-lg text-on-primary/70">
              Connect with our executive search experts to discuss your organization&apos;s unique leadership challenges.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button href="/contact" size="lg">
                Request a Consultation
              </Button>
              <Button href="/insights" variant="glass" size="lg" className="border-on-primary/30">
                Download Capabilities Deck
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
