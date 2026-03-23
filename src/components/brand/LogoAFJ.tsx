import { cn } from "@/lib/utils";

interface LogoAFJProps {
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Logo Astra Film Junior
 * Source: /images/logos/AFJ_Logo.svg (exported from Figma)
 * Aspect ratio: 76:30 (~2.53:1)
 * Used on: orange (#FF9819) background in navbar + hero cards
 */
export function LogoAFJ({ className, width = 76, height = 30 }: LogoAFJProps) {
  return (
    <img
      src="/images/logos/AFJ_Logo.svg"
      width={width}
      height={height}
      alt="Astra Film Junior"
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}
