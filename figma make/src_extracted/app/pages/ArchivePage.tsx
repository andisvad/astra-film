import { Link } from 'react-router';
import { AffNavbar } from '../components/AffNavbar';
import { Footer } from '../components/Footer';

export function ArchivePage() {
  // Years from 2024 down to 2007 (matching the Figma design exactly)
  const yearsRow1 = [2024, 2023, 2022, 2021, 2020, 2019];
  const yearsRow2 = [2018, 2017, 2016, 2015, 2014, 2013];
  const yearsRow3 = [2012, 2011, 2010, 2009, 2008, 2007];

  return (
    <div className="relative w-full bg-white">
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 w-full z-50">
        <AffNavbar />
      </div>

      {/* Main Content */}
      <div className="absolute bg-white content-stretch flex flex-col items-start left-0 overflow-clip pt-[82px] top-0 w-full">
        {/* Breadcrumb */}
        <div className="relative shrink-0 w-full">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center pt-[60px] px-16 relative w-full">
              <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[12px] text-black">
                AFF  &gt;  Arhivă  &gt;  Astra Film Festival 2024
              </p>
            </div>
          </div>
        </div>

        {/* Event Section */}
        <div className="bg-white content-stretch flex flex-col gap-16 items-center overflow-clip pb-16 pt-5 px-16 relative shrink-0 w-[1440px]">
          {/* Header */}
          <div className="content-stretch flex gap-6 items-center relative shrink-0 w-full">
            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[70px] text-[#231f20] whitespace-nowrap">
              Edițiile trecute
            </p>
          </div>

          {/* Content - Films Grid */}
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <div className="content-stretch flex flex-col items-end relative shrink-0 w-full">
              <div className="content-stretch flex flex-col items-center relative shrink-0 w-full">
                <div className="content-stretch flex flex-col gap-9 items-center relative shrink-0 w-full">
                  {/* Row 1 */}
                  <div className="content-stretch flex gap-9 items-start relative shrink-0 w-full">
                    {yearsRow1.map((year) => (
                      <Link
                        key={year}
                        to={`/editii-trecute/${year}`}
                        className="flex-[1_0_0] h-[188px] min-h-px min-w-px overflow-clip relative group"
                      >
                        {/* Red Background */}
                        <div className="absolute bg-[#d22729] h-[401px] left-0 top-0 w-[301px] group-hover:bg-[#A02621] transition-colors" />
                        
                        {/* Year Number */}
                        <div className="absolute content-stretch flex flex-col items-start left-[-3px] top-[70.5px] w-[193px]">
                          <div className="content-stretch flex gap-4 h-12 items-center relative shrink-0 w-full">
                            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
                              <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[70px] text-center w-full group-hover:scale-105 transition-transform">
                                {year}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* Row 2 */}
                  <div className="content-stretch flex gap-9 items-start relative shrink-0 w-full">
                    {yearsRow2.map((year) => (
                      <Link
                        key={year}
                        to={`/editii-trecute/${year}`}
                        className="flex-[1_0_0] h-[188px] min-h-px min-w-px overflow-clip relative group"
                      >
                        <div className="absolute bg-[#d22729] h-[401px] left-0 top-0 w-[301px] group-hover:bg-[#A02621] transition-colors" />
                        <div className="absolute content-stretch flex flex-col items-start left-[-3px] top-[70.5px] w-[193px]">
                          <div className="content-stretch flex gap-4 h-12 items-center relative shrink-0 w-full">
                            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
                              <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[70px] text-center w-full group-hover:scale-105 transition-transform">
                                {year}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* Row 3 */}
                  <div className="content-stretch flex gap-9 items-start relative shrink-0 w-full">
                    {yearsRow3.map((year) => (
                      <Link
                        key={year}
                        to={`/editii-trecute/${year}`}
                        className="flex-[1_0_0] h-[188px] min-h-px min-w-px overflow-clip relative group"
                      >
                        <div className="absolute bg-[#d22729] h-[401px] left-0 top-0 w-[301px] group-hover:bg-[#A02621] transition-colors" />
                        <div className="absolute content-stretch flex flex-col items-start left-[-2.67px] top-[70.5px] w-[193px]">
                          <div className="content-stretch flex gap-4 h-12 items-center relative shrink-0 w-full">
                            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative">
                              <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[70px] text-center w-full group-hover:scale-105 transition-transform">
                                {year}
                              </p>
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
