import svgPaths from "@/lib/svg-paths/svg-navbar";
import svgPathsHero from "@/lib/svg-paths/svg-hero-footer";

/**
 * LogoAFF — "ASTRA FILM FESTIVAL" wordmark (white on red bg)
 *
 * size="navbar"  → 40×16px   (compact inactive band in mobile navbar — Figma Variant2)
 * size="compact" → 76×30px   (compact red block in navbar)
 * size="full"    → 132×52px  (expanded AFF band in navbar)
 * size="hero"    → 248×97px  (large hero card — AFF LP)
 * size="hero-sm" → 183×72px  (large hero card — mobile)
 *
 * Real SVG paths extracted from Figma via Figma Make.
 */
export function LogoAFF({
  className = "",
  size = "compact",
}: {
  className?: string;
  size?: "navbar" | "compact" | "full" | "hero" | "hero-sm";
}) {
  if (size === "hero" || size === "hero-sm") {
    const dim = size === "hero" ? "h-[97px] w-[248px]" : "h-[72px] w-[183px]";
    return (
      <div className={`overflow-clip relative shrink-0 ${dim} ${className}`}>
        {/* "ASTRA" */}
        <div className="absolute inset-[0_43.53%_56.99%_0]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 140.056 41.7232">
            <path d={svgPathsHero.p2ca21940} fill="white" />
            <path d={svgPathsHero.p31848800} fill="white" />
            <path d={svgPathsHero.p310ca080} fill="white" />
            <path d={svgPathsHero.p3d6e0900} fill="white" />
            <path d={svgPathsHero.p17f50900} fill="white" />
          </svg>
        </div>
        {/* "FILM" */}
        <div className="absolute inset-[0.48%_0_57.46%_62.39%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 93.2663 40.7997">
            <path d={svgPathsHero.p245d08c0} fill="white" />
            <path d={svgPathsHero.p3f202c00} fill="white" />
            <path d={svgPathsHero.p227a0e00} fill="white" />
            <path d={svgPathsHero.p2e382a80} fill="white" />
          </svg>
        </div>
        {/* "FESTIVAL" */}
        <div className="absolute inset-[56.98%_20.83%_0.01%_0.49%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 195.118 41.7232">
            <path d={svgPathsHero.p161ff00} fill="white" />
            <path d={svgPathsHero.p3bc48180} fill="white" />
            <path d={svgPathsHero.p7bd6500} fill="white" />
            <path d={svgPathsHero.p15962fb0} fill="white" />
            <path d={svgPathsHero.p201438f0} fill="white" />
            <path d={svgPathsHero.p10104dc0} fill="white" />
            <path d={svgPathsHero.p37549a00} fill="white" />
            <path d={svgPathsHero.peacbf80} fill="white" />
          </svg>
        </div>
      </div>
    );
  }

  const dimensions =
    size === "full" ? "h-[52px] w-[132px]" :
    size === "navbar" ? "h-[16px] w-[40px]" :
    "h-[30px] w-[76px]";

  return (
    <div className={`overflow-clip relative shrink-0 ${dimensions} ${className}`}>
      {/* "ASTRA" */}
      <div className="absolute inset-[0_43.53%_56.99%_0]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74.546 22.3671">
          <path d={svgPaths.p20b2f880} fill="white" />
          <path d={svgPaths.p3b73700} fill="white" />
          <path d={svgPaths.p3f806880} fill="white" />
          <path d={svgPaths.p5a87c00} fill="white" />
          <path d={svgPaths.p2d3fbb00} fill="white" />
        </svg>
      </div>
      {/* "FILM" */}
      <div className="absolute inset-[0.48%_0_57.46%_62.39%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49.6418 21.872">
          <path d={svgPaths.p273f2cb0} fill="white" />
          <path d={svgPaths.p4d11e40} fill="white" />
          <path d={svgPaths.pc391080} fill="white" />
          <path d={svgPaths.pdc6ecf0} fill="white" />
        </svg>
      </div>
      {/* "FESTIVAL" */}
      <div className="absolute inset-[56.98%_20.83%_0.01%_0.49%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103.853 22.3671">
          <path d={svgPaths.p3964380} fill="white" />
          <path d={svgPaths.p2570d600} fill="white" />
          <path d={svgPaths.p353a2580} fill="white" />
          <path d={svgPaths.p36bb3600} fill="white" />
          <path d={svgPaths.p10533c00} fill="white" />
          <path d={svgPaths.p1c492200} fill="white" />
          <path d={svgPaths.p9926800} fill="white" />
          <path d={svgPaths.p2af88a00} fill="white" />
        </svg>
      </div>
    </div>
  );
}
