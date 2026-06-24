import { Link } from 'react-router';
import svgPaths from '../../imports/svg-mi092edhh';

interface EventCard {
  id: string;
  type: 'concert' | 'exhibition';
  title: string;
  description: string;
  imageUrl: string;
  link: string;
}

interface ConcertExhibitionCardsProps {
  concertTitle?: string;
  exhibitionTitle?: string;
  concerts: EventCard[];
  exhibitions: EventCard[];
}

export function ConcertExhibitionCards({
  concertTitle = 'Concerte',
  exhibitionTitle = 'Expoziții',
  concerts,
  exhibitions,
}: ConcertExhibitionCardsProps) {
  const concert = concerts[0];
  const exhibition = exhibitions[0];

  return (
    <div className="bg-white content-stretch flex flex-col gap-[36px] items-start pb-[64px] pt-[36px] px-[64px] relative shrink-0 w-full">
      <div className="w-full max-w-[1440px] mx-auto">
        {/* Row with both cards */}
        <div className="content-stretch flex gap-[32px] h-[371px] items-start relative shrink-0 w-full">
          {/* Concert Card */}
          {concert && (
            <Link
              to={concert.link}
              className="bg-[#f4f2f2] content-stretch flex flex-[1_0_0] items-start overflow-clip relative self-stretch min-h-px min-w-px group cursor-pointer hover:opacity-90 transition-opacity"
            >
              {/* Image Section */}
              <div className="content-stretch flex flex-col h-full items-start justify-center overflow-clip relative shrink-0 w-1/2">
                <div className="h-[377px] relative shrink-0 w-[506px]">
                  <img
                    alt={concert.title}
                    className="absolute inset-0 max-w-none object-cover pointer-events-none size-full group-hover:scale-105 transition-transform duration-300"
                    src={concert.imageUrl}
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-[1_0_0] h-full min-h-px min-w-px relative">
                <div className="flex flex-col justify-center size-full">
                  <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[48px] relative size-full">
                    {/* Text Content */}
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[#231f20] w-full">
                        <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">
                          {concertTitle}
                        </p>
                        <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">
                          {concert.description}
                        </p>
                      </div>
                    </div>

                    {/* Arrow Icon */}
                    <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-full">
                      <div className="h-[29px] relative shrink-0 w-[32px]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
                          <path d={svgPaths.p138a9bf0} fill="#231F20" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          )}

          {/* Exhibition Card */}
          {exhibition && (
            <Link
              to={exhibition.link}
              className="bg-[#f4f2f2] content-stretch flex flex-[1_0_0] items-start overflow-clip relative self-stretch min-h-px min-w-px group cursor-pointer hover:opacity-90 transition-opacity"
            >
              {/* Image Section */}
              <div className="content-stretch flex flex-col h-full items-start justify-center overflow-clip relative shrink-0 w-1/2">
                <div className="h-[377px] relative shrink-0 w-[506px]">
                  <img
                    alt={exhibition.title}
                    className="absolute inset-0 max-w-none object-cover pointer-events-none size-full group-hover:scale-105 transition-transform duration-300"
                    src={exhibition.imageUrl}
                  />
                </div>
              </div>

              {/* Content Section */}
              <div className="flex-[1_0_0] h-full min-h-px min-w-px relative">
                <div className="flex flex-col justify-center size-full">
                  <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[48px] relative size-full">
                    {/* Text Content */}
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-[#231f20] w-full">
                        <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">
                          {exhibitionTitle}
                        </p>
                        <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">
                          {exhibition.description}
                        </p>
                      </div>
                    </div>

                    {/* Arrow Icon */}
                    <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-full">
                      <div className="h-[29px] relative shrink-0 w-[32px]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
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
    </div>
  );
}