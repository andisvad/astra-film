import { Link } from 'react-router';
import svgPaths from '../../imports/svg-9zl6g24rpg';

interface MediaItem {
  id: string;
  imageUrl: string;
  link?: string;
}

interface MediaGalleryProps {
  title?: string;
  showViewAll?: boolean;
  viewAllLink?: string;
  viewAllText?: string;
  mediaItems: MediaItem[];
  maxItems?: number;
}

export function MediaGallery({
  title = 'Media',
  showViewAll = true,
  viewAllLink = '/media',
  viewAllText = 'Vezi galeria',
  mediaItems,
  maxItems = 8,
}: MediaGalleryProps) {
  const displayedItems = mediaItems.slice(0, maxItems);

  return (
    <div className="bg-white h-[474px] relative shrink-0 w-full">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[36px] items-start pb-[64px] pt-[20px] px-[64px] relative size-full">
          {/* Section Title */}
          <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-[768px]">
            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[40px] whitespace-nowrap">
              {title}
            </p>
            {showViewAll && (
              <Link to={viewAllLink} className="content-stretch flex gap-[10px] items-center justify-center pt-[12px] relative shrink-0 group">
                <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] whitespace-nowrap group-hover:underline">
                  {viewAllText}
                </p>
                <div className="h-[16px] relative shrink-0 w-[17px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
                    <path d={svgPaths.p3e0b6180} fill="#231F20" />
                  </svg>
                </div>
              </Link>
            )}
          </div>

          {/* Media Grid */}
          <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full">
            <div className="content-stretch flex gap-[32px] items-start relative shrink-0">
              {displayedItems.map((item) => {
                const content = (
                  <div className="relative shrink-0 size-[304px] overflow-hidden group-hover:opacity-80 transition-opacity">
                    <img
                      alt="Media item"
                      className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                      src={item.imageUrl}
                    />
                  </div>
                );

                return item.link ? (
                  <Link
                    key={item.id}
                    to={item.link}
                    className="group cursor-pointer"
                  >
                    {content}
                  </Link>
                ) : (
                  <div key={item.id}>
                    {content}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
