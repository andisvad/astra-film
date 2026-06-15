import svgPaths from "@/lib/svg-paths/svg-navbar";
import svgPathsHero from "@/lib/svg-paths/svg-hero-footer";

/**
 * LogoAFJ — "ASTRA FILM JUNIOR" wordmark (white on orange bg)
 *
 * size="navbar"  → 40×16px   (compact inactive band in mobile navbar — Figma Variant2)
 * size="compact" → 76×30px   (compact orange block in navbar)
 * size="full"    → 132×52px  (expanded AFJ band in navbar)
 * size="hero"    → 188×74px  (large hero card — AFJ LP)
 *
 * Real SVG paths extracted from Figma via Figma Make.
 */
export function LogoAFJ({
  className = "",
  size = "compact",
}: {
  className?: string;
  size?: "navbar" | "compact" | "full" | "hero";
}) {
  if (size === "hero") {
    return (
      <div className={`h-[74px] overflow-clip relative shrink-0 w-[188px] ${className}`}>
        {/* "ASTRA" */}
        <div className="absolute inset-[0_43.53%_56.99%_0]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 106.171 31.8096">
            <path d={svgPathsHero.p2d7f7d00} fill="white" />
            <path d={svgPathsHero.p9057ef0} fill="white" />
            <path d={svgPathsHero.p33f69e80} fill="white" />
            <path d={svgPathsHero.p3e9d4b00} fill="white" />
            <path d={svgPathsHero.p31aefd80} fill="white" />
          </svg>
        </div>
        {/* "FILM" */}
        <div className="absolute inset-[0.48%_0_57.49%_62.39%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.7019 31.1055">
            <path d={svgPathsHero.p1a950c70} fill="white" />
            <path d={svgPathsHero.pca76f00} fill="white" />
            <path d={svgPathsHero.p32c584a0} fill="white" />
            <path d={svgPathsHero.p2a23dc00} fill="white" />
          </svg>
        </div>
        {/* "JUNIOR" */}
        <div className="absolute inset-[57.01%_37.63%_0_0]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 117.261 31.8149">
            <path d={svgPathsHero.p46c3d00} fill="white" />
            <path d={svgPathsHero.p1343fff0} fill="white" />
            <path d={svgPathsHero.pf24d9c0} fill="white" />
            <path d={svgPathsHero.p1883cb00} fill="white" />
            <path d={svgPathsHero.p627400} fill="white" />
            <path d={svgPathsHero.p3af86b00} fill="white" />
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
      <div className="absolute inset-[0_43.53%_57.01%_0]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.9204 12.8958">
          <path d={svgPaths.p16df3400} fill="white" />
          <path d={svgPaths.p39dd5f80} fill="white" />
          <path d={svgPaths.p2bdd3a00} fill="white" />
          <path d={svgPaths.p2d0ee700} fill="white" />
          <path d={svgPaths.p29703f00} fill="white" />
        </svg>
      </div>
      {/* "FILM" */}
      <div className="absolute inset-[0.48%_0_57.49%_62.39%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.5816 12.6103">
          <path d={svgPaths.pbaee480} fill="white" />
          <path d={svgPaths.p352489b0} fill="white" />
          <path d={svgPaths.p1e919e00} fill="white" />
          <path d={svgPaths.p23875900} fill="white" />
        </svg>
      </div>
      {/* "JUNIOR" */}
      <div className="absolute inset-[57.01%_37.63%_0_0]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 47.4033 12.8979">
          <path d={svgPaths.p24b96400} fill="white" />
          <path d={svgPaths.p2533e00} fill="white" />
          <path d={svgPaths.p395d8b40} fill="white" />
          <path d={svgPaths.p15dce140} fill="white" />
          <path d={svgPaths.p17c61200} fill="white" />
          <path d={svgPaths.p125eb180} fill="white" />
        </svg>
      </div>
    </div>
  );
}
