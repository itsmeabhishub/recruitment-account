import type { Metadata } from "next";
import { Container, Section } from "@/components/ui/primitives";
import { JobBoard } from "@/components/sections/job-board";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Executive Opportunities — Global Job Board",
  description:
    "Access the world's most exclusive executive roles. Our global network connects transformative leaders with pioneering organizations across every sector.",
  alternates: { canonical: "/jobs" },
  keywords: ["executive jobs", "C-suite roles", "leadership opportunities", "global job board"],
};

export default function JobsPage() {
  return (
    <Section rhythm={false} className="bg-surface pb-section-gap pt-16">
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Job Board", href: "/jobs" }]} />
      <Container>
        <header className="mb-10 max-w-2xl">
          <h1 className="mb-3 font-display-xl text-[2.25rem] font-extrabold leading-tight tracking-[-0.02em] text-on-surface sm:text-5xl">
            Executive Opportunities
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Access the world&apos;s most exclusive roles. Our global network connects transformative leaders with
            pioneering organizations.
          </p>
        </header>
        <JobBoard />
      </Container>
    </Section>
  );
}
