import { Link } from 'react-router';
import svgPaths from '../../imports/svg-mi092edhh';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface TicketsSubscriptionsSectionProps {
  title?: string;
  subtitle?: string;
  description?: string[];
  buttonText?: string;
  buttonLink?: string;
  backgroundImageUrl?: string;
}

export function TicketsSubscriptionsSection({
  title = 'Ia-ți abonament și descoperă Astra Film Festival',
  subtitle,
  description = [
    'Astra Film Festival înseamnă peste 100 de documentare din toată lumea, întâlniri cu regizori, discuții care continuă după proiecții.',
    'E locul unde vezi ce contează și înțelegi mai mult.',
  ],
  buttonText = 'Bilete și abonamente',
  buttonLink = '/bilete',
  backgroundImageUrl = 'https://images.unsplash.com/photo-1759103570737-8485420df3a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjB0aGVhdGVyJTIwYXVkaWVuY2UlMjBzZWF0cyUyMHJlZHxlbnwxfHx8fDE3NzM4NDk4MDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
}: TicketsSubscriptionsSectionProps) {
  return (
    <div className="relative shrink-0 w-full">
      {/* Background Image with Overlay */}
      {backgroundImageUrl && (
        <ImageWithFallback
          alt=""
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={backgroundImageUrl}
        />
      )}
      
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start p-[64px] relative w-full">
          <div className="content-stretch flex flex-[1_0_0] gap-[32px] items-start min-h-px min-w-px relative">
            {/* Left: Section Title and Description */}
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[560px]">
              <div className="content-stretch flex flex-col gap-[24px] items-start not-italic relative shrink-0 text-white w-full">
                <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] relative shrink-0 text-[40px] w-full">
                  {title}
                </p>
                {subtitle && (
                  <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] relative shrink-0 text-[18px] w-full">
                    {subtitle}
                  </p>
                )}
                <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[18px] w-full">
                  {description.map((paragraph, index) => (
                    <p key={index} className={index === 0 ? 'mb-0' : ''}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: CTA Button */}
            <div className="content-stretch flex flex-[1_0_0] h-[214px] items-end justify-end min-h-px min-w-px pt-[10px] relative">
              <div className="content-stretch flex items-center relative shrink-0">
                <Link
                  to={buttonLink}
                  className="bg-[#d22729] content-stretch flex items-center justify-between px-[48px] py-[20px] relative shrink-0 w-[493px] group cursor-pointer hover:bg-[#a31a1c] transition-colors"
                >
                  <div className="flex flex-col font-['Barlow_Semi_Condensed:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[40px] text-white whitespace-nowrap">
                    <p className="leading-[1.2]">{buttonText}</p>
                  </div>
                  <div className="h-[30px] relative shrink-0 w-[32px]">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 30">
                      <path d={svgPaths.p90e47f0} fill="white" />
                    </svg>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}