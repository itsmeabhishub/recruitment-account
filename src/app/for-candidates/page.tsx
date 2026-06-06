import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container, Section, Chip } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { BreadcrumbJsonLd } from "@/components/seo/json-ld";
import { imgForJobSeekersCandidateResources as img } from "@/data/images";

export const metadata: Metadata = {
  title: "For Candidates — Executive Career Resources",
  description:
    "EliteSearch Global connects visionary leaders with the world's most influential enterprises. Access exclusive executive opportunities, career resources and confidential guidance.",
  alternates: { canonical: "/for-candidates" },
  keywords: ["executive jobs", "career resources", "candidate guide", "leadership roles", "confidential job search"],
};

const journey = [
  { step: 1, title: "Private Discovery", body: "We begin with a confidential consultation to understand your career trajectory, leadership style, and lifestyle requirements." },
  { step: 2, title: "Strategic Mapping", body: "Our research team identifies proprietary opportunities within our exclusive network that align with your profile." },
  { step: 3, title: "Concierge Advocacy", body: "We manage the entire interview process, providing deep intelligence on the board and hiring committee members." },
  { step: 4, title: "Closing & Transition", body: "From complex remuneration negotiations to the first 100 days in your new role, we ensure a seamless entry." },
];

const featured = [
  { title: "VP of Global Logistics", region: "Operations", location: "Amsterdam, Netherlands", img: 2 },
  { title: "Chief Medical Officer", region: "Healthcare", location: "London | Remote", img: 3 },
  { title: "General Counsel", region: "Legal", location: "Austin, TX", img: 4 },
];

const resources = [
  { tag: "Interview Prep", title: "Mastering the Boardroom Presentation", body: "How to articulate your 100-day vision to a search committee and win buy-in from key stakeholders.", img: 3 },
  { tag: "Resume Tips", title: "Quantifying Leadership Impact", body: "Moving beyond responsibilities: strategies for highlighting measurable ROI in your executive CV.", img: 4 },
  { tag: "Global Trends", title: "The Rise of the Fractional Executive", body: "Why Fortune 500 companies are increasingly hiring for specialized leadership on a project basis.", img: 5 },
];

export default function ForCandidatesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "For Candidates", href: "/for-candidates" }]} />

      {/* Hero */}
      <Section rhythm={false} className="bg-surface pb-16 pt-16">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <span className="mb-4 inline-block font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              Executive Opportunities
            </span>
            <h1 className="mb-6 font-display-xl text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.02em] text-on-surface sm:text-5xl">
              Your Next Career <span className="text-secondary">Milestone Starts Here.</span>
            </h1>
            <p className="mb-8 max-w-xl font-body-lg text-body-lg text-on-surface-variant">
              EliteSearch Global bridges the gap between visionary leaders and the world&apos;s most influential
              enterprises. We don&apos;t just find jobs; we orchestrate career-defining moves.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button href="#talent-database" variant="dark">
                Submit Resume <Icon name="arrow_forward" />
              </Button>
              <Button href="/jobs" variant="outline">
                View Opportunities
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-ambient-lg">
              <Image src={img[0].src} alt={img[0].alt} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div className="glass-card absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl p-4 shadow-ambient-lg">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                <Icon name="verified" className="text-xl" />
              </span>
              <div>
                <p className="font-bold text-on-surface">96% Match Rate</p>
                <p className="text-xs text-on-surface-variant">Our AI-driven matching aligns elite candidates with roles.</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Featured opportunities */}
      <Section className="bg-surface-container-low">
        <Container>
          <Reveal className="mb-12 text-center">
            <h2 className="mb-3 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">Featured Opportunities</h2>
            <p className="mx-auto max-w-2xl text-on-surface-variant">
              Exclusive roles currently available through our global boutique network. Access positions that aren&apos;t
              on standard job boards.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Large feature */}
            <Reveal className="relative overflow-hidden rounded-2xl lg:col-span-2 lg:row-span-2">
              <div className="relative min-h-[320px]">
                <Image src={img[1].src} alt={img[1].alt} fill sizes="(max-width:1024px) 100vw, 66vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />
              </div>
              <div className="absolute inset-0 flex flex-col justify-end p-8 text-on-primary">
                <Chip tone="secondary" className="mb-3 w-fit">Technology</Chip>
                <h3 className="font-headline-md text-2xl font-semibold">Chief Technology Officer</h3>
                <p className="mt-1 flex items-center gap-3 text-sm text-on-primary/80">
                  <span className="flex items-center gap-1"><Icon name="location_on" className="text-base" /> Singapore / Hybrid</span>
                  <span className="flex items-center gap-1"><Icon name="payments" className="text-base" /> $350k - $450k</span>
                </p>
                <Button href="/jobs/chief-technology-officer-stratosphere-ai" className="mt-5 w-fit" size="sm">
                  Apply Directly
                </Button>
              </div>
            </Reveal>

            {/* Side card */}
            <Reveal delay={0.1} className="flex flex-col justify-between rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-ambient">
              <div>
                <Chip tone="neutral" className="mb-3">Finance</Chip>
                <h3 className="font-headline-md text-xl font-semibold">Managing Director, Asset Management</h3>
                <p className="mt-2 text-on-surface-variant">Lead a premier global equity fund through its next phase of digital transformation and ESG integration.</p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-outline-variant/30 pt-4">
                <span className="text-sm text-on-surface-variant">New York, NY</span>
                <Link href="/jobs" aria-label="View role" className="text-secondary"><Icon name="arrow_forward" /></Link>
              </div>
            </Reveal>

            {/* Three compact */}
            {featured.map((f) => (
              <Reveal key={f.title} delay={0.15} className="rounded-2xl border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-ambient">
                <Chip tone="neutral" className="mb-3">{f.region}</Chip>
                <h3 className="font-semibold text-on-surface">{f.title}</h3>
                <p className="mt-1 text-sm text-on-surface-variant">{f.location}</p>
                <Link href="/jobs" className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-secondary hover:gap-2">
                  View Details <Icon name="open_in_new" className="text-sm" />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Journey + quote */}
      <Section className="bg-surface">
        <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <RevealGroup className="space-y-6">
            {journey.map((j) => (
              <RevealItem key={j.step}>
                <div className="flex gap-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-outline-variant text-sm font-bold text-on-surface-variant">
                    {j.step}
                  </span>
                  <div>
                    <h3 className="font-headline-md text-lg font-semibold">{j.title}</h3>
                    <p className="mt-1 text-on-surface-variant">{j.body}</p>
                  </div>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal>
            <span className="mb-3 inline-block font-label-sm text-label-sm uppercase tracking-widest text-secondary">
              The Experience
            </span>
            <h2 className="mb-6 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">
              A Journey Tailored to High-Caliber Leadership
            </h2>
            <p className="mb-8 text-on-surface-variant">
              Elite candidates deserve more than just a job board. Our methodology is refined, high-touch, and entirely
              confidential, ensuring your move is as strategic as it is significant.
            </p>
            <blockquote className="rounded-2xl bg-surface-container-low p-8">
              <p className="font-quote text-quote italic text-on-surface">
                &ldquo;The discretion and depth of industry knowledge EliteSearch brought to my transition was
                unparalleled. They didn&apos;t just find me a role, they found my legacy.&rdquo;
              </p>
              <footer className="mt-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-on-primary">
                  <Icon name="person" />
                </span>
                <span>
                  <span className="block font-bold text-on-surface">Johnathan Thorne</span>
                  <span className="block text-sm text-on-surface-variant">Chief Operating Officer, Velant Logistics Group</span>
                </span>
              </footer>
            </blockquote>
          </Reveal>
        </Container>
      </Section>

      {/* Talent database (dark) */}
      <Section id="talent-database" rhythm={false} className="pb-section-gap">
        <Container>
          <div className="grid grid-cols-1 gap-10 rounded-3xl bg-primary p-8 text-on-primary md:p-14 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <h2 className="mb-4 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">
                Enter Our Global Talent Database
              </h2>
              <p className="mb-6 text-on-primary/70">
                Submit your credentials to be considered for unlisted executive mandates. Your information is treated
                with the highest level of confidentiality.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3"><Icon name="lock" className="text-secondary-fixed-dim" /> 100% GDPR &amp; CCPA Compliant</li>
                <li className="flex items-center gap-3"><Icon name="visibility_off" className="text-secondary-fixed-dim" /> Anonymous profile available upon request</li>
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="rounded-2xl bg-surface-container-lowest p-6 text-on-surface">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-label-sm uppercase tracking-wide text-on-surface-variant">Full Name</span>
                  <input className="rounded-lg border border-outline-variant px-3 py-2 outline-none focus:ring-2 focus:ring-secondary/30" placeholder="Jane Doe" />
                </label>
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-label-sm uppercase tracking-wide text-on-surface-variant">Email Address</span>
                  <input className="rounded-lg border border-outline-variant px-3 py-2 outline-none focus:ring-2 focus:ring-secondary/30" placeholder="jane@corporate.com" />
                </label>
              </div>
              <label className="mt-4 flex flex-col gap-1.5 text-sm">
                <span className="font-label-sm uppercase tracking-wide text-on-surface-variant">Current Sector</span>
                <select className="rounded-lg border border-outline-variant px-3 py-2 outline-none focus:ring-2 focus:ring-secondary/30">
                  <option>Technology &amp; SaaS</option>
                  <option>Financial Services</option>
                  <option>Life Sciences</option>
                </select>
              </label>
              <div className="mt-4 flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-outline-variant px-3 py-6 text-center text-sm text-on-surface-variant">
                <Icon name="upload_file" className="text-2xl text-secondary" />
                Click to upload or drag and drop
                <span className="text-xs">PDF, DOCX (Max 10MB)</span>
              </div>
              <Button className="mt-4 w-full">Register with EliteSearch</Button>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* Resources */}
      <Section rhythm={false} className="pb-section-gap">
        <Container>
          <Reveal className="mb-10 flex items-end justify-between">
            <div>
              <h2 className="mb-2 font-headline-lg text-[1.75rem] leading-tight md:text-headline-lg">Elite Career Resources</h2>
              <p className="text-on-surface-variant">Deep insights from our consultants on mastering the executive landscape.</p>
            </div>
            <Link href="/insights" className="hidden items-center gap-1 font-bold text-secondary hover:gap-2 md:inline-flex">
              Explore All Resources <Icon name="arrow_forward" className="text-base" />
            </Link>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {resources.map((r) => (
              <RevealItem key={r.title}>
                <Link href="/insights" className="group block overflow-hidden rounded-2xl border border-outline-variant/30 bg-surface-container-lowest shadow-ambient transition-all hover:-translate-y-1 hover:shadow-ambient-lg">
                  <div className="relative h-44">
                    <Image src={img[r.img].src} alt={img[r.img].alt} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <span className="font-label-sm text-label-sm uppercase tracking-widest text-secondary">{r.tag}</span>
                    <h3 className="mb-2 mt-1 font-headline-md text-lg font-semibold group-hover:text-secondary">{r.title}</h3>
                    <p className="text-sm text-on-surface-variant">{r.body}</p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>
    </>
  );
}
