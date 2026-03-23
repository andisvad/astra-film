import { cn } from "@/lib/utils";

interface LogoAFFProps {
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Logo Astra Film Festival
 * Source: /images/logos/AFF Logo.svg (exported from Figma)
 * Aspect ratio: 132:52 (~2.54:1)
 * Used on: red (#D22729) background in navbar + hero cards
 */
export function LogoAFF({ className, width = 132, height = 52 }: LogoAFFProps) {
  return (
    <img
      src="/images/logos/AFF Logo.svg"
      width={width}
      height={height}
      alt="Astra Film Festival"
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}
