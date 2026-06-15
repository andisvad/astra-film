/**
 * Calendar Table view — Server Component
 * Fetch date reale din Eventival (filme + proiecții + venues).
 * Figma: 157229:39428
 */

import CalendarClientPage from "./CalendarClientPage";
import { getCalendarPageData } from "@/app/festival/program/data";

export const revalidate = 120; // 2 min — proiecțiile se pot schimba rapid

export default async function CalendarTablePage() {
  const { events, festivalDays, venueNames } = await getCalendarPageData();

  return (
    <CalendarClientPage
      initialView="calendar"
      events={events}
      festivalDays={festivalDays}
      venueNames={venueNames}
    />
  );
}
