import { Link, useLocation } from "react-router";
import { useState } from "react";
import { LogoAstraFilmSmall, LogoAFF, LogoAFJ, LogoAFJFull, AFFPeriodDescriptor, AFJPeriodDescriptor } from "./Logos";
import svgPaths from "../../imports/svg-92aria0xtm";

// Menu Icon
function MenuIcon() {
  return (
    <div className="relative shrink-0 size-[30px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g>
          <path d={svgPaths.p30684680} fill="#231F20" />
        </g>
      </svg>
    </div>
  );
}

// Close Icon
function CloseIcon() {
  return (
    <div className="relative shrink-0 size-[30px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 30">
        <g>
          <line x1="5" y1="5" x2="25" y2="25" stroke="#231F20" strokeWidth="2" />
          <line x1="25" y1="5" x2="5" y2="25" stroke="#231F20" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

export function AstraHeader() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Detect which section we're in
  const isHomePage = location.pathname === "/";
  const isAffSection = location.pathname.startsWith("/aff") || location.pathname.startsWith("/program") || 
                       location.pathname.startsWith("/sectiuni") || location.pathname.startsWith("/doctalks") ||
                       location.pathname.startsWith("/portret-de-autor") || location.pathname.startsWith("/concerte") ||
                       location.pathname.startsWith("/expozitii") || location.pathname.startsWith("/docschool") ||
                       location.pathname.startsWith("/film/") || location.pathname.startsWith("/festival") ||
                       location.pathname.startsWith("/competitie") || location.pathname.startsWith("/bilete");
  const isAfjSection = location.pathname.startsWith("/junior") || location.pathname.startsWith("/afj");

  return (
    <div className="bg-white content-stretch flex flex-col h-[82px] items-center justify-center w-full z-50 sticky top-0">
      <div className="content-stretch flex items-center relative shrink-0 w-full max-w-[1440px]">
        {/* Logo AF - Black */}
        <Link 
          to="/" 
          className={`bg-[#231f20] content-stretch flex flex-col items-start justify-center h-[82px] relative ${
            isAffSection || isAfjSection ? 'shrink-0 w-[82px] px-[18px] py-[26px]' : 'flex-[1_0_0] min-w-px px-[19px] py-[15px]'
          }`}
        >
          {isAffSection || isAfjSection ? (
            <LogoAstraFilmSmall size="default" />
          ) : (
            <LogoAstraFilmSmall size="mobile" />
          )}
        </Link>

        {/* Logo AFF - Red section */}
        {isAffSection ? (
          <div className="bg-[#d22729] flex-[1_0_0] h-[82px] min-h-px min-w-px relative">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[26px] relative size-full">
                {/* Logo and descriptor */}
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0">
                  <LogoAFF size="full" />
                  <div className="content-stretch flex flex-col gap-[10px] items-start pt-[4px] relative shrink-0 w-[108px]">
                    <AFFPeriodDescriptor />
                  </div>
                </div>
                
                {/* Navigation items */}
                <div className="content-stretch hidden lg:flex flex-[1_0_0] gap-[24px] items-center justify-end min-h-px min-w-px relative">
                  <Link to="/program" className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] text-[14px] text-white whitespace-nowrap hover:opacity-80 transition-opacity">
                    Program
                  </Link>
                  <Link to="/competitie" className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] text-[14px] text-white whitespace-nowrap hover:opacity-80 transition-opacity">
                    Competiție
                  </Link>
                  <Link to="/sectiuni-tematice" className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] text-[14px] text-white whitespace-nowrap hover:opacity-80 transition-opacity">
                    Secțiuni tematice
                  </Link>
                  <Link 
                    to="/bilete" 
                    className="content-stretch flex items-center justify-center relative shrink-0 w-[78px]"
                  >
                    <div className="content-stretch flex items-start justify-end px-[20px] py-[8px] relative shrink-0 border-[1.5px] border-solid border-white hover:border-[3px] transition-all">
                      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] text-[14px] text-white whitespace-nowrap">Bilete</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Link 
            to="/aff" 
            className="bg-[#d22729] content-stretch flex flex-col gap-[6px] h-[82px] items-start justify-center px-5 py-[15px] relative shrink-0 w-[116px] hover:bg-[#B52725] transition-colors"
          >
            <LogoAFF size="compact" />
          </Link>
        )}

        {/* Logo AFJ - Orange section */}
        {isAfjSection ? (
          <div className="bg-[#ff9819] flex-[1_0_0] h-[82px] min-h-px min-w-px relative">
            <div className="flex flex-row items-center size-full">
              <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[26px] relative size-full">
                {/* Logo */}
                <div className="content-stretch flex gap-[24px] items-center relative shrink-0">
                  <LogoAFJFull />
                  <div className="content-stretch flex flex-col gap-[10px] items-start pt-[4px] relative shrink-0 w-[108px]">
                    <AFJPeriodDescriptor />
                  </div>
                </div>
                
                {/* Navigation items for AFJ */}
                <div className="content-stretch hidden lg:flex flex-[1_0_0] gap-[24px] items-center justify-end min-h-px min-w-px relative">
                  <Link to="/junior" className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] text-[14px] text-white whitespace-nowrap hover:opacity-80 transition-opacity">
                    Program
                  </Link>
                  <Link to="/junior" className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] text-[14px] text-white whitespace-nowrap hover:opacity-80 transition-opacity">
                    Filme
                  </Link>
                  <Link to="/junior" className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] text-[14px] text-white whitespace-nowrap hover:opacity-80 transition-opacity">
                    Ateliere
                  </Link>
                  <Link to="/junior" className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] text-[14px] text-white whitespace-nowrap hover:opacity-80 transition-opacity">
                    Benzi desenate
                  </Link>
                  <Link 
                    to="/junior" 
                    className="content-stretch flex items-center justify-center relative shrink-0 w-[78px]"
                  >
                    <div className="content-stretch flex items-start justify-end px-[20px] py-[8px] relative shrink-0 border-[1.5px] border-solid border-white hover:border-[3px] transition-all">
                      <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] text-[14px] text-white whitespace-nowrap">Bilete</p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Link 
            to="/junior" 
            className="bg-[#ff9819] content-stretch flex flex-col gap-[6px] h-[82px] items-start justify-center px-5 py-[26px] relative shrink-0 w-[116px] hover:bg-[#ED8A00] transition-colors"
          >
            <LogoAFJ />
          </Link>
        )}

        {/* Burger Menu */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="content-stretch flex flex-col items-center justify-center relative shrink-0 w-[82px] h-[82px] hover:bg-gray-50 transition-colors"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile/Desktop Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-[82px] left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-50">
          <div className="max-w-[1440px] mx-auto">
            <nav className="flex flex-col py-6 px-8 gap-4">
              <Link
                to="/"
                className="font-['Barlow_Semi_Condensed:Bold',sans-serif] text-[20px] text-[#231f20] hover:text-[#d22729] transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Acasă
              </Link>
              
              <div className="border-t border-gray-200 my-2" />
              
              <div className="space-y-3">
                <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] text-[16px] text-[#d22729] uppercase">
                  Astra Film Festival
                </p>
                <Link
                  to="/aff"
                  className="font-['Barlow:Regular',sans-serif] text-[18px] text-[#231f20] hover:text-[#d22729] transition-colors block pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Despre Festival
                </Link>
                <Link
                  to="/program"
                  className="font-['Barlow:Regular',sans-serif] text-[18px] text-[#231f20] hover:text-[#d22729] transition-colors block pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Program
                </Link>
                <Link
                  to="/sectiuni-competitionale"
                  className="font-['Barlow:Regular',sans-serif] text-[18px] text-[#231f20] hover:text-[#d22729] transition-colors block pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Secțiuni Competiționale
                </Link>
                <Link
                  to="/sectiuni-tematice"
                  className="font-['Barlow:Regular',sans-serif] text-[18px] text-[#231f20] hover:text-[#d22729] transition-colors block pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Secțiuni Tematice
                </Link>
                <Link
                  to="/doctalks"
                  className="font-['Barlow:Regular',sans-serif] text-[18px] text-[#231f20] hover:text-[#d22729] transition-colors block pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  DocTalks
                </Link>
                <Link
                  to="/portret-de-autor"
                  className="font-['Barlow:Regular',sans-serif] text-[18px] text-[#231f20] hover:text-[#d22729] transition-colors block pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Portret de Autor
                </Link>
                <Link
                  to="/concerte"
                  className="font-['Barlow:Regular',sans-serif] text-[18px] text-[#231f20] hover:text-[#d22729] transition-colors block pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Concerte
                </Link>
                <Link
                  to="/expozitii"
                  className="font-['Barlow:Regular',sans-serif] text-[18px] text-[#231f20] hover:text-[#d22729] transition-colors block pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Expoziții
                </Link>
                <Link
                  to="/docschool"
                  className="font-['Barlow:Regular',sans-serif] text-[18px] text-[#231f20] hover:text-[#d22729] transition-colors block pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  DocSchool
                </Link>
              </div>

              <div className="border-t border-gray-200 my-2" />

              <div className="space-y-3">
                <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] text-[16px] text-[#ff9819] uppercase">
                  Astra Film Junior
                </p>
                <Link
                  to="/junior"
                  className="font-['Barlow:Regular',sans-serif] text-[18px] text-[#231f20] hover:text-[#ff9819] transition-colors block pl-4"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Despre Junior
                </Link>
              </div>

              <div className="border-t border-gray-200 my-2" />

              <Link
                to="/editii-trecute"
                className="font-['Barlow_Semi_Condensed:Bold',sans-serif] text-[20px] text-[#231f20] hover:text-[#d22729] transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Ediții Trecute
              </Link>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
