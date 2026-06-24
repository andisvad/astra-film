import { Link } from 'react-router';
import svgPaths from '../../imports/svg-kmv1ah82dj';

interface ThematicSectionCardProps {
  title?: string;
  description?: string;
  imageUrl?: string;
  link?: string;
}

export function ThematicSectionCard({
  title = 'Secțiuni tematice',
  description = 'Pentru a-ți putea oferi cât mai multe posibilități de a explora universul Astra Film, am creat aceste parcursuri tematice care sunt menite să grupeze filmele prezentate în festival sub cele mai actuale sau discutate teme din societate și nu numai',
  imageUrl,
  link = '/sectiuni',
}: ThematicSectionCardProps) {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[36px] items-start pt-[36px] px-[64px] relative shrink-0 w-full">
      <div className="w-full max-w-[1440px] mx-auto">
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full">
          <div className="content-stretch flex gap-[32px] h-[371px] items-start relative shrink-0 w-full">
            <Link
              to={link}
              className="bg-[#d22729] content-stretch flex flex-[1_0_0] items-start min-h-px min-w-px overflow-clip relative self-stretch group cursor-pointer hover:opacity-90 transition-opacity"
            >
              {/* Image Section - Left Side */}
              <div className="content-stretch flex flex-col h-full items-center justify-center overflow-clip relative shrink-0 w-[640px]">
                {imageUrl && (
                  <div className="h-[959px] relative shrink-0 w-[1204px]">
                    <div className="absolute inset-0 overflow-hidden pointer-events-none">
                      <img
                        alt={title}
                        className="absolute h-[87.14%] left-[0.48%] max-w-none top-[14.2%] w-[104.1%] object-cover group-hover:scale-105 transition-transform duration-300"
                        src={imageUrl}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Content Section - Right Side */}
              <div className="flex-[1_0_0] h-full min-h-px min-w-px relative">
                <div className="flex flex-col justify-center size-full">
                  <div className="content-stretch flex flex-col gap-[24px] items-start justify-center p-[48px] relative size-full">
                    {/* Text Content */}
                    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
                      <div className="content-stretch flex flex-col gap-[8px] items-start not-italic relative shrink-0 text-white w-full">
                        <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">
                          {title}
                        </p>
                        <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">
                          {description}
                        </p>
                      </div>
                    </div>

                    {/* Arrow Icon */}
                    <div className="content-stretch flex flex-[1_0_0] items-end min-h-px min-w-px relative w-full">
                      <div className="h-[29px] relative shrink-0 w-[32px]">
                        <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
                          <path d={svgPaths.p138a9bf0} fill="white" />
                        </svg>
                      </div>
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