import svgPaths from "@/lib/svg-paths/svg-navbar";

/**
 * LogoAF — "ASTRA FILM" stacked wordmark (white on dark bg)
 *
 * size="default" → 45×30px  (desktop navbar block)
 * size="mobile"  → 78×52px  (mobile full-width navbar bar)
 *
 * Real SVG paths extracted from Figma via Figma Make.
 */
export function LogoAF({
  className = "",
  size = "default",
}: {
  className?: string;
  size?: "default" | "mobile";
}) {
  const dimensions = size === "mobile" ? "h-[52px] w-[78px]" : "h-[30px] w-[45px]";

  return (
    <div className={`overflow-clip relative shrink-0 ${dimensions} ${className}`}>
      {/* "ASTRA" */}
      <div className="absolute inset-[0_0.01%_56.48%_0]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44.9974 13.0545">
          <path d={svgPaths.pc79b1c0} fill="white" />
          <path d={svgPaths.pc9d0300} fill="white" />
          <path d={svgPaths.p1b5a6b00} fill="white" />
          <path d={svgPaths.p9f99c00} fill="white" />
          <path d={svgPaths.p12046400} fill="white" />
        </svg>
      </div>
      {/* "FILM" */}
      <div className="absolute inset-[57.43%_32.54%_0.01%_0.86%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.9692 12.7678">
          <path d={svgPaths.p75bc790} fill="white" />
          <path d={svgPaths.pe688f00} fill="white" />
          <path d={svgPaths.p3a270300} fill="white" />
          <path d={svgPaths.p16ec4100} fill="white" />
        </svg>
      </div>
    </div>
  );
}
