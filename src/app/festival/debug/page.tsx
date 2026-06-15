/**
 * /festival/debug — Pagină de explorare date Eventival
 * Arată toate câmpurile brute ale filmelor: secțiuni, categorii, tags,
 * tipuri, proiecții, venues, relații — totul umanizat.
 *
 * ⚠️ Doar pentru development / review intern — șterge sau protejează înainte de producție.
 */

import { getFilms, getFilmCategorization, getVenues, getFilmPackages, getEvents, getEventById, getFilmById } from "@/lib/eventival";
import type { EvFilm, EvFilmPackage } from "@/lib/eventival/types";
import { hasSibiuScreening, isSibiuScreening, isPublicFilm, VENUE_MAP, FESTIVAL_START, FESTIVAL_END } from "@/app/festival/data";

export const dynamic = "force-dynamic"; // Mereu date fresh în debug

/* ── Helpers de afișare ─────────────────────────────────── */

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  if (value === null || value === undefined || value === "" || value === 0) return null;
  return (
    <tr className="border-b border-gray-100">
      <td className="py-1 pr-4 text-xs font-mono text-gray-400 whitespace-nowrap align-top w-48">{label}</td>
      <td className="py-1 text-sm text-gray-800">{value}</td>
    </tr>
  );
}

function Pill({ text, color }: { text: string; color?: string }) {
  return (
    <span
      className="inline-block px-2 py-0.5 rounded text-xs font-medium mr-1 mb-1"
      style={{ backgroundColor: color ?? "#e5e7eb", color: color ? "#fff" : "#374151" }}
    >
      {text}
    </span>
  );
}

function SectionBadge({ name, id, color }: { name: string; id: number; color?: string }) {
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium mr-1 mb-1"
      style={{ backgroundColor: color ?? "#e5e7eb", color: color ? "#fff" : "#374151" }}
    >
      {name}
      <span className="opacity-60 font-mono text-[10px]">#{id}</span>
    </span>
  );
}

/* ── Film card ──────────────────────────────────────────── */

function FilmCard({ film, sectionColors }: {
  film: EvFilm;
  sectionColors: Record<number, string>;
}) {
  const title = film.title_local || film.title_english || film.title_original;
  const sibiu = hasSibiuScreening(film);
  const allScreenings = film.prints?.flatMap(p => p.screenings ?? []) ?? [];
  const sibiuScreenings = allScreenings.filter(isSibiuScreening);

  return (
    <div className={`mb-6 rounded-lg border-2 p-4 ${sibiu ? "border-green-300 bg-green-50" : "border-red-200 bg-red-50"}`}>
      {/* Header */}
      <div className="flex items-start gap-4 mb-3">
        {film.poster?.normal && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={film.poster.normal} alt={title} className="w-16 h-24 object-cover rounded flex-shrink-0" />
        )}
        <div>
          <h3 className="font-bold text-lg leading-tight">{title}</h3>
          {film.title_english && film.title_english !== title && (
            <p className="text-sm text-gray-500 italic">{film.title_english}</p>
          )}
          {film.title_original && film.title_original !== title && (
            <p className="text-sm text-gray-400 italic">{film.title_original}</p>
          )}
          <div className="flex gap-2 mt-1 flex-wrap">
            <span className={`text-xs px-2 py-0.5 rounded font-bold ${sibiu ? "bg-green-600 text-white" : "bg-red-500 text-white"}`}>
              {sibiu ? "✓ AFF SIBIU" : "✗ NU la Sibiu"}
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-gray-200 text-gray-600 font-mono">
              id:{film.id} / edition_id:{film.edition_specific_id}
            </span>
          </div>
        </div>
      </div>

      <table className="w-full">
        <tbody>
          {/* ── Date de bază ── */}
          <Row label="Regizor(i)" value={
            film.relations?.directors?.map(d =>
              `${d.name} ${d.surname}`.trim()
            ).join(", ")
          } />
          <Row label="Țări" value={film.countries?.map(c => c.name).join(", ")} />
          <Row label="An finalizare" value={film.completion_year} />
          <Row label="Durată" value={film.runtime_seconds ? `${Math.round(film.runtime_seconds / 60)} min` : null} />
          <Row label="Tip lungime" value={film.length_type} />
          <Row label="Tip film" value={film.types} />
          <Row label="Tip premiere" value={film.premiere_type} />

          {/* ── Secțiuni Eventival ── */}
          <Row label="Secțiuni" value={
            film.sections?.length ? (
              <div>
                {film.sections.map(s => (
                  <SectionBadge key={s.id} name={s.name} id={s.id} color={sectionColors[s.id]} />
                ))}
              </div>
            ) : null
          } />

          {/* ── Categorii ── */}
          <Row label="Categorii" value={
            film.categories?.length ? (
              <div>
                {film.categories.map(c => (
                  <Pill key={c.id} text={`${c.name} #${c.id}`} />
                ))}
              </div>
            ) : null
          } />

          {/* ── Tags ── */}
          <Row label="Tags (Eventival)" value={
            film.tags?.length ? (
              <div>{film.tags.map(t => (
                <Pill key={t} text={t} color={t === "Print Traffic Completed" ? "#16a34a" : undefined} />
              ))}</div>
            ) : null
          } />

          {/* ── Prints raw fields ── */}
          <Row label="Prints (raw)" value={
            film.prints?.length ? (
              <div className="space-y-1">
                {film.prints.map((p, i) => {
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  const raw = p as any;
                  // Câmpuri non-standard (ne-mapate în EvPrint)
                  const extra: Record<string, unknown> = {};
                  const known = new Set(["id","name","runtime","format","sound","ratio","color","languages","subtitles","screenings"]);
                  for (const k of Object.keys(raw)) {
                    if (!known.has(k)) extra[k] = raw[k];
                  }
                  return (
                    <div key={p.id} className="text-xs font-mono bg-gray-100 rounded px-2 py-1">
                      <span className="font-bold">Print #{i+1}</span> id:{p.id} name:{p.name || "—"}
                      {Object.keys(extra).length > 0 && (
                        <span className="ml-2 text-orange-700">
                          {Object.entries(extra).map(([k,v]) =>
                            `${k}:${JSON.stringify(v)}`
                          ).join(" | ")}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : null
          } />

          {/* ── Limbi ── */}
          <Row label="Limbă film" value={film.languages?.map(l => l.name).join(", ")} />
          <Row label="Subtitrări" value={film.subtitle_languages?.map(l => l.name).join(", ")} />

          {/* ── Status publicare ── */}
          <Row label="Publicat pe site" value={film.publication?.locked ? "✓ Da" : "✗ Nu (draft)"} />
          <Row label="Status selecție" value={film.selection_status?.name} />
          <Row label="custom_id" value={film.custom_id} />

          {/* ── Sinopsis ── */}
          <Row label="Synopsis scurt (RO)" value={
            (film.publication?.synopsis_short || film.synopsis_short)
              ? <span className="text-xs leading-relaxed">{film.publication?.synopsis_short || film.synopsis_short}</span>
              : null
          } />

          {/* ── Trailer / web ── */}
          <Row label="Trailer URL" value={
            (film.publication?.online_trailer_url || film.youtube_url || film.online_trailer_url)
              ? <a href={film.publication?.online_trailer_url || film.youtube_url || film.online_trailer_url}
                   className="text-blue-600 underline text-xs break-all" target="_blank" rel="noopener noreferrer">
                  {film.publication?.online_trailer_url || film.youtube_url || film.online_trailer_url}
                </a>
              : null
          } />
          <Row label="Website oficial" value={
            film.website_official_url
              ? <a href={film.website_official_url} className="text-blue-600 underline text-xs" target="_blank" rel="noopener noreferrer">{film.website_official_url}</a>
              : null
          } />

          {/* ── Proiecții TOATE ── */}
          <Row label={`Proiecții TOTAL (${allScreenings.length})`} value={
            allScreenings.length ? (
              <div className="space-y-0.5">
                {allScreenings.map(s => {
                  const isSibiu = isSibiuScreening(s);
                  const venueName = VENUE_MAP[s.venue_id] ?? `venue#${s.venue_id}`;
                  const date = s.time_start.slice(0, 10);
                  const time = new Date(s.time_start).toLocaleTimeString("ro-RO", {
                    hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest",
                  });
                  return (
                    <div key={s.id} className={`text-xs px-2 py-0.5 rounded flex gap-2 ${isSibiu ? "bg-green-100" : "bg-red-100"}`}>
                      <span className={isSibiu ? "text-green-700" : "text-red-500"}>{isSibiu ? "✓" : "✗"}</span>
                      <span className="font-mono">{date}</span>
                      <span className="font-bold">{time}</span>
                      <span>{venueName}</span>
                      <span className="text-gray-400 font-mono">venue_id:{s.venue_id}</span>
                      {s.ticketing_url && <span className="text-blue-600">🎟</span>}
                    </div>
                  );
                })}
              </div>
            ) : null
          } />

          {/* ── Materials ── */}
          <Row label="Materiale fișiere" value={
            film.materials_files?.length ? (
              <div>
                {film.materials_files.map((m, i) => (
                  <div key={i} className="text-xs text-gray-600">
                    <span className="font-medium mr-1">[{m.type}]</span>
                    <a href={m.file} className="text-blue-600 underline break-all" target="_blank" rel="noopener noreferrer">
                      {m.file.split("/").pop()}
                    </a>
                    {m.description && <span className="text-gray-400 ml-1">— {m.description}</span>}
                  </div>
                ))}
              </div>
            ) : null
          } />

          {/* ── Crew ── */}
          <Row label="Producători" value={
            film.relations?.producers?.map(p => `${p.name} ${p.surname}`.trim()).join(", ")
          } />
          <Row label="Crew" value={
            film.relations?.crew?.slice(0, 5).map(c =>
              `${c.name} ${c.surname} (${c.activity ?? "?"})`.trim()
            ).join(", ")
          } />
        </tbody>
      </table>
    </div>
  );
}

/* ── Page ───────────────────────────────────────────────── */

export default async function DebugPage({
  searchParams,
}: {
  searchParams: Promise<{ section?: string; all?: string; n?: string; event_ids?: string }>;
}) {
  const sp = await searchParams;

  /* ── Targeted event probe mode: ?event_ids=50256,50291 ── */
  if (sp.event_ids) {
    const ids = sp.event_ids.split(",").map(s => parseInt(s.trim())).filter(Boolean);
    const probeEvents = await Promise.all(ids.map(id => getEventById(id)));

    // For each event, also fetch any linked films
    const linkedFilmIds = new Set<number>();
    for (const ev of probeEvents) {
      if (!ev) continue;
      for (const rel of ev.relations?.films ?? []) linkedFilmIds.add(rel.id);
    }
    const linkedFilms = await Promise.all([...linkedFilmIds].map(id => getFilmById(id)));

    return (
      <div className="min-h-screen bg-white p-6 max-w-5xl mx-auto font-mono text-sm">
        <h1 className="text-2xl font-bold mb-2">🔍 Event Probe</h1>
        <p className="text-xs text-gray-500 mb-6">
          IDs: {ids.join(", ")} · <a href="/festival/debug" className="text-blue-600 underline">← back</a>
        </p>

        {probeEvents.map((ev, i) => ev ? (
          <div key={ev.id} className="mb-10 p-4 border-2 border-blue-300 rounded-lg bg-blue-50">
            <div className="flex items-center gap-3 mb-3 flex-wrap">
              <span className="text-lg font-bold">{ev.name_local || ev.name}</span>
              <span className="text-xs bg-blue-200 px-2 py-0.5 rounded">id:{ev.id}</span>
              <span className="text-xs">{ev.start?.slice(0,10)} {new Date(ev.start).toLocaleTimeString("ro-RO",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Bucharest"})} → {new Date(ev.end).toLocaleTimeString("ro-RO",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Bucharest"})}</span>
              <span className="text-xs text-gray-500">{ev.venue?.name} (venue_id:{ev.venue?.id})</span>
            </div>
            <div className="flex gap-2 mb-3 flex-wrap">
              {ev.types?.map((t: any) => (
                <span key={t.id} className="bg-orange-200 text-orange-900 px-2 py-0.5 rounded text-xs font-bold">{t.name} #{t.id}</span>
              ))}
            </div>

            {/* relations.events */}
            <div className="mb-3">
              <p className="font-bold mb-1">relations.events ({ev.relations?.events?.length ?? 0}):</p>
              {ev.relations?.events?.length ? (
                <div className="space-y-1">
                  {(ev.relations.events as any[]).map((r: any, j: number) => (
                    <div key={j} className="bg-white px-3 py-1 rounded border text-xs">
                      <span className={`font-bold mr-2 ${r.direction === "from" ? "text-green-700" : "text-orange-700"}`}>
                        direction:{r.direction}
                      </span>
                      <span className="mr-2">relationship:{r.relationship}</span>
                      <span className="text-gray-500">id:{r.id} name:{r.name_local || r.name}</span>
                    </div>
                  ))}
                </div>
              ) : <p className="text-gray-400 text-xs">empty</p>}
            </div>

            {/* relations.films */}
            <div className="mb-3">
              <p className="font-bold mb-1">relations.films ({ev.relations?.films?.length ?? 0}):</p>
              {ev.relations?.films?.length ? (
                <div className="space-y-1">
                  {ev.relations.films.map((f: any, j: number) => (
                    <div key={j} className="bg-white px-3 py-1 rounded border text-xs">
                      <span className="font-bold text-blue-700 mr-2">relationship:{f.relationship}</span>
                      <span>id:{f.id} title:{f.title}</span>
                    </div>
                  ))}
                </div>
              ) : <p className="text-gray-400 text-xs">empty</p>}
            </div>

            {/* relations.screenings */}
            <div className="mb-3">
              <p className="font-bold mb-1">relations.screenings ({ev.relations?.screenings?.length ?? 0}):</p>
              {(ev.relations?.screenings as any[])?.length ? (
                <pre className="bg-white p-2 rounded border text-xs overflow-auto max-h-40">
                  {JSON.stringify(ev.relations.screenings, null, 2)}
                </pre>
              ) : <p className="text-gray-400 text-xs">empty</p>}
            </div>

            {/* relations.people */}
            <div className="mb-3">
              <p className="font-bold mb-1">relations.people ({ev.relations?.people?.length ?? 0}):</p>
              {ev.relations?.people?.length ? (
                <div className="space-y-1">
                  {ev.relations.people.map((p: any, j: number) => (
                    <div key={j} className="bg-white px-3 py-1 rounded border text-xs">
                      <span className="font-bold mr-2">{p.name} {p.surname}</span>
                      <span className="text-gray-500">relationship:{p.relationship}</span>
                    </div>
                  ))}
                </div>
              ) : <p className="text-gray-400 text-xs">empty</p>}
            </div>

            {/* ticketing_url */}
            {ev.ticketing_url && (
              <div className="mb-3">
                <p className="font-bold mb-1">ticketing_url:</p>
                <a href={ev.ticketing_url} className="text-blue-600 underline text-xs break-all" target="_blank">{ev.ticketing_url}</a>
              </div>
            )}

            {/* All unknown top-level fields */}
            <details className="mb-3">
              <summary className="cursor-pointer text-xs text-gray-500 font-bold">▸ Full raw JSON</summary>
              <pre className="text-xs mt-1 bg-white rounded p-2 overflow-auto max-h-96 border">
                {JSON.stringify(ev, null, 2)}
              </pre>
            </details>
          </div>
        ) : (
          <div key={i} className="mb-4 p-4 border border-red-300 bg-red-50 rounded text-sm text-red-700">
            Event id:{ids[i]} not found or API error
          </div>
        ))}

        {/* Linked films */}
        {linkedFilms.length > 0 && (
          <div className="mt-6">
            <h2 className="text-xl font-bold mb-4">🎬 Linked films ({linkedFilms.length})</h2>
            {linkedFilms.map(film => film && (
              <div key={film.id} className="mb-6 p-4 border-2 border-green-300 bg-green-50 rounded">
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <span className="font-bold">{film.title_local || film.title_english}</span>
                  <span className="text-xs bg-green-200 px-2 py-0.5 rounded">id:{film.id}</span>
                  <span className="text-xs">{film.runtime_seconds ? `${Math.round(film.runtime_seconds/60)} min` : "runtime?"}</span>
                </div>

                {/* All screenings */}
                <p className="font-bold text-xs mb-1">Screenings ({film.prints?.flatMap(p => p.screenings ?? []).length ?? 0}):</p>
                {film.prints?.flatMap(p => p.screenings ?? []).map(s => {
                  const dt = new Date(s.time_start);
                  const time = dt.toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest" });
                  const endDt = new Date(dt.getTime() + s.total_duration_minutes * 60_000);
                  const endTime = endDt.toLocaleTimeString("ro-RO", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Bucharest" });
                  const isSibiu = [23974,23975,23978,23979,24460,24829].includes(s.venue_id);
                  return (
                    <div key={s.id} className={`text-xs px-2 py-0.5 rounded flex gap-3 mb-0.5 ${isSibiu ? "bg-green-100" : "bg-red-100"}`}>
                      <span className="font-bold">#{s.id}</span>
                      <span>{s.time_start.slice(0,10)}</span>
                      <span className="font-bold">{time}→{endTime}</span>
                      <span>venue_id:{s.venue_id}</span>
                      <span>{s.total_duration_minutes}min</span>
                      {s.ticketing_url && <span className="text-blue-600">🎟 {s.ticketing_url.slice(0,40)}...</span>}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
  const sectionId = sp.section ? parseInt(sp.section) : undefined;
  const showAll = sp.all === "1";
  const maxN = sp.n ? parseInt(sp.n) : 10;

  const [films, categorization, venues, packages, events] = await Promise.all([
    getFilms({
      sectionIds:      sectionId ? [sectionId] : undefined,
      hasScreening:    true,
      skipCustomForms: false, // vrem TOT în debug
      maxResult:       showAll ? 200 : maxN,
    }),
    getFilmCategorization(),
    getVenues(),
    getFilmPackages({
      sectionIds:   sectionId ? [sectionId] : undefined,
      hasScreening: true,
    }).catch(() => [] as EvFilmPackage[]),
    // Fetch all events (no section filter when probing relations so we see the full picture)
    getEvents({ maxResult: showAll ? 500 : 100 }).catch(() => []),
  ]);

  // Mapă id secțiune → culoare
  const sectionColors: Record<number, string> = {};
  for (const s of categorization.sections) {
    if (s.color) sectionColors[s.id] = s.color;
  }

  const sibiuFilms = films.filter(hasSibiuScreening);
  const publicFilms = films.filter(isPublicFilm);
  const nonSibiuFilms = films.filter(f => !hasSibiuScreening(f));

  return (
    <div className="min-h-screen bg-white p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">🔍 Debug Eventival Data</h1>
      <p className="text-sm text-gray-500 mb-6">
        Afișând date brute din Eventival API · Festival {FESTIVAL_START} → {FESTIVAL_END}
      </p>

      {/* ── Categorization overview ── */}
      <section className="mb-8 p-4 bg-gray-50 rounded-lg">
        <h2 className="font-bold text-lg mb-3">📂 Secțiuni Eventival ({categorization.sections.length})</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {categorization.sections.map(s => (
            <a key={s.id} href={`?section=${s.id}&n=20`}
               className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs border cursor-pointer hover:shadow"
               style={{ borderColor: s.color ?? "#ccc", backgroundColor: s.color ? s.color + "22" : undefined }}>
              <span className="font-medium">{s.name}</span>
              <span className="font-mono text-gray-400">#{s.id}</span>
              {s.color && <span className="font-mono" style={{ color: s.color }}>{s.color}</span>}
            </a>
          ))}
        </div>

        <h2 className="font-bold text-lg mb-3">🏷 Categorii ({categorization.categories.length})</h2>
        <div className="flex flex-wrap gap-1">
          {categorization.categories.map(c => (
            <span key={c.id} className="inline-block px-2 py-0.5 bg-gray-200 rounded text-xs">
              {c.name} <span className="font-mono text-gray-400">#{c.id}</span>
            </span>
          ))}
        </div>
      </section>

      {/* ── Venues ── */}
      <section className="mb-8 p-4 bg-blue-50 rounded-lg">
        <h2 className="font-bold text-lg mb-3">📍 Venues ({venues.length})</h2>
        <div className="grid grid-cols-1 gap-2">
          {venues.map(v => {
            const inSibiu = [23974,23975,23978,23979,24460,24829].includes(v.id);
            return (
              <div key={v.id} className={`flex gap-3 items-center text-sm px-2 py-1 rounded ${inSibiu ? "bg-green-100" : "bg-red-100"}`}>
                <span className={inSibiu ? "text-green-700" : "text-red-500"}>{inSibiu ? "✓ Sibiu" : "✗ Chișinău"}</span>
                <span className="font-mono text-xs text-gray-400">id:{v.id}</span>
                <span className="font-bold">{v.name}</span>
                {v.abbreviation && <span className="text-gray-500 text-xs">({v.abbreviation})</span>}
                {v.name_full && v.name_full !== v.name && <span className="text-gray-400 text-xs">{v.name_full}</span>}
                <span className="text-gray-400 text-xs">cap:{v.capacity}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="mb-6 p-4 bg-yellow-50 rounded-lg flex gap-6 flex-wrap text-sm">
        <div><span className="font-bold text-2xl text-green-700">{sibiuFilms.length}</span><br/>filme AFF Sibiu</div>
        <div>
          <span className="font-bold text-2xl text-emerald-700">
            {sibiuFilms.filter(f => f.tags?.includes("Print Traffic Completed")).length}
          </span><br/>
          <span>cu Print Traffic ✓</span>
        </div>
        <div>
          <span className="font-bold text-2xl text-orange-500">
            {sibiuFilms.filter(f => !f.tags?.includes("Print Traffic Completed")).length}
          </span><br/>
          <span>fără Print Traffic ⏳</span>
        </div>
        <div>
          <span className="font-bold text-2xl text-blue-600">
            {sibiuFilms.filter(f => f.publication?.locked).length}
          </span><br/>
          <span>publication locked</span>
        </div>
        <div>
          <span className="font-bold text-2xl text-green-900">{publicFilms.length}</span><br/>
          <span className="font-semibold">→ afișate pe site</span>
        </div>
        <div><span className="font-bold text-2xl text-red-500">{nonSibiuFilms.length}</span><br/>excluse (non-Sibiu)</div>
        <div><span className="font-bold text-2xl">{films.length}</span><br/>total în request</div>
        <div className="text-xs text-gray-500 flex items-end">
          {sectionId ? `Secțiune #${sectionId}` : "Toate secțiunile"}
          {!showAll && ` · primele ${maxN}`}
        </div>
      </section>

      {/* ── Nav shortcuts ── */}
      <div className="mb-6 flex gap-2 flex-wrap text-xs">
        <a href="?" className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200">Toate (10)</a>
        <a href="?n=30" className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200">Toate (30)</a>
        <a href="?all=1" className="px-2 py-1 bg-gray-100 rounded hover:bg-gray-200">Toate (max 200) ⚠️</a>
        {categorization.sections.map(s => (
          <a key={s.id} href={`?section=${s.id}&n=20`}
             className="px-2 py-1 rounded hover:opacity-80"
             style={{ backgroundColor: (s.color ?? "#888") + "33", border: `1px solid ${s.color ?? "#888"}` }}>
            {s.name}
          </a>
        ))}
      </div>

      {/* ── Film Packages ── */}
      {packages.length > 0 && (
        <section className="mb-8">
          <h2 className="font-bold text-xl mb-4">📦 Film Packages ({packages.length})</h2>
          {packages.map(pkg => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const raw = pkg as any;
            const extra: Record<string, unknown> = {};
            const known = new Set(["id","title_english","title_original","title_local","runtime","sections","categories","tags","films","prints","poster","publication"]);
            for (const k of Object.keys(raw)) {
              if (!known.has(k)) extra[k] = raw[k];
            }
            const title = pkg.title_local || pkg.title_english || pkg.title_original || `Package #${pkg.id}`;
            return (
              <div key={pkg.id} className="mb-4 rounded-lg border-2 border-purple-300 bg-purple-50 p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-bold text-lg">{title}</span>
                  <span className="font-mono text-xs text-gray-400">id:{pkg.id}</span>
                  {pkg.runtime_seconds && <span className="text-sm text-gray-600">{Math.round(Number(pkg.runtime_seconds)/60)} min</span>}
                </div>
                {/* Secțiuni */}
                <div className="flex gap-1 flex-wrap mb-2">
                  {pkg.sections?.map(s => (
                    <span key={s.id} className="inline-block px-2 py-0.5 rounded text-xs font-medium bg-purple-200 text-purple-900">
                      {s.name} <span className="font-mono opacity-60">#{s.id}</span>
                    </span>
                  ))}
                </div>
                {/* Tags */}
                {pkg.tags?.length ? (
                  <div className="mb-2 text-xs">
                    Tags: {pkg.tags.map((t: string) => (
                      <span key={t} className={`inline-block px-2 py-0.5 rounded mr-1 ${t === "Print Traffic Completed" ? "bg-green-200 text-green-900 font-bold" : "bg-gray-200"}`}>{t}</span>
                    ))}
                  </div>
                ) : null}
                {/* Films in package */}
                <div className="text-sm mb-2">
                  <span className="font-medium">Filme ({pkg.film_package?.films?.length ?? 0}):</span>{" "}
                  {pkg.film_package?.films?.map((f, i) => (
                    <span key={f.id} className="font-mono text-xs text-blue-700">
                      {i > 0 && " · "}film_id:{f.id} print_id:{f.print_id}
                    </span>
                  ))}
                </div>
                {/* Proiecții — direct la nivel top */}
                {pkg.screenings?.map(s => {
                  const date = s.time_start.slice(0, 10);
                  const isSibiu = [23974,23975,23978,23979,24460,24829].includes(s.venue_id) &&
                    date >= FESTIVAL_START && date <= FESTIVAL_END;
                  const venueName = VENUE_MAP[s.venue_id] ?? `venue#${s.venue_id}`;
                  const time = new Date(s.time_start).toLocaleTimeString("ro-RO", { hour:"2-digit", minute:"2-digit", timeZone:"Europe/Bucharest" });
                  return (
                    <div key={s.id} className={`text-xs px-2 py-0.5 rounded flex gap-2 mb-0.5 ${isSibiu ? "bg-green-100" : "bg-red-100"}`}>
                      <span>{isSibiu ? "✓" : "✗"}</span>
                      <span className="font-mono">{date}</span>
                      <span className="font-bold">{time}</span>
                      <span>{venueName}</span>
                      {s.ticketing_url && <span className="text-blue-600">🎟</span>}
                    </div>
                  );
                })}
                {/* Extra fields (ne-mapate) */}
                {Object.keys(extra).length > 0 && (
                  <div className="mt-2 text-xs text-orange-700 font-mono bg-orange-50 rounded p-1">
                    📋 extra fields: {Object.entries(extra).map(([k,v]) => `${k}:${JSON.stringify(v)}`).join(" | ")}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* ══════════════════════════════════════════════════════
          EVENT RELATIONS PROBE
          Shows grouped/combined events (shared ticket) and any
          events that have relations.events populated.
          ══════════════════════════════════════════════════════ */}
      {events.length > 0 && (() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const evAny = events as any[];

        // 1. Group by ticketing_url — events sharing a URL are one "combined ticket"
        const byTicketUrl: Record<string, typeof evAny> = {};
        for (const ev of evAny) {
          if (ev.ticketing_url) {
            byTicketUrl[ev.ticketing_url] ??= [];
            byTicketUrl[ev.ticketing_url].push(ev);
          }
        }
        const combinedGroups = Object.entries(byTicketUrl).filter(([, group]) => group.length > 1);

        // 2. Events with non-empty relations.events
        const withEventRelations = evAny.filter(
          ev => Array.isArray(ev.relations?.events) && ev.relations.events.length > 0
        );

        // 3. Events with non-empty relations.screenings
        const withScreeningRelations = evAny.filter(
          ev => Array.isArray(ev.relations?.screenings) && ev.relations.screenings.length > 0
        );

        // 4. Check for any top-level fields we haven't typed yet
        const allKeys = new Set<string>();
        for (const ev of evAny) Object.keys(ev).forEach(k => allKeys.add(k));
        const knownKeys = new Set(["id","edition_specific_id","start","end","venue","name","name_local",
          "description","description_local","short_description","short_description_local",
          "ticketing_url","send_to_external_ticketing","types","categories","tags",
          "materials_files","materials_links","custom_forms","confirmation_status",
          "invitations","relations"]);
        const unknownKeys = [...allKeys].filter(k => !knownKeys.has(k));

        return (
          <section className="mb-10 p-4 bg-indigo-50 rounded-lg border border-indigo-200">
            <h2 className="font-bold text-xl mb-1 text-indigo-900">🔗 Event Relations Probe ({events.length} events total)</h2>
            <p className="text-xs text-indigo-600 mb-4">
              Answers: are grouped/combined events modelled via ticketing_url sharing, relations.events, or relations.screenings?
            </p>

            {/* Unknown top-level fields */}
            {unknownKeys.length > 0 && (
              <div className="mb-4 p-2 bg-orange-100 rounded text-xs font-mono text-orange-800">
                ⚠️ Unmapped top-level keys found on events: {unknownKeys.join(", ")}
              </div>
            )}

            {/* A) Combined ticket groups (shared ticketing_url) */}
            <div className="mb-6">
              <h3 className="font-bold text-base mb-2 text-indigo-800">
                A) Shared ticketing_url → {combinedGroups.length} groups
                {combinedGroups.length === 0 && <span className="ml-2 text-gray-400 font-normal text-sm">(no events share a ticketing_url)</span>}
              </h3>
              {combinedGroups.map(([url, group]) => (
                <div key={url} className="mb-3 p-3 bg-white rounded border border-indigo-300">
                  <div className="text-xs font-mono text-blue-700 mb-2 break-all">🎟 {url}</div>
                  {group.map((ev: any) => {
                    const t = new Date(ev.start).toLocaleTimeString("ro-RO", { hour:"2-digit", minute:"2-digit", timeZone:"Europe/Bucharest" });
                    const te = new Date(ev.end).toLocaleTimeString("ro-RO", { hour:"2-digit", minute:"2-digit", timeZone:"Europe/Bucharest" });
                    return (
                      <div key={ev.id} className="text-sm py-1 border-t border-gray-100 flex gap-3 items-baseline">
                        <span className="font-mono text-xs text-gray-400 shrink-0">id:{ev.id}</span>
                        <span className="font-medium">{ev.name_local || ev.name}</span>
                        <span className="text-xs text-gray-500 shrink-0">{ev.start?.slice(0,10)} {t}–{te}</span>
                        <span className="text-xs text-gray-400 shrink-0">{ev.venue?.name}</span>
                        {ev.types?.map((ty: any) => (
                          <span key={ty.id} className="text-xs bg-orange-100 text-orange-700 px-1 rounded shrink-0">{ty.name}</span>
                        ))}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* B) relations.events */}
            <div className="mb-6">
              <h3 className="font-bold text-base mb-2 text-indigo-800">
                B) relations.events populated → {withEventRelations.length} events
                {withEventRelations.length === 0 && <span className="ml-2 text-gray-400 font-normal text-sm">(all empty)</span>}
              </h3>
              {withEventRelations.map((ev: any) => (
                <div key={ev.id} className="mb-2 p-3 bg-white rounded border border-purple-300">
                  <div className="font-medium mb-1">{ev.name_local || ev.name} <span className="font-mono text-xs text-gray-400">id:{ev.id}</span></div>
                  <pre className="text-xs bg-purple-50 rounded p-2 overflow-auto max-h-48">
                    {JSON.stringify(ev.relations.events, null, 2)}
                  </pre>
                </div>
              ))}
            </div>

            {/* C) relations.screenings */}
            <div className="mb-4">
              <h3 className="font-bold text-base mb-2 text-indigo-800">
                C) relations.screenings populated → {withScreeningRelations.length} events
                {withScreeningRelations.length === 0 && <span className="ml-2 text-gray-400 font-normal text-sm">(all empty)</span>}
              </h3>
              {withScreeningRelations.map((ev: any) => (
                <div key={ev.id} className="mb-2 p-3 bg-white rounded border border-teal-300">
                  <div className="font-medium mb-1">{ev.name_local || ev.name} <span className="font-mono text-xs text-gray-400">id:{ev.id}</span></div>
                  <pre className="text-xs bg-teal-50 rounded p-2 overflow-auto max-h-48">
                    {JSON.stringify(ev.relations.screenings, null, 2)}
                  </pre>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="mt-4 p-3 bg-indigo-100 rounded text-sm text-indigo-900">
              <strong>Concluzie preliminară:</strong>{" "}
              {combinedGroups.length > 0
                ? `${combinedGroups.length} grupuri de evenimente cu ticketing_url comun. Acestea sunt evenimentele composite (un bilet = mai multe sub-events).`
                : withEventRelations.length > 0
                ? `relations.events are date — evenimentele composite sunt modelate prin relații directe event→event.`
                : withScreeningRelations.length > 0
                ? `relations.screenings are date — evenimentele composite sunt modelate prin relații event→screening.`
                : "Niciun mecanism de grupare detectat în datele curente. Încearcă ?all=1 pentru a vedea mai multe evenimente."
              }
            </div>
          </section>
        );
      })()}

      {/* ── Events (DocTalks, Concerte, etc.) ── */}
      {events.length > 0 && (
        <section className="mb-8">
          <h2 className="font-bold text-xl mb-4">🎙 Evenimente ({events.length})</h2>
          {events.map(ev => {
            const title = ev.name_local || ev.name || `Event #${ev.id}`;
            const date  = ev.start?.slice(0, 10);
            const time  = ev.start ? new Date(ev.start).toLocaleTimeString("ro-RO", { hour:"2-digit", minute:"2-digit", timeZone:"Europe/Bucharest" }) : "?";
            const endT  = ev.end  ? new Date(ev.end ).toLocaleTimeString("ro-RO", { hour:"2-digit", minute:"2-digit", timeZone:"Europe/Bucharest" }) : "?";
            const venueName = VENUE_MAP[ev.venue?.id] ?? ev.venue?.name ?? "—";
            const inSibiu = ev.venue?.id ? [23974,23975,23978,23979,24460,24829].includes(ev.venue.id) : false;
            const relFilms = ev.relations?.films ?? [];
            const speakers = ev.relations?.people?.filter(p => ["Speaker","Host","Moderator"].includes(p.relationship)) ?? [];
            return (
              <div key={ev.id} className={`mb-4 rounded-lg border-2 p-4 ${inSibiu ? "border-orange-300 bg-orange-50" : "border-gray-200 bg-gray-50"}`}>
                <div className="flex items-center gap-3 mb-2 flex-wrap">
                  <span className="font-bold text-lg">{title}</span>
                  <span className="font-mono text-xs text-gray-400">id:{ev.id}</span>
                  <span className="text-sm text-gray-600">{date} {time}–{endT}</span>
                  <span className={`text-sm font-medium ${inSibiu ? "text-orange-800" : "text-gray-500"}`}>{venueName}</span>
                  {!inSibiu && <span className="text-xs bg-red-100 text-red-600 px-1 rounded">✗ non-Sibiu</span>}
                </div>
                {/* Types (DocTalk etc.) */}
                <div className="flex gap-1 flex-wrap mb-2">
                  {ev.types?.map(t => (
                    <span key={t.id} className="inline-block px-2 py-0.5 rounded text-xs font-bold bg-orange-200 text-orange-900">
                      {t.name} <span className="font-mono opacity-60">#{t.id}</span>
                    </span>
                  ))}
                  {ev.categories?.map(c => (
                    <span key={c.id} className="inline-block px-2 py-0.5 rounded text-xs bg-yellow-100 text-yellow-800">
                      {c.name} #{c.id}
                    </span>
                  ))}
                </div>
                {/* Filme asociate */}
                {relFilms.length > 0 && (
                  <div className="text-sm mb-2 text-blue-800">
                    🎬 {relFilms.map(f => (
                      <span key={f.id} className="mr-2">
                        <span className="font-medium">{f.title}</span>
                        <span className="font-mono text-xs ml-1 text-gray-400">(id:{f.id}, rel:{f.relationship})</span>
                      </span>
                    ))}
                  </div>
                )}
                {/* Speakeri */}
                {speakers.length > 0 && (
                  <div className="text-sm mb-2 text-gray-700">
                    🎤 {speakers.map(p => (
                      <span key={p.id} className="mr-2">{p.name} <span className="text-xs text-gray-400">({p.relationship})</span></span>
                    ))}
                  </div>
                )}
                {/* Tags */}
                {ev.tags?.length ? (
                  <div className="mb-2 text-xs">
                    {ev.tags.map(t => (
                      <span key={t} className={`inline-block px-2 py-0.5 rounded mr-1 ${t === "Print Traffic Completed" ? "bg-green-200 font-bold" : "bg-gray-200"}`}>{t}</span>
                    ))}
                  </div>
                ) : null}
                {/* Tickets */}
                {ev.ticketing_url && (
                  <div className="text-xs mb-2">
                    <a href={ev.ticketing_url} className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">🎟 {ev.ticketing_url}</a>
                  </div>
                )}
                {/* Raw JSON */}
                <details className="mt-2">
                  <summary className="text-xs text-gray-500 cursor-pointer">▸ Raw JSON complet</summary>
                  <pre className="text-xs mt-1 bg-white rounded p-2 overflow-auto max-h-64 border border-orange-200">
                    {JSON.stringify(ev, null, 2)}
                  </pre>
                </details>
              </div>
            );
          })}
        </section>
      )}

      {/* ── Film cards ── */}
      <h2 className="font-bold text-xl mb-4">
        🎬 Filme ({films.length}) —
        <span className="text-green-700"> {sibiuFilms.length} la Sibiu</span>
        {nonSibiuFilms.length > 0 && <span className="text-red-500"> · {nonSibiuFilms.length} excluse</span>}
      </h2>

      {/* Sibiu first */}
      {sibiuFilms.map(f => (
        <FilmCard key={f.id} film={f} sectionColors={sectionColors} />
      ))}

      {/* Non-Sibiu collapsed */}
      {nonSibiuFilms.length > 0 && (
        <details className="mt-4">
          <summary className="cursor-pointer text-sm text-red-600 font-medium py-2">
            ▸ {nonSibiuFilms.length} filme EXCLUSE (nu au proiecții la Sibiu în 17-26 oct)
          </summary>
          <div className="mt-2">
            {nonSibiuFilms.map(f => (
              <FilmCard key={f.id} film={f} sectionColors={sectionColors} />
            ))}
          </div>
        </details>
      )}
    </div>
  );
}
