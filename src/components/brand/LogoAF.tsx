import { cn } from "@/lib/utils";

interface LogoAFProps {
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Logo Astra Film — Figma node I154684:17582;153093:7113
 * White "ASTRA FILM" wordmark on dark (#231F20) background.
 * Dimensions: 78×52 inside 82×82 container with 19px horizontal / 15px vertical padding.
 *
 * NOTE: The SVG paths below are simplified placeholders.
 * Replace with exact exported SVG from Figma for production.
 */
export function LogoAF({ className, width = 78, height = 52 }: LogoAFProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 78 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-label="Astra Film"
    >
      {/* Top line: ASTRA */}
      <text
        x="0"
        y="18"
        fill="white"
        fontFamily="Barlow Semi Condensed, sans-serif"
        fontWeight="700"
        fontSize="22"
        letterSpacing="0.12em"
      >
        ASTRA
      </text>
      {/* Bottom line: FILM */}
      <text
        x="0"
        y="46"
        fill="white"
        fontFamily="Barlow Semi Condensed, sans-serif"
        fontWeight="700"
        fontSize="22"
        letterSpacing="0.12em"
      >
        FILM
      </text>
    </svg>
  );
}
