import { Link } from 'react-router';
import svgPaths from '../../imports/svg-mi092edhh';

interface PartnersJurySectionProps {
  partnersTitle?: string;
  partnersLink?: string;
  juryTitle?: string;
  juryLink?: string;
}

export function PartnersJurySection({
  partnersTitle = 'Partenerii ediției 2025',
  partnersLink = '/parteneri',
  juryTitle = 'Juriu',
  juryLink = '/juriu',
}: PartnersJurySectionProps) {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="flex flex-col items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[80px] items-center p-[64px] relative w-full">
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full">
            {/* Partners Card */}
            <Link
              to={partnersLink}
              className="bg-[#f4f2f2] content-stretch flex flex-[1_0_0] flex-col h-[82px] items-start justify-center min-h-px min-w-px overflow-clip relative group cursor-pointer hover:bg-[#e8e6e6] transition-colors"
            >
              <div className="relative shrink-0 w-full">
                <div className="flex flex-col justify-center size-full">
                  <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[24px] relative w-full">
                    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative">
                        <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#231f20] text-[24px] w-full">
                          {partnersTitle}
                        </p>
                      </div>
                      <div className="h-[16px] relative shrink-0 w-[120px]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 16">
                          <g>
                            <path d={svgPaths.p26e43680} fill="#231F20" />
                          </g>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>

            {/* Jury Card */}
            <div className="content-stretch flex flex-[1_0_0] gap-[32px] h-[82px] items-start min-h-px min-w-px relative">
              <Link
                to={juryLink}
                className="bg-white flex-[1_0_0] min-h-px min-w-px relative self-stretch group cursor-pointer hover:bg-[#f9f9f9] transition-colors"
              >
                <div className="content-stretch flex flex-col items-start justify-center overflow-clip relative rounded-[inherit] size-full">
                  <div className="relative shrink-0 w-full">
                    <div className="flex flex-col justify-center size-full">
                      <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[24px] relative w-full">
                        <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
                          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-h-px min-w-px relative">
                            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#231f20] text-[24px] w-full">
                              {juryTitle}
                            </p>
                          </div>
                          <div className="h-[16px] relative shrink-0 w-[120px]">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 16">
                              <g>
                                <path d={svgPaths.p26e43680} fill="#231F20" />
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div aria-hidden="true" className="absolute border-[#231f20] border-[1.5px] border-solid inset-[-1.5px] pointer-events-none" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
