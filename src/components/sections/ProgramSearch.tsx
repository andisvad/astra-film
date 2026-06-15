"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import Fuse from "fuse.js";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";
import type { SearchFilmEntry } from "@/app/api/search/films/route";

const FUSE_OPTIONS = {
  keys: [
    { name: "title",    weight: 2   },
    { name: "titleEn",  weight: 1.5 },
    { name: "director", weight: 1   },
    { name: "country",  weight: 0.5 },
  ],
  threshold: 0.35,
  includeScore: true,
  minMatchCharLength: 2,
};

/**
 * ProgramSearch — buton search + overlay cu rezultate Fuse.js.
 * Fetch-ează /api/search/films la prima deschidere (lazy).
 * Fuse.js indexează local — fiecare tastă returnează rezultate instant.
 */
export function ProgramSearch() {
  const [open, setOpen]       = useState(false);
  const [query, setQuery]     = useState("");
  const [films, setFilms]     = useState<SearchFilmEntry[]>([]);
  const [results, setResults] = useState<SearchFilmEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const fuseRef   = useRef<Fuse<SearchFilmEntry> | null>(null);
  const inputRef  = useRef<HTMLInputElement>(null);
  const panelRef  = useRef<HTMLDivElement>(null);

  /* ── Fetch filme la prima deschidere ── */
  const fetchFilms = useCallback(async () => {
    if (fuseRef.current) return; // deja încărcat
    setLoading(true);
    try {
      const res  = await fetch("/api/search/films");
      const data = await res.json() as SearchFilmEntry[];
      setFilms(data);
      fuseRef.current = new Fuse(data, FUSE_OPTIONS);
    } finally {
      setLoading(false);
    }
  }, []);

  /* ── Toggle open ── */
  const handleOpen = useCallback(() => {
    setOpen(true);
    fetchFilms();
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [fetchFilms]);

  const handleClose = useCallback(() => {
    setOpen(false);
    setQuery("");
    setResults([]);
  }, []);

  /* ── Escape key ── */
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") handleClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, handleClose]);

  /* ── Click outside ── */
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        handleClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open, handleClose]);

  /* ── Căutare cu Fuse.js ── */
  useEffect(() => {
    if (!fuseRef.current || !query.trim()) {
      setResults([]);
      return;
    }
    const raw = fuseRef.current.search(query, { limit: 8 });
    setResults(raw.map(r => r.item));
  }, [query]);

  return (
    <div className="relative" ref={panelRef}>
      {/* ── Buton search ── */}
      <button
        onClick={open ? handleClose : handleOpen}
        aria-label="Caută film"
        aria-expanded={open}
        className={cn(
          "flex items-center justify-center size-[38px] transition-colors",
          open ? "bg-af-dark text-white" : "text-af-dark/40 hover:bg-af-light-gray hover:text-af-dark"
        )}
      >
        <Icon name={open ? "close" : "search"} size={20} />
      </button>

      {/* ── Overlay search ── */}
      {open && (
        <div className="absolute right-0 top-[calc(100%+8px)] w-[min(480px,90vw)] bg-white border border-af-dark/10 shadow-lg z-50">

          {/* Input */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-af-dark/10">
            <Icon name="search" size={18} className="text-af-dark/40 shrink-0" />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Caută după titlu, regizor, țară..."
              className="flex-1 font-body text-[15px] text-af-dark placeholder:text-af-dark/40 outline-none bg-transparent"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-af-dark/40 hover:text-af-dark transition-colors shrink-0">
                <Icon name="close" size={16} />
              </button>
            )}
          </div>

          {/* Stare: loading */}
          {loading && (
            <div className="px-4 py-6 text-center font-body text-[14px] text-af-dark/50">
              Se încarcă programul...
            </div>
          )}

          {/* Stare: placeholder (fără query) */}
          {!loading && !query && films.length > 0 && (
            <div className="px-4 py-4 font-body text-[13px] text-af-dark/50">
              {films.length} filme în program. Începe să scrii...
            </div>
          )}

          {/* Stare: fără rezultate */}
          {!loading && query.trim() && results.length === 0 && (
            <div className="px-4 py-6 text-center font-body text-[14px] text-af-dark/50">
              Niciun film găsit pentru „{query}"
            </div>
          )}

          {/* Rezultate */}
          {results.length > 0 && (
            <ul>
              {results.map(film => (
                <li key={film.slug}>
                  <Link
                    href={`/festival/film/${film.slug}`}
                    onClick={handleClose}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-af-light-gray transition-colors group"
                  >
                    {/* Poster mic */}
                    <div className="relative w-[36px] h-[48px] shrink-0 bg-af-light-gray overflow-hidden">
                      {film.posterUrl ? (
                        <Image
                          src={film.posterUrl}
                          alt={film.title}
                          fill
                          className="object-cover"
                          sizes="36px"
                          unoptimized
                        />
                      ) : (
                        <div className="absolute inset-0 bg-af-dark/10" />
                      )}
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <p className="font-heading font-bold text-[14px] leading-[1.3] text-af-dark group-hover:text-aff-red transition-colors line-clamp-1">
                        {film.title}
                      </p>
                      <p className="font-body text-[12px] leading-[1.4] text-af-dark/60 line-clamp-1 mt-0.5">
                        {[film.director, film.country, film.year].filter(Boolean).join(" · ")}
                      </p>
                    </div>

                    {/* Secțiune */}
                    {film.section && (
                      <span
                        className="shrink-0 font-body font-semibold text-[10px] leading-none px-2 py-1 text-white"
                        style={{ backgroundColor: film.sectionColor ?? "#231F20" }}
                      >
                        {film.section.split(" ").slice(-1)[0]}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
