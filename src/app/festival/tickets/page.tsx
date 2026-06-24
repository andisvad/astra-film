"use client";

import { useState } from "react";
import Link from "next/link";
import { PageWrapper } from "@/components/layout";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";

/* ── Static data ──────────────────────────────────────────── */

const DAY_PASSES = [
  { date: "19 OCT", label: "Ziua 1" },
  { date: "20 OCT", label: "Ziua 2" },
  { date: "21 OCT", label: "Ziua 3" },
  { date: "22 OCT", label: "Ziua 4" },
  { date: "23 OCT", label: "Ziua 5" },
  { date: "24 OCT", label: "Ziua 6" },
  { date: "25 OCT", label: "Ziua 7" },
  { date: "26 OCT", label: "Ziua 8" },
];

const PASS_STEPS = [
  { num: "1", lines: ["Alegi filmul și proiecția la care vrei să participi"] },
  { num: "2", lines: ["Apeși butonul", '"Ai Astra Pass? Rezervă loc în sală"'] },
  { num: "3", lines: ["Adaugi datele Astra Pass-ului tău", "(codul de bare)"] },
  { num: "4", lines: ["Adaugi datele personale și finalizezi rezervarea"] },
];

/* ── Shared inline SVGs ───────────────────────────────────── */

function ArrowUpIcon() {
  return (
    <svg width="18" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#231F20" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/>
      <line x1="7" y1="7" x2="7.01" y2="7"/>
    </svg>
  );
}

function StoreIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#231F20" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l1-5h16l1 5"/>
      <path d="M3 9v12h18V9"/>
      <path d="M9 9v3a3 3 0 0 0 6 0V9"/>
    </svg>
  );
}

/* ── DayPass: Desktop horizontal tab accordion ────────────── */

function DayPassDesktop({
  activeDay,
  setActiveDay,
}: {
  activeDay: number;
  setActiveDay: (i: number) => void;
}) {
  return (
    <div className="hidden lg:flex flex-row h-[272px] w-full overflow-hidden">
      {DAY_PASSES.map((day, i) => {
        const isActive = i === activeDay;
        return (
          <div
            key={day.date}
            className={cn(
              "flex flex-row items-stretch transition-[flex] duration-300",
              isActive ? "flex-1 bg-[#a31a1c]" : "shrink-0 bg-[#d22729]",
              i > 0 && "border-l border-[#ff9891]/40"
            )}
          >
            {/* Vertical label — always visible, clickable when inactive */}
            <button
              onClick={() => setActiveDay(i)}
              className={cn(
                "flex flex-col h-full items-center justify-between py-8 px-[14px] shrink-0 overflow-hidden",
                isActive ? "cursor-default" : "cursor-pointer hover:opacity-80 transition-opacity"
              )}
              tabIndex={isActive ? -1 : 0}
              aria-label={`${day.label} — ${day.date}`}
            >
              {/* Date rotated */}
              <div className="flex items-center justify-center w-[42px] h-[79px] overflow-hidden">
                <span className="-rotate-90 block whitespace-nowrap font-heading font-bold text-[30px] leading-[1.4] text-white text-center">
                  {day.date}
                </span>
              </div>
              {/* Day label rotated */}
              <div className="flex items-center justify-center w-[42px] h-[67px] overflow-hidden">
                <span className="-rotate-90 block whitespace-nowrap font-heading font-bold text-[30px] leading-[1.4] text-[#ff9891]">
                  {day.label}
                </span>
              </div>
            </button>

            {/* Content panel — active tab only */}
            {isActive && (
              <>
                {/* Vertical divider */}
                <div className="self-center w-px h-[210px] bg-[#ff9891]/30 shrink-0" />

                {/* Content */}
                <div className="flex-1 min-w-0 flex flex-col justify-center gap-6 px-12 py-11">
                  <h3 className="font-heading font-bold text-[40px] leading-[1.2] text-white">
                    Astra Pass {day.label}
                  </h3>
                  <p className="font-body text-[16px] leading-[1.5] text-white max-w-[544px]">
                    Include acces la{" "}
                    <strong>oricare dintre evenimentele</strong>{" "}
                    din programul AFF 2025 din ziua respectivă (filme sau DocTalks)
                  </p>
                  <div className="flex items-center gap-6">
                    <span className="font-heading font-bold text-[60px] leading-[1.2] text-white flex-1">
                      70 lei
                    </span>
                    <button className="shrink-0 border-[1.5px] border-white px-6 py-3 font-body text-[16px] leading-[1.5] text-white hover:bg-white hover:text-af-dark transition-colors">
                      Cumpără
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── DayPass: Mobile vertical accordion ───────────────────── */

function DayPassMobile({
  activeDay,
  setActiveDay,
}: {
  activeDay: number;
  setActiveDay: (i: number) => void;
}) {
  return (
    <div className="flex lg:hidden flex-col w-full">
      {DAY_PASSES.map((day, i) => {
        const isActive = i === activeDay;
        return (
          <div
            key={day.date}
            className={cn(
              isActive ? "bg-[#a31a1c]" : "bg-[#d22729]",
              i > 0 && "border-t border-[#ff9891]/40"
            )}
          >
            {/* Header row — always visible */}
            <button
              onClick={() => setActiveDay(i)}
              className="w-full flex items-center justify-between px-6 py-3 cursor-pointer"
              aria-expanded={isActive}
            >
              <span className="font-heading font-bold text-[20px] leading-[1.4] text-[#ff9891]">
                {day.label}
              </span>
              <span className="font-heading font-bold text-[20px] leading-[1.4] text-white">
                {day.date}
              </span>
            </button>

            {/* Expanded content */}
            {isActive && (
              <div className="flex flex-col gap-8 px-6 pb-8 pt-4">
                <div className="flex flex-col gap-5 text-white">
                  <h3 className="font-heading font-bold text-[32px] leading-[1.2]">
                    Astra Pass {day.label}
                  </h3>
                  <p className="font-body text-[16px] leading-[1.5]">
                    Include acces la{" "}
                    <strong>oricare dintre evenimentele</strong>{" "}
                    din programul AFF 2025 din ziua respectivă (filme sau DocTalks)
                  </p>
                  <p className="font-heading font-bold text-[40px] leading-[1.2]">
                    70 lei
                  </p>
                </div>
                <button className="w-full border border-white px-6 py-3 font-body text-[16px] leading-[1.5] text-white hover:bg-white hover:text-af-dark transition-colors">
                  Cumpără
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── Page ─────────────────────────────────────────────────── */

export default function TicketsPage() {
  const [activeDay, setActiveDay] = useState(0);

  return (
    <PageWrapper brand="aff" navLinks={[
      { label: "Program", href: ROUTES.festival.program },
      { label: "Competiție", href: ROUTES.festival.competition },
      { label: "Secțiuni tematice", href: ROUTES.festival.thematic },
    ]}>
      <main className="min-h-screen bg-white">

        {/* Breadcrumb */}
        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <nav className="font-body text-[12px] text-af-dark flex flex-wrap gap-1">
            <Link href="/" className="hover:underline">AFF</Link>
            <span className="mx-1">{">"}</span>
            <Link href="/festival" className="hover:underline">Arhivă</Link>
            <span className="mx-1">{">"}</span>
            <span>Astra Film Festival 2025</span>
          </nav>
        </div>

        {/* ─────────────────────────────────────────────────
            Section 1 — Bilete
        ───────────────────────────────────────────────── */}
        <section className="px-5 lg:px-16 pt-10 lg:pt-[42px] pb-16 lg:pb-20 max-w-[1440px] mx-auto">
          <div className="flex flex-col gap-8">

            {/* Title + intro */}
            <div className="flex flex-col gap-4">
              <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark">
                Bilete
              </h1>
              <p className="font-heading font-bold text-[18px] lg:text-[24px] leading-[1.2] text-af-dark">
                Biletele se achiziționează direct{" "}
                <span className="text-aff-red">din pagina fiecărui film sau eveniment</span>
                . Alege experiența care te atrage și rezervă-ți locul în sală.
              </p>
            </div>

            {/* Two ticket cards */}
            <div className="flex flex-col lg:flex-row gap-8">

              {/* Bilet film cinema */}
              <div className="bg-af-light-gray flex flex-col lg:w-[calc(50%-16px)] overflow-hidden">
                <div className="flex flex-col gap-6 p-6 lg:p-12 flex-1">
                  <h2 className="font-heading font-bold text-[30px] leading-[1.2] text-af-dark">
                    Bilet film cinema
                  </h2>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5] text-af-dark">
                    Trăiește emoția documentarului pe marele ecran și lasă-te purtat în lumi reale, prin povești care inspiră, și intră în dialog cu autorii filmelor
                  </p>
                </div>
                <div className="flex flex-col gap-6 p-6 lg:px-12 lg:pb-12 lg:pt-0">
                  <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                    <span className="font-heading font-bold text-[40px] leading-[1.2] text-af-dark">
                      25 lei
                    </span>
                    <div className="bg-white flex items-center gap-2 px-5 py-3">
                      <TagIcon />
                      <span className="font-heading font-bold text-[24px] leading-[1.2] text-af-dark whitespace-nowrap">
                        15 lei
                      </span>
                      <span className="font-body text-[14px] lg:text-[16px] leading-[1.2] text-af-dark">
                        preț redus elevi/studenți/pensionari
                      </span>
                    </div>
                  </div>
                  <Link
                    href={ROUTES.festival.program}
                    className="flex items-center gap-3 border border-af-dark px-6 py-3 font-body text-[16px] text-af-dark hover:bg-af-dark hover:text-white transition-colors w-fit"
                  >
                    <ArrowUpIcon />
                    <span>Vezi filmele</span>
                  </Link>
                </div>
              </div>

              {/* Bilet DocTalk */}
              <div className="bg-af-light-gray flex flex-col flex-1 overflow-hidden">
                <div className="flex flex-col gap-6 p-6 lg:p-12 flex-1">
                  <h2 className="font-heading font-bold text-[30px] leading-[1.2] text-af-dark">
                    Bilet DocTalk
                  </h2>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5] text-af-dark">
                    Vezi filmul și intră în dialog cu regizori și invitați speciali despre temele care contează
                  </p>
                </div>
                <div className="flex flex-col gap-6 p-6 lg:px-12 lg:pb-12 lg:pt-0">
                  <span className="font-heading font-bold text-[40px] leading-[1.2] text-af-dark">
                    25 lei
                  </span>
                  <Link
                    href={ROUTES.festival.doctalks}
                    className="flex items-center gap-3 border border-af-dark px-6 py-3 font-body text-[16px] text-af-dark hover:bg-af-dark hover:text-white transition-colors w-fit"
                  >
                    <ArrowUpIcon />
                    <span>Vezi DocTalks</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────
            Section 2 — Abonamente
        ───────────────────────────────────────────────── */}
        <section className="px-5 lg:px-16 pb-16 lg:pb-24 max-w-[1440px] mx-auto">
          <div className="flex flex-col gap-8">

            <h1 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-af-dark">
              Abonamente
            </h1>

            {/* ── Astra Pass 10 + feature info card ─────── */}
            <div className="flex flex-col lg:flex-row">

              {/* Orange — Astra Pass 10 */}
              <div className="bg-[#ff9819] flex flex-col lg:w-[640px] shrink-0 overflow-hidden">
                <div className="flex flex-col gap-6 p-6 lg:p-12 flex-1">
                  <h2 className="font-heading font-bold text-[32px] lg:text-[40px] leading-[1.2] text-white">
                    Astra Pass 10
                  </h2>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5] text-white">
                    Ai acces la{" "}
                    <strong>oricare 10 evenimente</strong>{" "}
                    la alegere din programul AFF 2025
                    <br />(filme sau DocTalks)
                  </p>
                </div>
                <div className="flex flex-col gap-6 p-6 lg:px-12 lg:pb-12 lg:pt-0">
                  {/* Pricing */}
                  <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                    <span className="font-heading font-bold text-[40px] lg:text-[60px] leading-[1.2] text-[#873600] line-through">
                      200 lei
                    </span>
                    <div className="flex items-center gap-3">
                      {/* Early Bird badge */}
                      <div className="flex items-end">
                        <span className="font-heading font-bold text-[14px] lg:text-[20px] leading-none text-white -mr-1">
                          Early<br />Bird
                        </span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="white" className="mb-px shrink-0 ml-2">
                          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/>
                        </svg>
                      </div>
                      <span className="font-heading font-bold text-[40px] lg:text-[60px] leading-[1.2] text-white">
                        130 lei
                      </span>
                    </div>
                  </div>
                  <button className="border-[1.5px] border-white px-6 py-3 font-body text-[16px] leading-[1.5] text-white hover:bg-white hover:text-[#ff9819] transition-colors w-fit">
                    Cumpără
                  </button>
                </div>
              </div>

              {/* Dark — feature card */}
              <div className="flex-1 bg-af-dark flex flex-col overflow-hidden">
                <div className="flex-1 flex flex-col gap-6 p-6 lg:p-12">
                  <div className="font-heading font-bold text-[28px] lg:text-[40px] leading-[1.2] text-white">
                    <p>Intră singur sau cu prietenii —</p>
                    <p>tu decizi.</p>
                  </div>
                  <div className="flex flex-col lg:flex-row gap-5">
                    <div className="flex-1 border-[1.5px] border-white p-5 flex flex-col gap-2">
                      <h4 className="font-heading font-bold text-[24px] lg:text-[30px] leading-[1.5] text-white">
                        Flexibil
                      </h4>
                      <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-white">
                        10 intrări pe care le folosești singur sau{" "}
                        <strong>împreună cu prietenii/familia</strong>.
                      </p>
                    </div>
                    <div className="flex-1 border-[1.5px] border-white p-5 flex flex-col gap-2">
                      <h4 className="font-heading font-bold text-[24px] lg:text-[30px] leading-[1.5] text-white">
                        Avantajos
                      </h4>
                      <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-white">
                        <strong>Preț mai mic pe film</strong>{" "}
                        față de biletele individuale.
                      </p>
                    </div>
                    <div className="flex-1 border-[1.5px] border-white p-5 flex flex-col gap-2">
                      <h4 className="font-heading font-bold text-[24px] lg:text-[30px] leading-[1.5] text-white">
                        Simplu
                      </h4>
                      <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-white">
                        Cumperi o dată{" "}
                        <strong>și intri la orice tip de eveniment.</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Day Pass accordion ─────────────────────── */}
            <DayPassDesktop activeDay={activeDay} setActiveDay={setActiveDay} />
            <DayPassMobile activeDay={activeDay} setActiveDay={setActiveDay} />

            {/* ── Student Pass + info ────────────────────── */}
            <div className="flex flex-col lg:flex-row">

              {/* Blue — Student Pass */}
              <div className="bg-[#1e90ff] flex flex-col lg:w-[640px] shrink-0 overflow-hidden">
                <div className="flex flex-col gap-2 p-6 lg:px-12 lg:pt-12 lg:pb-3">
                  <h2 className="font-heading font-bold text-[28px] lg:text-[30px] leading-[1.2] text-white">
                    Astra Student Pass
                  </h2>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5] text-white">
                    Ești student? Ai acces la toate programele din programul AFF 2025
                  </p>
                </div>
                <div className="flex flex-col gap-6 p-6 lg:px-12 lg:pb-12 lg:pt-3">
                  <div className="flex flex-wrap items-center gap-4 lg:gap-6">
                    <span className="font-heading font-bold text-[40px] leading-[1.2] text-white">
                      100 lei
                    </span>
                    <div className="bg-white flex items-center gap-2 px-5 py-3">
                      <StoreIcon />
                      <span className="font-heading font-bold text-[16px] lg:text-[18px] leading-[1.2] text-af-dark">
                        Disponibil doar la casieria festivalului
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Gray — info */}
              <div className="flex-1 bg-af-light-gray p-6 lg:p-12 flex flex-col justify-center">
                <div className="flex flex-col gap-6">
                  <h3 className="font-heading font-bold text-[18px] lg:text-[24px] leading-[1.2] text-af-dark">
                    Astra Film Festival îți pune la dispoziție un număr limitat de Student Pass-uri
                  </h3>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5] text-af-dark">
                    Abonamentul Student Pass se poate cumpăra doar de la Casieria Festivalului, pe baza carnetului de student vizat. Abonamente disponibile în număr limitat.
                  </p>
                </div>
              </div>
            </div>

            {/* ── How to use a Pass ─────────────────────── */}
            <div className="flex flex-col gap-6 pt-4 lg:pt-8">
              <h2 className="font-heading font-bold text-[28px] lg:text-[40px] leading-[1.2] text-aff-red">
                Cum intri la film cu Pass-urile Astra Film Festival?
              </h2>
              <p className="font-heading font-bold text-[18px] lg:text-[24px] leading-[1.2] text-af-dark">
                Ține minte, ca să fii sigur de locul tău în sală, trebuie să-l rezervi din timp{" "}
                <span className="text-aff-red">(bilet cu valoare 0)</span>
                . Urmează pașii de mai jos și bucură-te de experiența Astra Film Festival
              </p>

              {/* 4 steps */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PASS_STEPS.map((step) => (
                  <div key={step.num} className="bg-af-light-gray flex flex-col gap-6 pt-6 px-6 overflow-hidden">
                    {/* Step number + text */}
                    <div className="flex gap-6 items-start">
                      <span className="font-heading font-bold text-[60px] leading-[0.85] text-af-dark shrink-0">
                        {step.num}
                      </span>
                      <div className="font-heading font-bold text-[24px] leading-[1.2] text-af-dark">
                        {step.lines.map((line, j) => (
                          <p key={j}>{line}</p>
                        ))}
                      </div>
                    </div>
                    {/* Phone mockup placeholder */}
                    <div className="aspect-[792/938] bg-white/60 flex items-center justify-center">
                      <div
                        className="w-[56%] h-[80%] rounded-[24px] border-[3px] border-af-dark/20 bg-af-dark/5"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ── CTA ───────────────────────────────────── */}
            <div className="flex justify-center py-4 lg:py-6">
              <button className="bg-aff-red border-[1.5px] border-white px-[70px] py-4 font-heading font-bold text-[20px] lg:text-[24px] leading-[1.5] text-white hover:opacity-90 transition-opacity">
                Ia-ți abonament
              </button>
            </div>

          </div>
        </section>

      </main>
    </PageWrapper>
  );
}
