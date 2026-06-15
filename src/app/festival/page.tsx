/**
 * Festival page — Server Component
 * Fetch date din Eventival cu ISR (revalidate 5 min)
 * și le pasează clientului FestivalClientPage.
 */

import { getFestivalPageData } from "./data";
import FestivalClientPage from "./FestivalClientPage";

export const revalidate = 300; // ISR: revalidate la fiecare 5 minute

export default async function FestivalPage() {
  const data = await getFestivalPageData();
  return <FestivalClientPage data={data} />;
}
