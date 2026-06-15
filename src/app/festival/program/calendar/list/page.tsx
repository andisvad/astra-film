/**
 * Calendar List view — Server Component
 * Figma: 157229:40670
 */

import CalendarClientPage from "../CalendarClientPage";
import { getCalendarPageData } from "@/app/festival/program/data";

export const revalidate = 120;

export default async function CalendarListPage() {
  const { events, festivalDays, venueNames } = await getCalendarPageData();

  return (
    <CalendarClientPage
      initialView="list"
      events={events}
      festivalDays={festivalDays}
      venueNames={venueNames}
    />
  );
}
