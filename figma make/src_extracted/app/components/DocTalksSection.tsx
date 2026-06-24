import { Link } from 'react-router';
import svgPaths from '../../imports/svg-9zl6g24rpg';

interface DocTalkEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  imageUrl: string;
  detailLink: string;
  hasTickets?: boolean;
  ticketsLink?: string;
}

interface DocTalksSectionProps {
  title?: string;
  subtitle?: string;
  description?: string[];
  viewAllText?: string;
  viewAllLink?: string;
  events: DocTalkEvent[];
  maxEvents?: number;
}

export function DocTalksSection({
  title = 'DocTalks',
  subtitle = 'Un film. O temă care persistă. O sală care nu se ridică imediat.',
  description = [
    'DocTalk e acel moment rar în care cinemaul se transformă în conversație. Când ceea ce vezi se continuă în ceea ce gândești — și împărtășești. Regizori, invitați, jurnaliști, public. Toți în același cadru.',
    'Nu pentru a închide o idee, ci pentru a o deschide.',
  ],
  viewAllText = 'Toate DocTalks',
  viewAllLink = '/doctalks',
  events,
  maxEvents = 2,
}: DocTalksSectionProps) {
  const displayedEvents = events.slice(0, maxEvents);

  return (
    <div className="bg-[#231f20] content-stretch flex flex-col gap-[48px] items-start overflow-clip p-[64px] relative shrink-0 w-full">
      <div className="w-full max-w-[1440px] mx-auto">
        {/* Header Section */}
        <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full">
          {/* Left: Text Content */}
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px min-w-px relative self-stretch">
            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[70px] text-white w-full">
              {title}
            </p>
            <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[24px] text-white w-full">
              {subtitle}
            </p>
            <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white w-full">
              {description.map((paragraph, index) => (
                <p key={index} className={index === 0 ? 'mb-0' : ''}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* View All Link */}
            <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
              <div className="flex flex-row items-end size-full">
                <div className="content-stretch flex items-end pt-[10px] relative size-full">
                  <Link
                    to={viewAllLink}
                    className="content-stretch flex gap-[10px] items-center relative shrink-0 group cursor-pointer hover:opacity-80 transition-opacity"
                  >
                    <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[40px] text-white whitespace-nowrap">
                      {viewAllText}
                    </p>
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

          {/* Right: Event Cards */}
          {displayedEvents.map((event) => (
            <Link
              key={event.id}
              to={event.detailLink}
              className="content-stretch flex flex-col items-start overflow-clip relative group cursor-pointer shrink-0"
              style={{ width: 'calc((100% - 3 * 48px) / 4)' }}
            >
              {/* Image */}
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full aspect-[3/4]">
                <div className="relative shrink-0 w-full h-full overflow-hidden">
                  <img
                    alt={event.title}
                    className="absolute inset-0 max-w-none object-cover pointer-events-none w-full h-full group-hover:scale-105 transition-transform duration-300"
                    src={event.imageUrl}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="content-stretch flex flex-col items-start pt-[10px] relative shrink-0 w-full">
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                  <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full">
                    {/* Title */}
                    <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[24px] text-white w-full group-hover:underline">
                      {event.title}
                    </p>

                    {/* Date/Time and Venue + Tickets */}
                    <div className="content-stretch flex items-end relative shrink-0 w-full">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.3] min-h-px min-w-px not-italic relative text-white">
                        <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] min-w-full relative shrink-0 text-[24px] w-[min-content]">
                          {event.date}, {event.time}
                        </p>
                        <p className="font-['Barlow:Bold',sans-serif] relative shrink-0 text-[16px] w-[155px]">
                          {event.venue}
                        </p>
                      </div>

                      {/* Tickets Button */}
                      {event.hasTickets && (
                        <div className="content-stretch flex flex-col h-[54px] items-start relative shrink-0">
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              if (event.ticketsLink) {
                                window.location.href = event.ticketsLink;
                              }
                            }}
                            className="bg-[#d22729] content-stretch flex h-[54px] items-center justify-end px-[20px] py-[12px] relative shrink-0 hover:bg-[#b52226] transition-colors cursor-pointer"
                          >
                            <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">
                              Bilete
                            </p>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}