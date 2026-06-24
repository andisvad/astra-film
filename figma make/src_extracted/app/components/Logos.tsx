// Centralized Logo Components for Astra Film Festival
// Extracted from Figma designs: UiNavbarAfV0.tsx and AfDesktop.tsx

import svgPathsNavbar from '../../imports/svg-xn7mzxa01d';
import svgPathsHero from '../../imports/svg-8pb3e92ytg';

// ============================================================================
// NAVBAR LOGOS (Small versions for header)
// ============================================================================

// Small Astra Film Logo - Used in black navbar section
// Default size: 30x45px (for navbar)
// Mobile size: 52x78px (for AfNavbar mobile)
export function LogoAstraFilmSmall({ 
  className = "", 
  size = "default" 
}: { 
  className?: string;
  size?: "default" | "mobile";
}) {
  const dimensions = size === "mobile" 
    ? "h-[52px] w-[78px]" 
    : "h-[30px] w-[45px]";
  
  return (
    <div className={`overflow-clip relative shrink-0 ${dimensions} ${className}`}>
      {/* Top part - "ASTRA" */}
      <div className="absolute inset-[0_0.01%_56.48%_0]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44.9974 13.0545">
          <g>
            <path d={svgPathsNavbar.pc79b1c0} fill="white" />
            <path d={svgPathsNavbar.pc9d0300} fill="white" />
            <path d={svgPathsNavbar.p1b5a6b00} fill="white" />
            <path d={svgPathsNavbar.p9f99c00} fill="white" />
            <path d={svgPathsNavbar.p12046400} fill="white" />
          </g>
        </svg>
      </div>
      {/* Bottom part - "FILM" */}
      <div className="absolute inset-[57.43%_32.54%_0.01%_0.86%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.9692 12.7678">
          <g>
            <path d={svgPathsNavbar.p75bc790} fill="white" />
            <path d={svgPathsNavbar.pe688f00} fill="white" />
            <path d={svgPathsNavbar.p3a270300} fill="white" />
            <path d={svgPathsNavbar.p16ec4100} fill="white" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// AFF Logo - Astra Film Festival (for red navbar section)
// Default size: 30x76px (compact for HomePage/AfNavbar)
// Full size: 52x132px (for AffNavbar with descriptor)
export function LogoAFF({ 
  className = "", 
  size = "compact" 
}: { 
  className?: string;
  size?: "compact" | "full";
}) {
  const dimensions = size === "full" 
    ? "h-[52px] w-[132px]" 
    : "h-[30px] w-[76px]";
  
  return (
    <div className={`overflow-clip relative shrink-0 ${dimensions} ${className}`}>
      {/* Top section */}
      <div className="absolute contents inset-[0_0_56.99%_0]">
        {/* Top left - "ASTRA" */}
        <div className="absolute inset-[0_43.53%_56.99%_0]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74.546 22.3671">
            <g>
              <path d={svgPathsNavbar.p20b2f880} fill="white" />
              <path d={svgPathsNavbar.p3b73700} fill="white" />
              <path d={svgPathsNavbar.p3f806880} fill="white" />
              <path d={svgPathsNavbar.p5a87c00} fill="white" />
              <path d={svgPathsNavbar.p2d3fbb00} fill="white" />
            </g>
          </svg>
        </div>
        {/* Top right - "FILM" */}
        <div className="absolute inset-[0.48%_0_57.46%_62.39%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 49.6418 21.872">
            <g>
              <path d={svgPathsNavbar.p273f2cb0} fill="white" />
              <path d={svgPathsNavbar.p4d11e40} fill="white" />
              <path d={svgPathsNavbar.pc391080} fill="white" />
              <path d={svgPathsNavbar.pdc6ecf0} fill="white" />
            </g>
          </svg>
        </div>
      </div>
      {/* Bottom section - "FESTIVAL" */}
      <div className="absolute inset-[56.98%_20.83%_0.01%_0.49%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 103.853 22.3671">
          <g>
            <path d={svgPathsNavbar.p3964380} fill="white" />
            <path d={svgPathsNavbar.p2570d600} fill="white" />
            <path d={svgPathsNavbar.p353a2580} fill="white" />
            <path d={svgPathsNavbar.p36bb3600} fill="white" />
            <path d={svgPathsNavbar.p10533c00} fill="white" />
            <path d={svgPathsNavbar.p1c492200} fill="white" />
            <path d={svgPathsNavbar.p9926800} fill="white" />
            <path d={svgPathsNavbar.p2af88a00} fill="white" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// AFJ Logo - Astra Film Junior (for orange navbar section)
export function LogoAFJ({ className = "" }: { className?: string }) {
  return (
    <div className={`h-[30px] overflow-clip relative shrink-0 w-[76px] ${className}`}>
      {/* Top section */}
      <div className="absolute contents inset-[0_0_57.01%_0]">
        {/* Top left - "ASTRA" */}
        <div className="absolute inset-[0_43.53%_57.01%_0]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.9204 12.8958">
            <g>
              <path d={svgPathsNavbar.p16df3400} fill="white" />
              <path d={svgPathsNavbar.p39dd5f80} fill="white" />
              <path d={svgPathsNavbar.p2bdd3a00} fill="white" />
              <path d={svgPathsNavbar.p2d0ee700} fill="white" />
              <path d={svgPathsNavbar.p29703f00} fill="white" />
            </g>
          </svg>
        </div>
        {/* Top right - "FILM" */}
        <div className="absolute inset-[0.48%_0_57.49%_62.39%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.5816 12.6103">
            <g>
              <path d={svgPathsNavbar.pbaee480} fill="white" />
              <path d={svgPathsNavbar.p352489b0} fill="white" />
              <path d={svgPathsNavbar.p1e919e00} fill="white" />
              <path d={svgPathsNavbar.p23875900} fill="white" />
            </g>
          </svg>
        </div>
      </div>
      {/* Bottom section - "JUNIOR" */}
      <div className="absolute inset-[57.01%_37.63%_0_0]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 47.4033 12.8979">
          <g>
            <g>
              <path d={svgPathsNavbar.p24b96400} fill="white" />
              <path d={svgPathsNavbar.p2533e00} fill="white" />
              <path d={svgPathsNavbar.p395d8b40} fill="white" />
              <path d={svgPathsNavbar.p15dce140} fill="white" />
              <path d={svgPathsNavbar.p17c61200} fill="white" />
            </g>
            <path d={svgPathsNavbar.p125eb180} fill="white" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// AFJ Logo - Full size (for expanded orange header section)
// Size: 52x132px (same height as AFF full logo)
export function LogoAFJFull({ className = "" }: { className?: string }) {
  return (
    <div className={`h-[52px] overflow-clip relative shrink-0 w-[132px] ${className}`}>
      {/* Top section */}
      <div className="absolute contents inset-[0_0_57.01%_0]">
        {/* Top left - "ASTRA" */}
        <div className="absolute inset-[0_43.53%_57.01%_0]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.9204 12.8958">
            <g>
              <path d={svgPathsNavbar.p16df3400} fill="white" />
              <path d={svgPathsNavbar.p39dd5f80} fill="white" />
              <path d={svgPathsNavbar.p2bdd3a00} fill="white" />
              <path d={svgPathsNavbar.p2d0ee700} fill="white" />
              <path d={svgPathsNavbar.p29703f00} fill="white" />
            </g>
          </svg>
        </div>
        {/* Top right - "FILM" */}
        <div className="absolute inset-[0.48%_0_57.49%_62.39%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.5816 12.6103">
            <g>
              <path d={svgPathsNavbar.pbaee480} fill="white" />
              <path d={svgPathsNavbar.p352489b0} fill="white" />
              <path d={svgPathsNavbar.p1e919e00} fill="white" />
              <path d={svgPathsNavbar.p23875900} fill="white" />
            </g>
          </svg>
        </div>
      </div>
      {/* Bottom section - "JUNIOR" */}
      <div className="absolute inset-[57.01%_37.63%_0_0]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 47.4033 12.8979">
          <g>
            <g>
              <path d={svgPathsNavbar.p24b96400} fill="white" />
              <path d={svgPathsNavbar.p2533e00} fill="white" />
              <path d={svgPathsNavbar.p395d8b40} fill="white" />
              <path d={svgPathsNavbar.p15dce140} fill="white" />
              <path d={svgPathsNavbar.p17c61200} fill="white" />
            </g>
            <path d={svgPathsNavbar.p125eb180} fill="white" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// Period Descriptor - The edition year/info badge for AFF header
export function AFFPeriodDescriptor({ className = "" }: { className?: string }) {
  return (
    <div className={`h-[36px] relative shrink-0 w-[114px] ${className}`}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 114 36">
        <g clipPath="url(#clip0_3_46702)">
          <path d={svgPathsNavbar.p2a959900} fill="black" />
          <path d={svgPathsNavbar.p6612a00} fill="black" />
          <path d={svgPathsNavbar.p103d8780} fill="black" />
          <path d={svgPathsNavbar.p110a3f40} fill="black" />
          <path d={svgPathsNavbar.p6dbf480} fill="black" />
          <path d={svgPathsNavbar.p54b0d00} fill="black" />
          <path d={svgPathsNavbar.p3421ea00} fill="black" />
          <path d={svgPathsNavbar.pb089600} fill="black" />
          <path d={svgPathsNavbar.p6a83930} fill="black" />
          <path d={svgPathsNavbar.p1e6ee800} fill="black" />
          <path d={svgPathsNavbar.p11e0ec00} fill="black" />
          <path d={svgPathsNavbar.p371ced00} fill="black" />
          <path d={svgPathsNavbar.p16425500} fill="black" />
          <path d={svgPathsNavbar.p80fd100} fill="black" />
          <path d={svgPathsNavbar.pffa100} fill="black" />
          <path d={svgPathsNavbar.p330e4500} fill="black" />
          <path d={svgPathsNavbar.p20a77500} fill="black" />
          <path d={svgPathsNavbar.p22c35700} fill="black" />
          <path d={svgPathsNavbar.p5e3f900} fill="black" />
          <path d={svgPathsNavbar.p34747000} fill="black" />
          <path d={svgPathsNavbar.p310a200} fill="black" />
          <path d={svgPathsNavbar.p7030800} fill="white" />
          <path d={svgPathsNavbar.p16d1f000} fill="white" />
          <path d={svgPathsNavbar.p271dc500} fill="white" />
          <path d={svgPathsNavbar.p1b24e400} fill="white" />
          <path d={svgPathsNavbar.p15737200} fill="white" />
        </g>
        <defs>
          <clipPath id="clip0_3_46702">
            <rect fill="white" height="36" width="114" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

// Period Descriptor - The edition year/info badge for AFJ header
export function AFJPeriodDescriptor({ className = "" }: { className?: string }) {
  return (
    <div className={`h-[36px] relative shrink-0 w-[114px] ${className}`}>
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 114 36">
        <g clipPath="url(#clip0_afj_descriptor)">
          <path d={svgPathsNavbar.p2a959900} fill="black" />
          <path d={svgPathsNavbar.p6612a00} fill="black" />
          <path d={svgPathsNavbar.p103d8780} fill="black" />
          <path d={svgPathsNavbar.p110a3f40} fill="black" />
          <path d={svgPathsNavbar.p6dbf480} fill="black" />
          <path d={svgPathsNavbar.p54b0d00} fill="black" />
          <path d={svgPathsNavbar.p3421ea00} fill="black" />
          <path d={svgPathsNavbar.pb089600} fill="black" />
          <path d={svgPathsNavbar.p6a83930} fill="black" />
          <path d={svgPathsNavbar.p1e6ee800} fill="black" />
          <path d={svgPathsNavbar.p11e0ec00} fill="black" />
          <path d={svgPathsNavbar.p371ced00} fill="black" />
          <path d={svgPathsNavbar.p16425500} fill="black" />
          <path d={svgPathsNavbar.p80fd100} fill="black" />
          <path d={svgPathsNavbar.pffa100} fill="black" />
          <path d={svgPathsNavbar.p330e4500} fill="black" />
          <path d={svgPathsNavbar.p20a77500} fill="black" />
          <path d={svgPathsNavbar.p22c35700} fill="black" />
          <path d={svgPathsNavbar.p5e3f900} fill="black" />
          <path d={svgPathsNavbar.p34747000} fill="black" />
          <path d={svgPathsNavbar.p310a200} fill="black" />
          <path d={svgPathsNavbar.p7030800} fill="white" />
          <path d={svgPathsNavbar.p16d1f000} fill="white" />
          <path d={svgPathsNavbar.p271dc500} fill="white" />
          <path d={svgPathsNavbar.p1b24e400} fill="white" />
          <path d={svgPathsNavbar.p15737200} fill="white" />
        </g>
        <defs>
          <clipPath id="clip0_afj_descriptor">
            <rect fill="white" height="36" width="114" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

// ============================================================================
// HERO LOGOS (Large versions for main content)
// ============================================================================

// Large Astra Film Festival Logo - Used in hero sections
export function LogoAstraFilmFestivalLarge({ className = "" }: { className?: string }) {
  return (
    <div className={`h-[97px] overflow-clip relative shrink-0 w-[248px] ${className}`}>
      {/* Top section - "ASTRA FILM" */}
      <div className="absolute contents inset-[0_0_56.99%_0]">
        {/* "ASTRA" */}
        <div className="absolute inset-[0_43.53%_56.99%_0]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 140.056 41.7232">
            <g>
              <path d={svgPathsHero.p2ca21940} fill="white" />
              <path d={svgPathsHero.p31848800} fill="white" />
              <path d={svgPathsHero.p310ca080} fill="white" />
              <path d={svgPathsHero.p3d6e0900} fill="white" />
              <path d={svgPathsHero.p17f50900} fill="white" />
            </g>
          </svg>
        </div>
        {/* "FILM" */}
        <div className="absolute inset-[0.48%_0_57.46%_62.39%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 93.2663 40.7997">
            <g>
              <path d={svgPathsHero.p245d08c0} fill="white" />
              <path d={svgPathsHero.p3f202c00} fill="white" />
              <path d={svgPathsHero.p227a0e00} fill="white" />
              <path d={svgPathsHero.p2e382a80} fill="white" />
            </g>
          </svg>
        </div>
      </div>
      {/* Bottom section - "FESTIVAL" */}
      <div className="absolute inset-[56.98%_20.83%_0.01%_0.49%]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 195.118 41.7232">
          <g>
            <path d={svgPathsHero.p161ff00} fill="white" />
            <path d={svgPathsHero.p3bc48180} fill="white" />
            <path d={svgPathsHero.p7bd6500} fill="white" />
            <path d={svgPathsHero.p15962fb0} fill="white" />
            <path d={svgPathsHero.p201438f0} fill="white" />
            <path d={svgPathsHero.p10104dc0} fill="white" />
            <path d={svgPathsHero.p37549a00} fill="white" />
            <path d={svgPathsHero.peacbf80} fill="white" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// Large Astra Film Junior Logo - Used in orange card
export function LogoAstraFilmJuniorLarge({ className = "" }: { className?: string }) {
  return (
    <div className={`h-[74px] overflow-clip relative shrink-0 w-[188px] ${className}`}>
      {/* Top section - "ASTRA FILM" */}
      <div className="absolute contents inset-[0_0_57.01%_0]">
        {/* "ASTRA" */}
        <div className="absolute inset-[0_43.53%_56.99%_0]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 106.171 31.8096">
            <g>
              <path d={svgPathsHero.p2d7f7d00} fill="white" />
              <path d={svgPathsHero.p9057ef0} fill="white" />
              <path d={svgPathsHero.p33f69e80} fill="white" />
              <path d={svgPathsHero.p3e9d4b00} fill="white" />
              <path d={svgPathsHero.p31aefd80} fill="white" />
            </g>
          </svg>
        </div>
        {/* "FILM" */}
        <div className="absolute inset-[0.48%_0_57.49%_62.39%]">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 70.7019 31.1055">
            <g>
              <path d={svgPathsHero.p1a950c70} fill="white" />
              <path d={svgPathsHero.pca76f00} fill="white" />
              <path d={svgPathsHero.p32c584a0} fill="white" />
              <path d={svgPathsHero.p2a23dc00} fill="white" />
            </g>
          </svg>
        </div>
      </div>
      {/* Bottom section - "JUNIOR" */}
      <div className="absolute inset-[57.01%_37.63%_0_0]">
        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 117.261 31.8149">
          <g>
            <g>
              <path d={svgPathsHero.p46c3d00} fill="white" />
              <path d={svgPathsHero.p1343fff0} fill="white" />
              <path d={svgPathsHero.pf24d9c0} fill="white" />
              <path d={svgPathsHero.p1883cb00} fill="white" />
              <path d={svgPathsHero.p627400} fill="white" />
            </g>
            <path d={svgPathsHero.p3af86b00} fill="white" />
          </g>
        </svg>
      </div>
    </div>
  );
}