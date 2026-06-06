import { cn } from "@/lib/utils";

/** Fixed-grid container — container-max with responsive gutters. */
export function Container({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: keyof React.JSX.IntrinsicElements;
}) {
  return <Tag className={cn("container-shell", className)}>{children}</Tag>;
}

/** Section with the design's vertical rhythm (section-gap). */
export function Section({
  className,
  children,
  id,
  rhythm = true,
}: {
  className?: string;
  children: React.ReactNode;
  id?: string;
  rhythm?: boolean;
}) {
  return (
    <section id={id} className={cn(rhythm && "section-rhythm", className)}>
      {children}
    </section>
  );
}

/** Editorial label — label-sm with letter-spacing (DESIGN.md). */
export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "font-label-sm text-label-sm uppercase tracking-widest text-secondary",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Status / category chip — low-saturation tint with bold text. */
export function Chip({
  children,
  className,
  tone = "neutral",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "neutral" | "secondary" | "dark";
}) {
  const tones = {
    neutral: "bg-surface-container text-on-surface-variant",
    secondary: "bg-secondary-fixed text-on-secondary-fixed-variant",
    dark: "bg-primary text-on-primary",
  } as const;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-2.5 py-1 font-label-sm text-label-sm uppercase tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
