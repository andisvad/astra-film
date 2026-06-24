import { Link } from "react-router-dom";
import { PageLayout } from "../components/PageLayout";
import { Breadcrumb } from "../components/Breadcrumb";

const SCHEDULE = Array.from({ length: 20 }, (_, i) => ({
  id: `event-${i}`, time: `${10 + (i % 8)}:00`,
  title: ["Lectii de zbor", "Colectiv", "Acasa", "Romania neimblanzita", "DocTalk: Viitorul documentarului"][i % 5],
  venue: ["Astra Film Cinema", "Sala Thalia", "Casa de Cultura"][i % 3],
  day: `${20 + Math.floor(i / 5)} OCT`,
}));

export default function CalendarListPage() {
  const grouped = SCHEDULE.reduce<Record<string, typeof SCHEDULE>>((acc, item) => {
    (acc[item.day] ??= []).push(item); return acc;
  }, {});

  return (
    <PageLayout>
      <Breadcrumb items={[{ label: "Acasa", href: "/" }, { label: "Festival", href: "/festival" }, { label: "Program", href: "/festival/program" }, { label: "Calendar", href: "/festival/program/calendar" }, { label: "Lista" }]} />
      <section className="bg-white">
        <div className="max-w-[1312px] mx-auto px-5 md:px-16 pt-5 pb-16">
          <div className="flex items-baseline justify-between mb-8">
            <h1 className="font-['Barlow_Semi_Condensed'] font-bold text-[40px] md:text-[70px] leading-[1.2] text-[#231F20]">Calendar</h1>
            <Link to="/festival/program/calendar" className="font-semibold text-[#231F20] hover:text-[#D22729]">Vezi ca tabel</Link>
          </div>
          <div className="flex flex-col gap-10">
            {Object.entries(grouped).map(([day, events]) => (
              <div key={day}>
                <h2 className="font-['Barlow_Semi_Condensed'] font-bold text-[30px] text-[#231F20] mb-4 pb-2 border-b border-[#231F20]/10">{day}</h2>
                <div className="flex flex-col divide-y divide-[#231F20]/5">
                  {events.map((evt) => (
                    <Link key={evt.id} to={`/festival/film/${evt.title.toLowerCase().replace(/\\s+/g, "-")}`}
                      className="group flex items-center gap-6 py-4 hover:bg-[#F4F2F2]/50 -mx-4 px-4 transition-colors">
                      <span className="font-['Barlow_Semi_Condensed'] font-bold text-[20px] text-[#D22729] w-[60px] shrink-0">{evt.time}</span>
                      <span className="font-['Barlow'] font-semibold text-[#231F20] group-hover:text-[#D22729] flex-1">{evt.title}</span>
                      <span className="font-['Barlow'] font-semibold text-[14px] text-[#231F20]/50 hidden md:block">{evt.venue}</span>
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