import { forwardRef } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "glass" | "outline" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-bold rounded-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-95";

const variants: Record<Variant, string> = {
  // Royal-blue CTA with ambient shadow (DESIGN.md: hover deepens shadow)
  primary: "bg-secondary text-on-primary shadow-xl shadow-secondary/30 hover:bg-secondary/90 hover:scale-[1.03]",
  glass: "glass-card text-on-primary border border-white/20 hover:bg-white/10",
  outline: "border border-on-surface/20 text-on-surface hover:border-secondary hover:text-secondary",
  ghost: "text-on-surface-variant hover:text-secondary",
  dark: "bg-primary text-on-primary hover:bg-primary/90",
};

const sizes: Record<Size, string> = {
  sm: "px-5 py-2 text-body-md",
  md: "px-6 py-2.5 text-body-md",
  lg: "px-8 py-4 text-body-md",
};

type CommonProps = { variant?: Variant; size?: Size; className?: string };

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = CommonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & { href: string };

type ButtonProps = ButtonAsButton | ButtonAsLink;

export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, ...props }, ref) => {
    const classes = cn(base, variants[variant], sizes[size], className);
    if ("href" in props && props.href !== undefined) {
      const { href, ...rest } = props as ButtonAsLink;
      return (
        <Link href={href} ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...rest} />
      );
    }
    return <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...(props as ButtonAsButton)} />;
  },
);
Button.displayName = "Button";
