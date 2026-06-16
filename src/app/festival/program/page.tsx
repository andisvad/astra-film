import { redirect } from "next/navigation";

/**
 * /festival/program → redirect to the list view by default.
 * ProgramHeader provides day tabs and view-toggle icons to switch views.
 */
export default function ProgramPage() {
  redirect("/festival/program/calendar/list");
}
