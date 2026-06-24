import { Link } from 'react-router';

interface Partner {
  id: string;
  name: string;
  logoUrl: string;
  link?: string;
}

interface PartnersSectionProps {
  title?: string;
  partners: Partner[];
  columns?: number;
  backgroundColor?: string;
  showViewAll?: boolean;
  viewAllLink?: string;
  viewAllText?: string;
}

export function PartnersSection({
  title = 'Partenerii ediției',
  partners,
  columns = 6,
  backgroundColor = '#f4f2f2',
  showViewAll = false,
  viewAllLink = '/parteneri',
  viewAllText = 'Vezi toți partenerii',
}: PartnersSectionProps) {
  return (
    <div className="relative shrink-0 w-full" style={{ backgroundColor }}>
      <div className="content-stretch flex flex-col gap-9 items-start pb-16 pt-12 px-16 relative w-full">
        <div className="w-full max-w-[1312px] mx-auto">
          {/* Section Title */}
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full mb-9">
            <div className="content-stretch flex gap-6 items-center justify-between relative shrink-0 w-full">
              <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[40px]">
                {title}
              </p>
              {showViewAll && (
                <Link to={viewAllLink} className="content-stretch flex gap-[10px] items-center justify-center pt-3 relative shrink-0 group">
                  <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap group-hover:underline">
                    {viewAllText}
                  </p>
                </Link>
              )}
            </div>
          </div>

          {/* Partners Grid */}
          <div 
            className="grid gap-8 items-center w-full"
            style={{ 
              gridTemplateColumns: `repeat(${columns}, 1fr)`,
            }}
          >
            {partners.map((partner) => {
              const content = (
                <div className="bg-white flex items-center justify-center p-6 relative w-full h-[120px] group-hover:shadow-lg transition-shadow">
                  <img
                    src={partner.logoUrl}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              );

              return partner.link ? (
                <Link
                  key={partner.id}
                  to={partner.link}
                  className="group cursor-pointer"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content}
                </Link>
              ) : (
                <div key={partner.id} className="group">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
