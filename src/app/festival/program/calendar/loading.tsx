/**
 * Loading skeleton for calendar routes (/calendar and /calendar/list).
 * Shown while getCalendarPageData() is fetching from Eventival.
 * Holds the layout height so the footer doesn't flash up before content arrives.
 */
export default function CalendarLoading() {
  return (
    <div className="flex-1 min-h-[80vh] bg-white" />
  );
}
