import { redirect } from "next/navigation";
import { FESTIVAL_PHASE } from "@/lib/constants";
import { ROUTES } from "@/lib/constants";

export default function TicketsLayout({ children }: { children: React.ReactNode }) {
  if (FESTIVAL_PHASE !== "live") {
    redirect(ROUTES.festival.root);
  }
  return <>{children}</>;
}
