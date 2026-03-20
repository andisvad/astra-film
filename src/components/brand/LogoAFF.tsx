import { cn } from "@/lib/utils";

interface LogoAFFProps {
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Logo Astra Film Festival — Figma node I154684:17582;153093:8843
 * White wordmark "ASTRA FILM FESTIVAL" displayed on red (#D22729) background.
 * Aspect ratio: 132:52 (~2.54:1)
 *
 * NOTE: SVG paths below are simplified placeholders.
 * Replace with exact exported SVG from Figma for production.
 */
export function LogoAFF({ className, width = 132, height = 52 }: LogoAFFProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 132 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-label="Astra Film Festival"
    >
      {/* Top: ASTRA FILM */}
      <text
        x="0"
        y="16"
        fill="white"
        fontFamily="Barlow Semi Condensed, sans-serif"
        fontWeight="700"
        fontSize="16"
        letterSpacing="0.1em"
      >
        ASTRA FILM
      </text>
      {/* Bottom: FESTIVAL */}
      <text
        x="0"
        y="44"
        fill="white"
        fontFamily="Barlow Semi Condensed, sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="0.05em"
      >
        FESTIVAL
      </text>
    </svg>
  );
}
