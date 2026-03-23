import { cn } from "@/lib/utils";

interface LogoAFProps {
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Logo Astra Film (umbrella brand — inline/horizontal wordmark)
 * Source: /images/logos/AF-Inline.svg (exported from Figma)
 * Aspect ratio: 235:40 (~5.88:1)
 * Used on: dark (#231F20) background in navbar + footer
 */
export function LogoAF({ className, width = 235, height = 40 }: LogoAFProps) {
  return (
    <img
      src="/images/logos/AF-Inline.svg"
      width={width}
      height={height}
      alt="Astra Film"
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}
