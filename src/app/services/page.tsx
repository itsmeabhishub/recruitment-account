import type { Metadata } from "next";
import Link from "next/link";
import { Container, Section, Eyebrow } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { services } from "@/data/content";

export const metadata: Metadata = {
  title: "Our Services — Executive & Workforce Solutions",
  description:
    "Retained executive search, leadership hiring, RPO, talent mapping and workforce consulting. A comprehensive recruitment ecosystem built for the modern enterprise.",
  alternates: { canonical: "/services" },
  keywords: ["executive search", "RPO", "talent mapping", "workforce consulting", "leadership hiring"],
};

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }]} />

      {/* Hero */}
      <Section rhythm={false} className="bg-surface pb-16 pt-20">
        <Container>
          <Reveal>
            <span className="mb-6 inline-flex rounded-full bg-secondary-fixed px-4 py-1.5 font-label-sm text-label-sm uppercase tracking-widest text-on-secondary-fixed-variant">
              Our Solutions
            </span>
            <h1 className="mb-6 max-w-4xl font-display-xl text-[2.5rem] font-extrabold leading-[1.05] tracking-[-0.02em] text-secondary sm:text-5xl lg:text-display-xl">
              Precision Executive Search &amp; Strategic Workforce Solutions.
            </h1>
            <p className="max-w-2xl font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
              We bridge the gap between world-class talent and global leaders. Our comprehensive recruitment ecosystem
              is designed for the modern enterprise, ensuring speed, discretion, and uncompromised quality.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Service grid */}
      <Section rhythm={false} className="pb-section-gap">
        <Container>
          <RevealGroup className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <RevealItem key={s.title}>
                <div className="group flex h-full flex-col rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-ambient transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-ambient-lg">
                  <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                    <Icon name={s.icon} className="text-2xl" />
                  </span>
                  <h2 className="mb-3 font-headline-md text-xl font-semibold text-on-surface">{s.title}</h2>
                  <p className="mb-6 flex-1 text-on-surface-variant">{s.body}</p>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1 font-bold text-secondary transition-all hover:gap-2"
                  >
                    Learn More <Icon name="arrow_forward" className="text-base" />
                  </Link>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CtaBand
        title="Ready to transform your leadership bench?"
        subtitle="Partner with EliteSearch Global to access the most exclusive talent network in the industry."
        actions={[
          { label: "Schedule Consultation", href: "/contact" },
          { label: "Download Brochure", href: "/insights", variant: "glass" },
        ]}
      />
      <Eyebrow className="sr-only">EliteSearch services</Eyebrow>
    </>
  );
}
