import { cn } from "@/lib/utils";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  /** Allow full-bleed (no max-width constraint) */
  fluid?: boolean;
  /** HTML element to render */
  as?: "div" | "section" | "main" | "article" | "aside";
}

/**
 * Container — Figma layout system:
 * - Desktop: 64px padding each side → 1312px content area inside 1440px viewport
 * - Mobile: 20px padding each side → 335px content area inside 375px viewport
 *
 * Matches Figma frames: x=64, width=1312 (desktop) / x=20, width=335 (mobile)
 */
export function Container({
  children,
  className,
  fluid = false,
  as: Component = "div",
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "w-full px-5 md:px-16",
        !fluid && "max-w-[1440px] mx-auto",
        className
      )}
    >
      {children}
    </Component>
  );
}
