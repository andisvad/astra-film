import { Link } from 'react-router';
import svgPaths from '../../imports/svg-9zl6g24rpg';

interface NewsItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  tag: string;
  link: string;
}

interface NewsSectionProps {
  title?: string;
  showViewAll?: boolean;
  viewAllLink?: string;
  viewAllText?: string;
  newsItems: NewsItem[];
  maxItems?: number;
}

export function NewsSection({
  title = 'Știri',
  showViewAll = true,
  viewAllLink = '/news',
  viewAllText = 'Vezi toate știrile',
  newsItems,
  maxItems = 2,
}: NewsSectionProps) {
  const displayedItems = newsItems.slice(0, maxItems);

  return (
    <div className="bg-white content-stretch flex flex-col gap-9 items-start overflow-clip pb-16 pt-5 px-16 relative w-full">
      <div className="w-full max-w-[1312px] mx-auto">
        {/* Section Title */}
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-[768px]">
          <div className="content-stretch flex gap-6 items-center relative shrink-0 w-full">
            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[40px] whitespace-nowrap">
              {title}
            </p>
            {showViewAll && (
              <Link to={viewAllLink} className="content-stretch flex gap-[10px] items-center justify-center pt-3 relative shrink-0 group">
                <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap group-hover:underline">
                  {viewAllText}
                </p>
                <div className="h-4 relative shrink-0 w-[17px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
                    <path d={svgPaths.p3e0b6180} fill="black" />
                  </svg>
                </div>
              </Link>
            )}
          </div>
        </div>

        {/* News Cards */}
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full mt-9">
          <div className="content-stretch flex gap-12 items-start relative shrink-0 w-full">
            {displayedItems.map((item) => (
              <Link
                key={item.id}
                to={item.link}
                className="content-stretch flex flex-[1_0_0] flex-col gap-6 items-start min-h-px min-w-px relative group"
              >
                <div className="h-[301px] relative shrink-0 w-full overflow-hidden">
                  <div className="absolute h-[300px] left-0 top-[0.5px] w-full">
                    <img
                      alt={item.title}
                      className="absolute inset-0 max-w-none object-cover pointer-events-none size-full group-hover:scale-105 transition-transform duration-300"
                      src={item.imageUrl}
                    />
                  </div>
                  <div className="absolute bg-[#d22729] content-stretch flex items-start left-[-0.5px] p-[10px] top-[0.5px]">
                    <p className="font-['Barlow:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
                      {item.tag}
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-2 items-start not-italic relative shrink-0 text-[#231f20] w-full">
                  <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] relative shrink-0 text-[24px] w-full group-hover:underline">
                    {item.title}
                  </p>
                  <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[16px] w-full">
                    {item.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
