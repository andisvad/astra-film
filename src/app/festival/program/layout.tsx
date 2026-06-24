import { FESTIVAL_PHASE } from "@/lib/constants";
import Link from "next/link";
import { ROUTES } from "@/lib/constants";

export default function ProgramLayout({ children }: { children: React.ReactNode }) {
  if (FESTIVAL_PHASE === "prefestival") {
    return (
      <main className="flex-1 flex flex-col items-center justify-center min-h-[60vh] px-5 py-24 text-center">
        <p className="font-heading font-bold text-[13px] tracking-[0.15em] text-aff-red uppercase mb-4">
          În curând
        </p>
        <h1 className="font-heading font-bold text-[36px] md:text-[52px] leading-[1.15] text-af-dark mb-6 max-w-[640px]">
          Programul ediției 32 va fi anunțat în curând
        </h1>
        <p className="font-body text-[16px] md:text-[18px] text-af-dark/70 mb-10 max-w-[480px]">
          Înscrie-te la newsletter pentru a fi primul care află detaliile programului, proiecțiile și evenimentele speciale.
        </p>
        <Link
          href={ROUTES.festival.root}
          className="inline-flex items-center gap-3 bg-aff-red text-white font-heading font-bold text-[16px] px-8 py-4 hover:opacity-90 transition-opacity"
        >
          Înapoi la festival
        </Link>
      </main>
    );
  }

  return <>{children}</>;
}
