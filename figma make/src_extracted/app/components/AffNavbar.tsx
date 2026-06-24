import { Link } from "react-router";
import { LogoAstraFilmSmall, LogoAFF, LogoAFJ } from "./Logos";
import svgPaths from "../../imports/svg-yvgzfybtap";

export function AffNavbar() {
  return (
    <div className="fixed bg-white content-stretch flex flex-col h-[82px] items-center justify-center left-0 top-0 w-full z-50">
      <div className="content-stretch flex items-center relative shrink-0 w-full">
        {/* Logo AF - Black */}
        <Link to="/" className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[82px] md:w-[82px]">
          <div className="bg-[#231f20] content-stretch flex flex-col items-center justify-center px-[18px] py-[26px] relative shrink-0 size-[82px]">
            <LogoAstraFilmSmall />
          </div>
        </Link>

        {/* Logo AFF - Red with nav */}
        <div className="bg-[#d22729] flex-[1_0_0] h-[82px] min-h-px min-w-px relative">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex gap-[10px] items-center px-[10px] md:px-[20px] py-[26px] relative size-full">
              <div className="content-stretch flex gap-[12px] md:gap-[24px] items-center relative shrink-0 w-auto md:w-[274px]">
                <div className="hidden md:block">
                  <LogoAFF size="full" />
                </div>
                <div className="content-stretch flex flex-col gap-[10px] items-start pt-[4px] relative shrink-0 w-[108px] hidden md:flex">
                  <div className="h-[36px] relative shrink-0 w-[114px]">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 114 36">
                      <g clipPath="url(#clip0_3_46702)">
                        <path d={svgPaths.p2a959900} fill="black" />
                        <path d={svgPaths.p6612a00} fill="black" />
                        <path d={svgPaths.p103d8780} fill="black" />
                        <path d={svgPaths.p110a3f40} fill="black" />
                        <path d={svgPaths.p6dbf480} fill="black" />
                        <path d={svgPaths.p54b0d00} fill="black" />
                        <path d={svgPaths.p3421ea00} fill="black" />
                        <path d={svgPaths.pb089600} fill="black" />
                        <path d={svgPaths.p6a83930} fill="black" />
                        <path d={svgPaths.p1e6ee800} fill="black" />
                        <path d={svgPaths.p11e0ec00} fill="black" />
                        <path d={svgPaths.p371ced00} fill="black" />
                        <path d={svgPaths.p16425500} fill="black" />
                        <path d={svgPaths.p80fd100} fill="black" />
                        <path d={svgPaths.pffa100} fill="black" />
                        <path d={svgPaths.p330e4500} fill="black" />
                        <path d={svgPaths.p20a77500} fill="black" />
                        <path d={svgPaths.p22c35700} fill="black" />
                        <path d={svgPaths.p5e3f900} fill="black" />
                        <path d={svgPaths.p34747000} fill="black" />
                        <path d={svgPaths.p310a200} fill="black" />
                        <path d={svgPaths.p7030800} fill="white" />
                        <path d={svgPaths.p16d1f000} fill="white" />
                        <path d={svgPaths.p271dc500} fill="white" />
                        <path d={svgPaths.p1b24e400} fill="white" />
                        <path d={svgPaths.p15737200} fill="white" />
                      </g>
                      <defs>
                        <clipPath id="clip0_3_46702">
                          <rect fill="white" height="36" width="114" />
                        </clipPath>
                      </defs>
                    </svg>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] gap-[12px] md:gap-[24px] items-center justify-end min-h-px min-w-px relative">
                <Link to="/program" className="content-stretch items-center justify-center relative shrink-0 hidden md:flex">
                  <p className="font-['Barlow_SemiBold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Program</p>
                </Link>
                <Link to="/sectiuni-competitionale" className="content-stretch flex-col items-center justify-center relative shrink-0 hidden md:flex">
                  <p className="font-['Barlow_SemiBold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Competiție</p>
                </Link>
                <Link to="/sectiuni-tematice" className="content-stretch flex-col items-center justify-center relative shrink-0 hidden md:flex">
                  <p className="font-['Barlow_SemiBold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Secțiuni tematice</p>
                </Link>
                <div className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[78px] hidden md:flex">
                  <div className="content-stretch flex items-start justify-end px-[20px] py-[8px] relative shrink-0">
                    <div aria-hidden="true" className="absolute border-[1.5px] border-solid border-white inset-[-1.5px] pointer-events-none" />
                    <p className="font-['Barlow_SemiBold',sans-serif] font-semibold leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">Bilete</p>
                  </div>
                </div>
                {/* Mobile Menu Icon */}
                <div className="flex md:hidden items-center justify-center">
                  <div className="relative shrink-0 size-[30px]">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                      <path d={svgPaths.p32e8c080} fill="white" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logo AFJ - Orange */}
        <Link to="/junior" className="bg-[#ff9819] content-stretch flex-col gap-[6px] items-start justify-center px-[20px] py-[26px] relative shrink-0 w-[116px] hidden lg:flex">
          <LogoAFJ />
        </Link>

        {/* Burger Menu - Desktop */}
        <div className="content-stretch flex-col items-start px-[26px] relative shrink-0 w-[82px] hidden lg:flex">
          <div className="content-stretch flex h-[82px] items-center justify-center relative shrink-0 w-full">
            <div className="relative shrink-0 size-[30px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                <path d={svgPaths.p32e8c080} fill="black" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}