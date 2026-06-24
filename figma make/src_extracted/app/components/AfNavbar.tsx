import { Link } from "react-router";
import { LogoAstraFilmSmall, LogoAFJ } from "./Logos";
import svgPaths from "../../imports/svg-xn7mzxa01d";

export function AfNavbar() {
  return (
    <div className="fixed bg-white content-stretch flex flex-col h-[82px] items-center justify-center left-0 top-0 w-full z-50">
      <div className="content-stretch flex items-center relative shrink-0 w-full px-4 md:px-0">
        {/* Logo AF - Black - Full width on mobile, flex on desktop */}
        <Link to="/" className="bg-[#231f20] h-[82px] relative flex-1 md:flex-none md:w-[82px]">
          <div className="content-stretch flex flex-col items-start px-[18px] md:px-[19px] py-[15px] md:py-[26px] relative size-full justify-center">
            <LogoAstraFilmSmall size="mobile" className="md:h-[30px] md:w-[45px]" />
          </div>
        </Link>

        {/* AFF Logo - Red - Hidden on mobile, visible on desktop */}
        <Link to="/aff" className="bg-[#d22729] hidden md:block h-[82px] relative shrink-0 w-[116px]">
          <div className="content-stretch flex flex-col gap-[6px] items-start justify-center px-[20px] py-[26px] relative size-full">
            <div className="h-[30px] overflow-clip relative shrink-0 w-[76px]">
              <div className="absolute contents inset-[0_0_56.99%_0]">
                <div className="absolute inset-[0_43.53%_56.99%_0]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 42.9204 12.9041">
                    <path d={svgPaths.p3f2bb680} fill="white" />
                    <path d={svgPaths.p20ecdc00} fill="white" />
                    <path d={svgPaths.p28517d00} fill="white" />
                    <path d={svgPaths.p1c5c4d80} fill="white" />
                    <path d={svgPaths.pa699a00} fill="white" />
                  </svg>
                </div>
                <div className="absolute inset-[0.48%_0_57.46%_62.39%]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28.5816 12.6185">
                    <path d={svgPaths.p1bc19800} fill="white" />
                    <path d={svgPaths.p3ef2c180} fill="white" />
                    <path d={svgPaths.pc56fa00} fill="white" />
                    <path d={svgPaths.p18edce80} fill="white" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-[56.98%_20.83%_0.01%_0.49%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 59.7944 12.9041">
                  <path d={svgPaths.p12394400} fill="white" />
                  <path d={svgPaths.p27f17b00} fill="white" />
                  <path d={svgPaths.p373dab80} fill="white" />
                  <path d={svgPaths.p294a4780} fill="white" />
                  <path d={svgPaths.p28b65b00} fill="white" />
                  <path d={svgPaths.p21618800} fill="white" />
                  <path d={svgPaths.p26341900} fill="white" />
                  <path d={svgPaths.p14a80900} fill="white" />
                </svg>
              </div>
            </div>
          </div>
        </Link>

        {/* AFJ Logo - Orange - Hidden on mobile, visible on desktop */}
        <Link to="/junior" className="bg-[#ff9819] hidden md:flex content-stretch flex-col gap-[6px] items-start justify-center px-[20px] py-[26px] relative shrink-0 w-[116px] h-[82px]">
          <LogoAFJ />
        </Link>

        {/* Burger Menu */}
        <div className="content-stretch flex-col items-start px-[20px] md:px-[26px] relative shrink-0 w-auto md:w-[82px] hidden md:flex">
          <div className="content-stretch flex h-[82px] items-center justify-center relative shrink-0 w-full">
            <div className="relative shrink-0 size-[30px]">
              <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
                <path d={svgPaths.p32e8c080} fill="black" />
              </svg>
            </div>
          </div>
        </div>

        {/* Mobile Burger Menu */}
        <div className="flex md:hidden items-center justify-center px-4">
          <div className="relative shrink-0 size-[30px]">
            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
              <path d={svgPaths.p32e8c080} fill="white" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}