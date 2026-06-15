import { redirect } from "next/navigation";

/**
 * /festival/program → redirect to the calendar table view.
 * The calendar view IS the program — ProgramHeader provides day tabs
 * and view-toggle icons to switch between calendar and list views.
 */
export default function ProgramPage() {
  redirect("/festival/program/calendar");
}
