import { cn } from "@/lib/utils";

type IconProps = {
  name: string;
  className?: string;
  filled?: boolean;
  "aria-hidden"?: boolean;
};

/**
 * Thin-stroke linear icon (DESIGN.md) via Material Symbols Outlined.
 * Decorative by default — set aria-hidden=false only when standalone & meaningful.
 */
export function Icon({ name, className, filled = false, ...rest }: IconProps) {
  return (
    <span
      className={cn("material-symbols-outlined select-none", className)}
      style={filled ? { fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" } : undefined}
      aria-hidden={rest["aria-hidden"] ?? true}
    >
      {name}
    </span>
  );
}
