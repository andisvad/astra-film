/**
 * LogoAFD — "ASTRA DOME" wordmark (white)
 *
 * size="compact" → two-line stacked text, ~14px (compact inactive band)
 * size="full"    → two-line stacked text, ~22px (expanded Dome band in navbar)
 *
 * Placeholder: replace with real SVG paths extracted from Figma node 154679:15199.
 */
export function LogoAFD({
  className = "",
  size = "compact",
}: {
  className?: string;
  size?: "compact" | "full";
}) {
  const textSize = size === "full" ? "text-[22px]" : "text-[13px]";
  return (
    <div
      className={`font-['Barlow_Semi_Condensed',sans-serif] font-bold text-white leading-[1.1] ${textSize} ${className}`}
    >
      <div>ASTRA</div>
      <div>DOME</div>
    </div>
  );
}
