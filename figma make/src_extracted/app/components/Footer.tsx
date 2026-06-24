import { Link } from "react-router";
import { useState } from "react";
import svgPaths from "../../imports/svg-8pb3e92ytg";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Handle newsletter signup
    console.log("Newsletter signup:", email);
  };

  return (
    <footer className="bg-white w-full">
      {/* Newsletter and Donation Section */}
      <div className="flex flex-col lg:flex-row w-full">
        {/* Newsletter Section (Left - Gray Background) */}
        <div className="bg-[#f4f2f2] flex-1 p-8 lg:p-16">
          <div className="max-w-[688px]">
            {/* Newsletter Header */}
            <div className="mb-6 lg:mb-[10px]">
              <h2 className="font-['Barlow_Semi_Condensed'] font-bold text-[32px] lg:text-[40px] leading-[1.2] text-[#231f20] mb-2 lg:mb-[10px]">
                Abonează-te la newsletter
              </h2>
              <p className="font-['Barlow'] font-normal text-[16px] lg:text-[18px] leading-[1.5] text-[#231f20]">
                Anunțuri de program, invitați, premiere, tot ce contează — direct în inbox.
              </p>
            </div>

            {/* Newsletter Form */}
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col lg:flex-row gap-4 lg:gap-[26px] items-start lg:items-center">
              <div className="bg-white flex-1 h-[60px] w-full relative">
                <div className="flex items-center h-full px-5 py-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Introdu adresa de email"
                    className="flex-1 font-['Barlow'] text-[16px] leading-[1.5] text-[#231f20] placeholder:text-[rgba(0,0,0,0.6)] outline-none bg-transparent"
                  />
                  <svg className="w-[17px] h-4 flex-shrink-0" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
                    <path d={svgPaths.p3e0b6180} fill="#231F20" />
                  </svg>
                </div>
              </div>
              
              <div className="flex flex-col justify-center h-auto lg:h-[67px] w-full lg:w-[149px]">
                <p className="font-['Barlow'] text-[12px] leading-[1.5] text-[#231f20]">
                  Prin înscrierea la newsletter, ești de acord cu{" "}
                  <Link to="/privacy" className="underline hover:text-[#d22729] transition-colors">
                    Politica de Confidențialitate
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Donation Section (Right - Red Background) */}
        <div className="bg-[#d22729] w-full lg:w-[388px] p-8 lg:p-16 flex flex-col gap-5">
          <div>
            <h2 className="font-['Barlow_Semi_Condensed'] font-bold text-[32px] lg:text-[40px] leading-[1.2] text-white mb-2 lg:mb-[10px]">
              Fă o donație
            </h2>
            <p className="font-['Barlow'] font-normal text-[16px] lg:text-[18px] leading-[1.5] text-white">
              Mic gest. Mare impact. Ca într-un documentar bun.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/donate"
              className="flex items-center justify-center px-[30px] py-3 h-[54px] border-[1.5px] border-solid border-white hover:bg-white hover:text-[#d22729] transition-colors"
            >
              <span className="font-['Barlow_SemiBold'] text-[16px] leading-[1.5] text-white whitespace-nowrap hover:text-[#d22729]">
                Donează
              </span>
            </Link>
            <Link
              to="/contact"
              className="flex items-center justify-center px-6 py-3 h-[54px] hover:bg-[rgba(255,255,255,0.1)] transition-colors"
            >
              <span className="font-['Barlow_SemiBold'] text-[16px] leading-[1.5] text-white underline whitespace-nowrap">
                Contactează-ne
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="px-8 lg:px-16 py-12 lg:py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Column - Logo, Address, Social */}
          <div className="flex flex-col gap-8 w-full lg:w-[745px]">
            {/* Logo */}
            <div className="h-[40px] w-[235px] relative overflow-clip">
              <div className="absolute inset-[0_43.52%_0_0]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 132.724 40">
                  <g>
                    <path d={svgPaths.p1e398600} fill="#D22729" />
                    <path d={svgPaths.p1f4e4280} fill="#D22729" />
                    <path d={svgPaths.p36724c00} fill="#D22729" />
                    <path d={svgPaths.p2eb2d0f0} fill="#D22729" />
                    <path d={svgPaths.pf71580} fill="#D22729" />
                  </g>
                </svg>
              </div>
              <div className="absolute inset-[1.12%_0_1.11%_62.38%]">
                <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 88.3981 39.1114">
                  <g>
                    <path d={svgPaths.p16da9880} fill="#D22729" />
                    <path d={svgPaths.p272600} fill="#D22729" />
                    <path d={svgPaths.p171440} fill="#D22729" />
                    <path d={svgPaths.p336ac300} fill="#D22729" />
                  </g>
                </svg>
              </div>
            </div>

            {/* Address */}
            <div className="flex flex-col gap-1">
              <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                Adresă:
              </p>
              <p className="font-['Barlow'] font-normal text-[14px] leading-[1.5] text-[#231f20]">
                11 Piața Mică, Sibiu, Romania
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-[22px]">
              {/* Facebook */}
              <Link to="#" className="w-6 h-6 hover:opacity-70 transition-opacity" aria-label="Facebook">
                <div className="relative size-full">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <path d={svgPaths.p2c56c980} fill="#231F20" />
                  </svg>
                </div>
              </Link>

              {/* Instagram */}
              <Link to="#" className="w-6 h-6 hover:opacity-70 transition-opacity" aria-label="Instagram">
                <div className="relative size-full">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path clipRule="evenodd" d={svgPaths.p9b0b480} fill="#231F20" fillRule="evenodd" />
                  </svg>
                </div>
              </Link>

              {/* TikTok */}
              <Link to="#" className="w-6 h-6 hover:opacity-70 transition-opacity" aria-label="TikTok">
                <div className="relative size-full flex items-center justify-center">
                  <svg className="w-[18px] h-[18px]" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path clipRule="evenodd" d={svgPaths.p7a740c0} fill="#231F20" fillRule="evenodd" />
                  </svg>
                </div>
              </Link>

              {/* YouTube */}
              <Link to="#" className="w-6 h-6 hover:opacity-70 transition-opacity" aria-label="Youtube">
                <div className="relative size-full">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.0141 14.012">
                    <path d={svgPaths.p1fcc3d80} fill="#231F20" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>

          {/* Right Columns - Navigation Links */}
          <div className="flex flex-col sm:flex-row gap-8 sm:gap-6 flex-1">
            {/* Column 1 */}
            <div className="flex flex-col gap-0 flex-1">
              <Link to="/team" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Echipa festivalului
                </p>
              </Link>
              <Link to="/about" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Povestea noastră
                </p>
              </Link>
              <Link to="/jury" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Juriul ediției
                </p>
              </Link>
              <Link to="/partners" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Parteneri
                </p>
              </Link>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-0 flex-1">
              <Link to="/archive" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Arhivă
                </p>
              </Link>
              <Link to="/media" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Galerie media
                </p>
              </Link>
              <Link to="/news" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Știri
                </p>
              </Link>
              <Link to="/volunteers" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Voluntari
                </p>
              </Link>
              <Link to="/press" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Acreditări presă
                </p>
              </Link>
              <Link to="/faq" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Întrebări frecvente
                </p>
              </Link>
              <Link to="/contact" className="py-2 hover:opacity-70 transition-opacity">
                <p className="font-['Barlow'] font-semibold text-[14px] leading-[1.5] text-[#231f20]">
                  Contact
                </p>
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Bar - Divider and Copyright */}
        <div className="mt-12 pt-8 border-t border-[#231f20]">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <p className="font-['Barlow'] font-normal text-[14px] leading-[1.5] text-[#231f20] whitespace-nowrap">
              © 2025 Astra Film Festival. All rights reserved.
            </p>
            
            <div className="flex flex-wrap gap-6 font-['Roboto'] font-normal text-[14px] leading-[1.5]">
              <Link to="/privacy" className="text-[#231f20] underline hover:opacity-70 transition-opacity">
                Politica de confidențialitate
              </Link>
              <Link to="/terms" className="text-[#231f20] underline hover:opacity-70 transition-opacity">
                Termeni și condiții
              </Link>
              <Link to="/cookies" className="text-[#231f20] underline hover:opacity-70 transition-opacity">
                Setări cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}