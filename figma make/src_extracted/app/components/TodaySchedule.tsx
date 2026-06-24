import { Link } from 'react-router';
import svgPaths from '../../imports/svg-9zl6g24rpg';

interface ScheduleEvent {
  id: string;
  title: string;
  time: string;
  venue: string;
  imageUrl: string;
  detailLink: string;
  hasTickets?: boolean;
  ticketsLink?: string;
}

interface TodayScheduleProps {
  title?: string;
  viewAllText?: string;
  viewAllLink?: string;
  events: ScheduleEvent[];
  maxEvents?: number;
}

export function TodaySchedule({
  title = 'Urmează astăzi',
  viewAllText = 'Vezi tot programul',
  viewAllLink = '/program',
  events,
  maxEvents = 4,
}: TodayScheduleProps) {
  const displayedEvents = events.slice(0, maxEvents);

  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start overflow-clip p-[64px] relative shrink-0 w-full">
      <div className="w-full max-w-[1440px] mx-auto">
        {/* Title and View All */}
        <div className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full">
          <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[70px] whitespace-nowrap">
            {title}
          </p>
          <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
            <Link to={viewAllLink} className="flex-[1_0_0] h-full min-h-px min-w-px relative group cursor-pointer">
              <div className="flex flex-row items-center justify-end size-full">
                <div className="content-stretch flex gap-[10px] items-center justify-end pt-[10px] relative size-full">
                  <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[40px] whitespace-nowrap group-hover:text-[#d22729] transition-colors">
                    {viewAllText}
                  </p>
                  <div className="h-[30px] relative shrink-0 w-[32px]">
                    <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 30">
                      <path d={svgPaths.p90e47f0} fill="#231F20" className="group-hover:fill-[#d22729] transition-colors" />
                    </svg>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Events Grid */}
        <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full mt-[48px]">
          {displayedEvents.map((event) => (
            <Link
              key={event.id}
              to={event.detailLink}
              className="bg-white content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px overflow-clip relative cursor-pointer group hover:shadow-lg transition-shadow"
            >
              {/* Image */}
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full aspect-[3/4]">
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
                    <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] not-italic relative shrink-0 text-[#231f20] text-[24px] w-full group-hover:underline">
                      {event.title}
                    </p>

                    {/* Time and Venue + Tickets Button */}
                    <div className="content-stretch flex items-end relative shrink-0 w-full">
                      <div className="content-stretch flex flex-[1_0_0] flex-col items-start leading-[1.3] min-h-px min-w-px not-italic relative text-[#231f20]">
                        <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] min-w-full relative shrink-0 text-[24px] w-[min-content]">
                          {event.time}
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