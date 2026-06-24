import { Link } from 'react-router';
import svgPaths from '../../imports/svg-7jnropb3zl';

interface CompetitionCard {
  id: string;
  title: string;
  description: string;
  backgroundColor: string;
  link: string;
}

interface CompetitionSectionProps {
  title?: string;
  competitions: CompetitionCard[];
}

export function CompetitionSection({
  title = 'Secțiuni competiționale',
  competitions,
}: CompetitionSectionProps) {
  return (
    <div className="bg-white relative shrink-0 w-full">
      <div className="content-stretch flex flex-col gap-[36px] items-start pb-[64px] pt-[20px] px-[64px] relative w-full">
        {/* Section Title */}
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[768px]">
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[40px] w-full">
              {title}
            </p>
          </div>
        </div>

        {/* Main Container */}
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
          {/* Container with two columns */}
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full">
            {/* Left Column */}
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[32px] h-[672px] items-start min-h-px min-w-px relative">
              {/* Card 1 - Competiția România (260px) */}
              {competitions[0] && (
                <Link
                  to={competitions[0].link}
                  className="bg-[#d22729] content-stretch flex flex-col h-[260px] items-start overflow-clip relative shrink-0 w-full group cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <div className="relative shrink-0 w-full">
                    <div className="flex flex-col justify-center size-full">
                      <div className="content-stretch flex flex-col gap-[32px] items-start justify-center p-[48px] relative w-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white w-full">
                            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] min-w-full relative shrink-0 text-[40px] w-[min-content]">
                              {competitions[0].title}
                            </p>
                            <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">
                              {competitions[0].description}
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex h-[24px] items-end relative shrink-0 w-full">
                          <div className="h-[29px] relative shrink-0 w-[32px]">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
                              <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Row with 2 cards (260px) */}
              <div className="content-stretch flex gap-[32px] h-[260px] items-start relative shrink-0 w-full">
                {/* Card 2 - DocSchool */}
                {competitions[1] && (
                  <Link
                    to={competitions[1].link}
                    className="bg-[#a31a1c] content-stretch flex flex-[1_0_0] flex-col h-[260px] items-start min-h-px min-w-px overflow-clip relative group cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
                      <div className="content-stretch flex flex-col gap-[24px] items-start p-[48px] relative size-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white w-full">
                            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">
                              {competitions[1].title}
                            </p>
                            <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">
                              {competitions[1].description}
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-[108px]">
                          <div className="h-[29px] relative shrink-0 w-[32px]">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
                              <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                )}

                {/* Card 3 - DocShort */}
                {competitions[2] && (
                  <Link
                    to={competitions[2].link}
                    className="bg-[#565252] content-stretch flex flex-[1_0_0] flex-col h-[260px] items-start min-h-px min-w-px overflow-clip relative group cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <div className="h-[260px] relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col gap-[24px] items-start p-[48px] relative size-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col gap-[12px] items-start not-italic relative shrink-0 text-white w-full">
                            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">
                              {competitions[2].title}
                            </p>
                            <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">
                              {competitions[2].description}
                            </p>
                          </div>
                        </div>
                        <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-[108px]">
                          <div className="h-[29px] relative shrink-0 w-[32px]">
                            <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
                              <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                )}
              </div>

              {/* "Toate filmele" button - flex-[1_0_0] fills remaining space */}
              <Link
                to="/filme"
                className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-h-px min-w-px px-[48px] relative w-full group cursor-pointer hover:opacity-80 transition-opacity"
              >
                <div aria-hidden="true" className="absolute border-[#231f20] border-[1.5px] border-solid inset-0 pointer-events-none" />
                <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[24px] text-black whitespace-nowrap">
                  Toate filmele
                </p>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-end min-h-px min-w-px relative">
                  <div className="h-[16px] relative shrink-0 w-[17px]">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
                      <path d={svgPaths.p3e0b6180} fill="var(--fill-0, black)" id="icon" />
                    </svg>
                  </div>
                </div>
              </Link>
            </div>

            {/* Right Column - matching Column.tsx exactly */}
            <div className="flex flex-[1_0_0] flex-col gap-[32px] items-start relative">
              {/* Card 4 - Competiția Central și Est-Europeană (320px) */}
              {competitions[3] && (
                <Link
                  to={competitions[3].link}
                  className="bg-[#1e90ff] h-[320px] w-full relative shrink-0 group cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <div className="overflow-clip rounded-[inherit] size-full">
                    <div className="flex items-start p-[48px] size-full">
                      <div className="flex flex-col gap-[24px] h-full flex-1">
                        <div className="flex flex-col gap-[12px] text-white">
                          <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] text-[40px]">
                            {competitions[3].title}
                          </p>
                          <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] text-[16px] max-w-[443px]">
                            {competitions[3].description}
                          </p>
                        </div>
                        <div className="flex-1 flex items-end">
                          <div className="h-[29px] w-[32px]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
                              <path d={svgPaths.p3b2e7500} fill="#231F20" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              )}

              {/* Card 5 - Voci emergente (320px) */}
              {competitions[4] && (
                <Link
                  to={competitions[4].link}
                  className="bg-[#ff9819] h-[320px] w-full relative shrink-0 group cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <div className="overflow-clip rounded-[inherit] size-full">
                    <div className="flex items-start p-[48px] size-full">
                      <div className="flex flex-col gap-[24px] h-full flex-1">
                        <div className="flex flex-col gap-[12px] text-white">
                          <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] text-[40px]">
                            {competitions[4].title}
                          </p>
                          <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] text-[16px] max-w-[458px]">
                            {competitions[4].description}
                          </p>
                        </div>
                        <div className="flex-1 flex items-end">
                          <div className="h-[29px] w-[32px]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
                              <path d={svgPaths.p138a9bf0} fill="#231F20" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          </div>

          {/* Bottom Row - "Vezi tot programul" button */}
          <div className="content-stretch flex h-[100px] items-start relative shrink-0 w-full">
            <Link
              to="/program"
              className="bg-[#f4f2f2] flex-[1_0_0] h-full min-h-px min-w-px relative group cursor-pointer hover:opacity-90 transition-opacity"
            >
              <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
                <div className="content-stretch flex items-center p-[48px] relative size-full">
                  <div className="content-stretch flex flex-col gap-[8px] h-[65px] items-start justify-center relative shrink-0">
                    <div className="content-stretch flex gap-[24px] h-[33px] items-center relative shrink-0 w-full">
                      <div className="h-[40px] relative shrink-0 w-[36px]">
                        <div className="absolute inset-[0_0_-3.75%_0]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 41.5">
                            <g id="Frame 25">
                              <g id="icon">
                                <path d={svgPaths.p1f138b00} fill="var(--fill-0, #231F20)" />
                                <path d={svgPaths.p30000a00} fill="var(--fill-0, #231F20)" />
                              </g>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] gap-[24px] h-[65px] items-center justify-end min-h-px min-w-px relative">
                    <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[40px] whitespace-nowrap">
                      Vezi tot programul
                    </p>
                    <div className="h-[29px] relative shrink-0 w-[32px]">
                      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
                        <path d={svgPaths.p138a9bf0} fill="var(--fill-0, #231F20)" id="icon" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}