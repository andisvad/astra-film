import { useState } from "react";
import { Link } from "react-router-dom";
import { PageLayout } from "../components/PageLayout";
import { Breadcrumb } from "../components/Breadcrumb";
import { cn } from "../components/ui/utils";

const DAYS = [
  { label: "Lun 20", date: "20 OCT" },
  { label: "Mar 21", date: "21 OCT" },
  { label: "Mie 22", date: "22 OCT" },
  { label: "Joi 23", date: "23 OCT" },
  { label: "Vin 24", date: "24 OCT" },
  { label: "Sam 25", date: "25 OCT" },
  { label: "Dum 26", date: "26 OCT" },
];

const VENUES = ["Astra Film Cinema", "Sala Thalia", "Casa de Cultura", "Astra Dome"];

const MOCK_EVENTS = DAYS.flatMap((day, di) =>
  VENUES.flatMap((venue, vi) =>
    Array.from({ length: 2 + (di % 3) }, (_, i) => ({
      id: `${di}-${vi}-${i}`,
      title: ["Lectii de zbor", "Colectiv", "Acasa", "Romania neimblanzita", "Tata muta muntii"][(di + vi + i) % 5],
      time: `${10 + i * 3}:00`,
      venue, day: day.date, dayIndex: di,
    }))
  )
);

export default function CalendarTablePage() {
  const [activeDay, setActiveDay] = useState(0);
  const dayEvents = MOCK_EVENTS.filter((e) => e.dayIndex === activeDay);
  const eventsByVenue = VENUES.map((v) => ({ venue: v, events: dayEvents.filter((e) => e.venue === v) }));

  return (
    <PageLayout>
      <Breadcrumb items={[
        { label: "Acasa", href: "/" },
        { label: "Festival", href: "/festival" },
        { label: "Program", href: "/festival/program" },
        { label: "Calendar" },
      ]} />
      <section className="bg-white">
        <div className="max-w-[1312px] mx-auto px-5 md:px-16 pt-5 pb-16">
          <div className="flex items-baseline justify-between mb-8">
            <h1 className="font-['Barlow_Semi_Condensed'] font-bold text-[40px] md:text-[70px] leading-[1.2] text-[#231F20]">Calendar</h1>
            <Link to="/festival/program/calendar/list" className="text-[#231F20] font-semibold hover:text-[#D22729] transition-colors">Vezi ca lista</Link>
          </div>
          <div className="flex gap-2 md:gap-4 overflow-x-auto pb-4 mb-8 border-b border-[#231F20]/10">
            {DAYS.map((day, i) => (
              <button key={i} onClick={() => setActiveDay(i)}
                className={cn("px-4 md:px-6 py-3 font-['Barlow_Semi_Condensed'] font-bold text-[16px] md:text-[20px] whitespace-nowrap cursor-pointer transition-colors",
                  i === activeDay ? "text-[#D22729] border-b-2 border-[#D22729]" : "text-[#231F20]/50 hover:text-[#231F20]"
                )}>{day.label}</button>
            ))}
          </div>
          <div className="flex flex-col gap-8">
            {eventsByVenue.map(({ venue, events }) => (
              <div key={venue}>
                <h3 className="font-['Barlow_Semi_Condensed'] font-bold text-[24px] text-[#231F20] mb-4">{venue}</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {events.map((evt) => (
                    <Link key={evt.id} to={`/festival/film/${evt.title.toLowerCase().replace(/\\s+/g, "-")}`}
                      className="group border border-[#231F20]/10 p-4 hover:border-[#D22729] transition-colors">
                      <p className="font-['Barlow_Semi_Condensed'] font-bold text-[14px] text-[#D22729] mb-1">{evt.time}</p>
                      <p className="font-['Barlow'] font-semibold text-[14px] text-[#231F20] group-hover:text-[#D22729] transition-colors">{evt.title}</p>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}