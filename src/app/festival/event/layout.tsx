import { redirect } from "next/navigation";
import { FESTIVAL_PHASE } from "@/lib/constants";
import { ROUTES } from "@/lib/constants";

export default function EventLayout({ children }: { children: React.ReactNode }) {
  if (FESTIVAL_PHASE === "prefestival") {
    redirect(ROUTES.festival.root);
  }

  return <>{children}</>;
}
