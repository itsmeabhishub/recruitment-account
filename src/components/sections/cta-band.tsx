import { Container, Section } from "@/components/ui/primitives";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

type Action = { label: string; href: string; variant?: "primary" | "glass" | "outline" };

/** Navy gradient CTA panel reused across interior pages. */
export function CtaBand({
  title,
  subtitle,
  actions,
  rounded = true,
}: {
  title: string;
  subtitle?: string;
  actions: Action[];
  rounded?: boolean;
}) {
  return (
    <Section>
      <Container>
        <Reveal
          className={`relative overflow-hidden ${rounded ? "rounded-3xl" : ""} bg-gradient-to-br from-primary-container to-[#001022] px-8 py-16 text-on-primary md:px-16`}
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-secondary/20 blur-3xl" />
          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="mb-4 font-headline-lg text-[2rem] leading-tight md:text-headline-lg">{title}</h2>
              {subtitle && <p className="font-body-lg text-body-lg text-on-primary/70">{subtitle}</p>}
            </div>
            <div className="flex flex-shrink-0 flex-col gap-4 sm:flex-row">
              {actions.map((a) => (
                <Button key={a.label} href={a.href} variant={a.variant ?? "primary"} size="lg" className={a.variant === "glass" ? "border-on-primary/30" : ""}>
                  {a.label}
                </Button>
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
