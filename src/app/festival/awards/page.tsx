/**
 * Premii AFF 2025 — Premiile ediției
 *
 * Data: Eventival events API.
 * Award events: empty types[], name contains award keywords.
 * Winning films: event.relations.films.
 * Jury: getJuryMembers(), matched to section by subgroup name.
 * Jury statement: event.description_local.
 *
 * Figma desktop: 157229:25024 — Figma mobile: 157229:25503
 *
 * Layout (desktop):
 *   Title card: colored bg, section name (40px) + "Juriu:" + jury cards (horizontal row)
 *   Main prize: label bar (colored, 24px, px-48 py-24) + flex-row gap-60: poster 280×373 + text (48px title, 14px meta, 18px statement)
 *   Secondary pairs: flex-row gap-48, each col same structure
 *
 * Layout (mobile):
 *   Title card: section name (32px) + jury stacked (one per row)
 *   Each prize: label bar (24px, p-24) + flex-col: poster 335×447 + text (36px title, 14px meta, 16px statement)
 *   Secondary prizes: stacked vertically
 */

import Image from "next/image";
import Link from "next/link";
import { PageWrapper } from "@/components/layout";
import { getEvents, getFilmById, getJuryMembers } from "@/lib/eventival";
import type { EvEvent, EvFilm, EvPerson } from "@/lib/eventival";
import { cn } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Premiile ediției 2025 | Astra Film Festival",
};

/* ── Section config ───────────────────────────────────────── */

const SECTIONS = [
  { match: ["românia", "romania"],               label: "Competiția România",                 color: "#D22729", jurySubgroup: "Competiția România" },
  { match: ["voci emergente", "new voices"],     label: "Voci Emergente ale Documentarului", color: "#FF9819", jurySubgroup: "Competiția Voci emergente" },
  { match: ["europa de est", "eastern europe"],  label: "Europa de Est",                     color: "#1E90FF", jurySubgroup: "Competiția central și est-europeană" },
  { match: ["docschool"],                        label: "DocSchool",                         color: "#A31A1C", jurySubgroup: "Competiția studențească" },
  { match: ["docshort"],                         label: "DocShorts",                         color: "#565252", jurySubgroup: "Docshort competition" },
] as const;

/* ── Award detection ──────────────────────────────────────── */

const AWARD_KW = [
  "cel mai bun", "cea mai bun", "câștigătoare", "castigatoare",
  "premiu", "mențiune", "mention", "best documentary", "best film", "best director",
];

function isAwardEvent(ev: EvEvent): boolean {
  const n = (ev.name_local || ev.name || "").toLowerCase();
  return AWARD_KW.some(kw => n.includes(kw));
}

function isMainPrize(ev: EvEvent): boolean {
  const n = (ev.name_local || ev.name || "").toLowerCase();
  return (
    n.includes("cel mai bun documentar") ||
    n.includes("câștigătoare doc") ||
    n.includes("best documentary") ||
    n.includes("cel mai bun film")
  );
}

function sectionFor(ev: EvEvent): typeof SECTIONS[number] | null {
  const n = (ev.name_local || ev.name || "").toLowerCase();
  return SECTIONS.find(s => s.match.some(m => n.includes(m))) ?? null;
}

/* ── Jury matching ────────────────────────────────────────── */

function juryFor(allJury: EvPerson[], jurySubgroup: string): EvPerson[] {
  return allJury.filter(p =>
    p.groups?.some(g =>
      g.group?.name === "Jury" &&
      g.subgroup?.name?.toLowerCase() === jurySubgroup.toLowerCase()
    )
  );
}

/* ── Film helpers ─────────────────────────────────────────── */

const FALLBACKS = [
  "https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80",
  "https://images.unsplash.com/photo-1688678004647-945d5aaf91c1?w=400&q=80",
  "https://images.unsplash.com/photo-1604975701397-6365ccbd028a?w=400&q=80",
  "https://images.unsplash.com/photo-1635400138431-0bbde4d01484?w=400&q=80",
];

function filmPoster(film: EvFilm): string {
  if (film.poster?.normal) return film.poster.normal;
  return film.materials_files?.find(f => f.type === "Poster")?.file ?? FALLBACKS[film.id % 4];
}

function filmTitle(film: EvFilm): string {
  return film.title_local || film.title_english || film.title_original;
}

function filmMeta(film: EvFilm): string {
  const director = film.relations?.directors
    ?.map(d => [d.name, d.surname].filter(Boolean).join(" "))
    .join(", ");
  const country = film.countries?.map(c => c.name).join(", ");
  const year = film.completion_year;
  const runtime = film.runtime_seconds ? `${Math.round(film.runtime_seconds / 60)} min` : null;
  return [director, country, year, runtime].filter(Boolean).join("  /  ");
}

function filmSlug(film: EvFilm): string {
  return `${filmTitle(film).toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${film.id}`;
}

/* ── Types ────────────────────────────────────────────────── */

interface AwardEntry {
  event: EvEvent;
  films: EvFilm[];
  isMain: boolean;
}

interface SectionGroup {
  label: string;
  color: string;
  jury: EvPerson[];
  awards: AwardEntry[];
}

/* ── Jury card ────────────────────────────────────────────── */

function JuryCard({ person }: { person: EvPerson }) {
  const name = [person.first_name, person.last_name].filter(Boolean).join(" ");
  const role = person.professions_object?.[0]?.name ?? person.nationality?.name ?? "";

  return (
    <div className="flex items-start gap-8">
      {person.profile_photo ? (
        <Image
          src={person.profile_photo}
          alt={name}
          width={50}
          height={50}
          className="rounded-full object-cover shrink-0 size-[50px]"
        />
      ) : (
        <div className="size-[50px] rounded-full bg-white/20 shrink-0" />
      )}
      <div className="flex flex-col gap-0.5">
        <span className="font-body font-bold text-[20px] leading-[1.5] text-white">{name}</span>
        {role && (
          <span className="font-body text-[14px] leading-[1.5] text-white/70">{role}</span>
        )}
      </div>
    </div>
  );
}

/* ── Film display ─────────────────────────────────────────── */

function FilmRow({
  film,
  statement,
  main,
}: {
  film: EvFilm;
  statement?: string | null;
  main?: boolean;
}) {
  const t = filmTitle(film);
  const s = filmSlug(film);
  const meta = filmMeta(film);
  const src = filmPoster(film);
  const synopsis = (film.publication?.synopsis_short || film.synopsis_short || "")
    .replace(/<[^>]+>/g, "")
    .trim();

  return (
    /* Mobile: col (poster full-width → text). Desktop: row (poster 280 → text). */
    <div className={cn(
      "flex flex-col lg:flex-row items-start",
      main ? "gap-6 lg:gap-[60px]" : "gap-5 lg:gap-[60px]"
    )}>
      {/* Poster */}
      <Link href={`/festival/film/${s}`} className="shrink-0 hover:opacity-90 transition-opacity">
        <Image
          src={src}
          alt={t}
          width={335}
          height={447}
          className={cn(
            "object-cover",
            main
              ? "w-full lg:w-[280px] lg:h-[373px]"   // mobile: full width; desktop: 280×373
              : "w-full lg:w-[200px] lg:h-[267px]"
          )}
        />
      </Link>

      {/* Text */}
      <div className={cn(
        "flex-1 min-w-0 flex flex-col",
        main ? "gap-6 lg:gap-12" : "gap-4 lg:gap-10"
      )}>
        {/* Title + meta */}
        <div className="flex flex-col gap-0.5">
          <Link href={`/festival/film/${s}`} className="hover:opacity-70 transition-opacity">
            <h4 className={cn(
              "font-heading font-bold leading-[1.2] text-af-dark",
              main ? "text-[30px] lg:text-[48px]" : "text-[24px] lg:text-[36px]"
            )}>
              {t}
            </h4>
          </Link>
          {meta && (
            <p className="font-body text-[14px] leading-[1.5] text-af-dark/60 whitespace-pre-wrap">
              {meta}
            </p>
          )}
        </div>

        {/* Short synopsis */}
        {synopsis && (
          <p className={cn(
            "font-body leading-[1.5] text-af-dark/80",
            main ? "text-[15px] lg:text-[16px]" : "text-[13px] lg:text-[14px]"
          )}>
            {synopsis}
          </p>
        )}

        {/* Jury statement */}
        {statement && (
          <p className={cn(
            "font-body leading-[1.5] text-af-dark",
            main ? "text-[16px] lg:text-[18px]" : "text-[14px] lg:text-[16px]"
          )}>
            {statement}
          </p>
        )}
      </div>
    </div>
  );
}

/* ── Award block: label bar + film or pending ─────────────── */

function AwardBlock({
  entry,
  color,
  main,
}: {
  entry: AwardEntry;
  color: string;
  main?: boolean;
}) {
  const name = entry.event.name_local || entry.event.name;
  const statement = entry.event.description_local || entry.event.description || null;

  return (
    <div className={cn(
      "flex flex-col",
      main ? "gap-6 lg:gap-12" : "gap-5 lg:gap-10"
    )}>
      {/* Category label bar */}
      <div
        className={cn(
          main ? "px-6 lg:px-12 py-5 lg:py-6" : "px-5 lg:px-12 py-4 lg:py-5"
        )}
        style={{ backgroundColor: color }}
      >
        <h3 className="font-heading font-bold text-[20px] lg:text-[24px] leading-[1.2] text-white">
          {name}
        </h3>
      </div>

      {/* Film(s) or pending */}
      <div className={cn(main ? "px-0" : "px-0")}>
        {entry.films.length === 0 ? (
          <p className="font-heading font-bold text-[18px] lg:text-[24px] leading-[1.2] text-af-dark/30 px-6 lg:px-12">
            Câștigătorul va fi anunțat în curând
          </p>
        ) : (
          <div className="flex flex-col gap-8 lg:gap-12">
            {entry.films.map(film => (
              <FilmRow
                key={film.id}
                film={film}
                statement={statement}
                main={main}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Competition section ──────────────────────────────────── */

function CompetitionSection({ group }: { group: SectionGroup }) {
  return (
    <div className="flex flex-col gap-8 lg:gap-12">

      {/* ── Title card ── */}
      <div
        className="px-6 lg:px-12 py-8 lg:py-12 flex flex-col gap-6 lg:gap-8"
        style={{ backgroundColor: group.color }}
      >
        <h2 className="font-heading font-bold text-[32px] lg:text-[40px] leading-[1.2] text-white">
          {group.label}
        </h2>

        {group.jury.length > 0 && (
          <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-5">
            <span className="font-body font-bold text-[20px] lg:text-[24px] leading-[1.5] text-white shrink-0">
              Juriu:
            </span>
            <div className="flex flex-col lg:flex-row lg:flex-1 gap-5 lg:gap-8">
              {group.jury.map(p => (
                <div key={p.id} className="lg:flex-1 lg:min-w-0">
                  <JuryCard person={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── All prizes — two columns on desktop ── */}
      <div className="flex flex-col gap-8 lg:gap-12">
        {chunk(group.awards, 2).map((pair, i) => (
          <div key={i} className={cn(
            "flex gap-8 lg:gap-12",
            pair.length > 1 ? "flex-col lg:flex-row" : "flex-col"
          )}>
            {pair.map(entry => (
              <div key={entry.event.id} className="flex-1 min-w-0">
                <AwardBlock entry={entry} color={group.color} />
              </div>
            ))}
          </div>
        ))}
      </div>

    </div>
  );
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

/* ── Page ─────────────────────────────────────────────────── */

export default async function AwardsPage() {
  const [allEvents, allJury] = await Promise.all([
    getEvents({ maxResult: 200 }).catch(() => [] as EvEvent[]),
    getJuryMembers().catch(() => [] as EvPerson[]),
  ]);
  const awardEvents = allEvents.filter(isAwardEvent);

  // Batch-fetch winning films (only IDs that appear in relations)
  const filmIds = [...new Set(
    awardEvents.flatMap(ev => ev.relations?.films?.map(f => f.id) ?? [])
  )];
  const filmMap = new Map<number, EvFilm>();
  if (filmIds.length > 0) {
    const films = await Promise.all(filmIds.map(id => getFilmById(id)));
    films.forEach(f => { if (f) filmMap.set(f.id, f); });
  }

  // Build section groups
  const sectionMap = new Map<string, SectionGroup>();
  for (const ev of awardEvents) {
    const sec = sectionFor(ev);
    const label = sec?.label ?? "Premii Speciale";
    const color = sec?.color ?? "#A31A1C";

    if (!sectionMap.has(label)) {
      sectionMap.set(label, {
        label,
        color,
        jury: sec?.jurySubgroup ? juryFor(allJury, sec.jurySubgroup) : [],
        awards: [],
      });
    }

    const linkedFilms = (ev.relations?.films ?? [])
      .map(f => filmMap.get(f.id))
      .filter((f): f is EvFilm => !!f);

    sectionMap.get(label)!.awards.push({
      event: ev,
      films: linkedFilms,
      isMain: isMainPrize(ev),
    });
  }

  // Order by SECTIONS config; main prize first within each group
  const groups: SectionGroup[] = [
    ...SECTIONS.map(s => sectionMap.get(s.label)).filter((g): g is SectionGroup => !!g),
    ...[...sectionMap.values()].filter(g => !SECTIONS.some(s => s.label === g.label)),
  ];
  groups.forEach(g => {
    g.awards.sort((a, b) => (b.isMain ? 1 : 0) - (a.isMain ? 1 : 0));
  });

  const hasAwards = groups.length > 0;

  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        {/* Breadcrumb */}
        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px] max-w-[1440px] mx-auto">
          <nav className="font-body text-[12px] text-af-dark flex flex-wrap gap-1">
            <Link href="/" className="hover:underline">AFF</Link>
            <span className="mx-1">{">"}</span>
            <span>Premii</span>
          </nav>
        </div>

        <section className="px-5 lg:px-16 pt-8 lg:pt-[20px] pb-16 lg:pb-24 max-w-[1440px] mx-auto flex flex-col gap-16 lg:gap-24">

          <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark">
            Premiile ediției 2025
          </h1>

          {!hasAwards ? (
            <div className="flex flex-col gap-6 py-8 lg:py-16 max-w-[640px]">
              <p className="font-heading font-bold text-[28px] lg:text-[36px] leading-[1.2] text-af-dark/50">
                Premiile vor fi anunțate în curând.
              </p>
              <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                Câștigătorii ediției 2025 vor fi anunțați în ultima zi a festivalului,
                pe 26 octombrie 2025. Revino pe această pagină pentru rezultatele oficiale.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-16 lg:gap-24">
              {groups.map(group => (
                <CompetitionSection key={group.label} group={group} />
              ))}
            </div>
          )}

        </section>
      </main>
    </PageWrapper>
  );
}
