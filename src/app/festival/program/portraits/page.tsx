/**
 * Portret de autor — redirect
 * Secțiunea "Portret de autor" nu există în ediția AFF 2025.
 * Redirectăm spre programul general până la confirmare.
 */

import { redirect } from "next/navigation";

export default function PortraitsPage() {
  redirect("/festival/program");
}
