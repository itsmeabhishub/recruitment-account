import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, Section } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { sectors } from "@/data/content";
import { imgIndustryExpertiseGlobalSectors as img } from "@/data/images";

export const metadata: Metadata = {
  title: "Industry Expertise — Global Sectors",
  description:
    "Specialized executive recruitment across Technology, Banking & Finance, Healthcare, Manufacturing, Engineering, Consumer, Logistics, Telecommunications and Energy.",
  alternates: { canonical: "/industries" },
  keywords: ["industry recruitment", "sector expertise", "technology executive search", "finance recruitment"],
};

function SectorCard({ index, image }: { index: number; image: number }) {
  const s = sectors[index];
  const src = img[image]?.src;
  const alt = img[image]?.alt ?? s.title;
  return (
    <Link
      href="/services"
      className={`group relative block overflow-hidden rounded-2xl ${s.large ? "min-h-[260px] md:min-h-[300px]" : "min-h-[220px]"}`}
    >
      {src && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-on-primary">
        <Icon name={s.icon} className="mb-2 text-2xl text-on-primary/90" />
        <h2 className="font-headline-md text-xl font-semibold md:text-headline-md">{s.title}</h2>
        {s.large && <p className="mt-2 max-w-md text-sm text-on-primary/80">{s.body}</p>}
        {s.large && (
          <span className="mt-4 inline-flex items-center gap-1 font-bold text-secondary-fixed-dim transition-all group-hover:gap-2">
            Explore Practice <Icon name="arrow_forward" className="text-base" />
          </span>
        )}
      </div>
    </Link>
  );
}

export default function IndustriesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Industries", href: "/industries" }]} />

      <Section rhythm={false} className="bg-surface pb-16 pt-20 text-center">
        <Container>
          <Reveal>
            <span className="mb-4 inline-block font-label-sm text-label-sm uppercase tracking-[0.2em] text-secondary">
              Specialized Global Practices
            </span>
            <h1 className="mx-auto mb-6 max-w-3xl font-display-xl text-[2.5rem] font-extrabold leading-tight tracking-[-0.02em] text-on-surface sm:text-5xl">
              Industries we <span className="text-secondary">master.</span>
            </h1>
            <p className="mx-auto max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              Precision executive recruitment tailored to the unique complexities of global markets. We place visionary
              leaders who transform industries and redefine excellence.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section rhythm={false} className="pb-section-gap">
        <Container>
          <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-3" stagger={0.06}>
            {/* Row 1: IT (2-wide) + Finance */}
            <RevealItem className="md:col-span-2">
              <SectorCard index={0} image={0} />
            </RevealItem>
            <RevealItem>
              <SectorCard index={1} image={1} />
            </RevealItem>
            {/* Row 2: three equal */}
            <RevealItem>
              <SectorCard index={2} image={2} />
            </RevealItem>
            <RevealItem>
              <SectorCard index={3} image={3} />
            </RevealItem>
            <RevealItem>
              <SectorCard index={4} image={4} />
            </RevealItem>
            {/* Row 3: Consumer + Logistics (wide pair) */}
            <RevealItem>
              <SectorCard index={5} image={5} />
            </RevealItem>
            <RevealItem className="md:col-span-2">
              <SectorCard index={6} image={6} />
            </RevealItem>
            {/* Row 4: Telecom + Energy */}
            <RevealItem>
              <SectorCard index={7} image={7} />
            </RevealItem>
            <RevealItem className="md:col-span-2">
              <SectorCard index={8} image={8} />
            </RevealItem>
          </RevealGroup>
        </Container>
      </Section>

      {/* Specialized search CTA card */}
      <Section rhythm={false} className="pb-section-gap">
        <Container>
          <Reveal className="rounded-3xl bg-surface-container-lowest p-10 text-center shadow-ambient md:p-16">
            <h2 className="mb-4 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">
              Need a specialized <span className="text-secondary">search?</span>
            </h2>
            <p className="mx-auto mb-8 max-w-xl text-on-surface-variant">
              Our consultants are vertical experts. Tell us your challenge, and we&apos;ll connect you with the right
              practice lead.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button href="/contact">Speak to an Expert</Button>
              <Button href="/insights" variant="outline">
                Download Practice Insights
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
