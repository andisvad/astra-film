import { cn } from "@/lib/utils";

interface LogoAFJProps {
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Logo Astra Film Junior — Figma node I154684:17582;153093:8885
 * White wordmark on orange (#FF9819) background.
 * Dimensions: 76×30 inside 116×82 container.
 *
 * NOTE: SVG paths below are simplified placeholders.
 * Replace with exact exported SVG from Figma for production.
 */
export function LogoAFJ({ className, width = 76, height = 30 }: LogoAFJProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 76 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-label="Astra Film Junior"
    >
      {/* Top: ASTRA FILM */}
      <text
        x="0"
        y="10"
        fill="white"
        fontFamily="Barlow Semi Condensed, sans-serif"
        fontWeight="700"
        fontSize="10"
        letterSpacing="0.1em"
      >
        ASTRA FILM
      </text>
      {/* Bottom: JUNIOR */}
      <text
        x="0"
        y="27"
        fill="white"
        fontFamily="Barlow Semi Condensed, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="0.05em"
      >
        JUNIOR
      </text>
    </svg>
  );
}
