"use client";

import Image from "next/image";
import Link from "next/link";
import { PageWrapper } from "@/components/layout";
import { SectionTitle, ArrowActionIcon, ArrowRightIcon, LinkArrow } from "@/components/ui";
import { TicketIcon } from "@/components/ui/icons";
import {
  HeroCarouselSection,
  NewsBlogSection,
  GallerySection,
  VolunteerBanner,
  TicketsCTASection,
  ProgramCalendarBar,
} from "@/components/sections";
import { MOCK_NEWS, MOCK_GALLERY } from "@/lib/api/mock-data";
import { ROUTES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { useFestival } from "@/context/FestivalContext";
import type { FestivalPageData, TodayFilmEntry, CompetitionFilmCard } from "./data";

/**
 * Festival LP — two variants driven by FestivalContext phase.
 *
 * Pre-festival  desktop: 153472:8839   mobile: 153472:8413
 * Festival-live desktop: 157229:42783  mobile: 157229:42433
 *
 * Toggle the floating PhaseSwitcher (bottom-right) to switch variants.
 */

/* ─────────────────────────────────────────────
   Nav links per phase
───────────────────────────────────────────── */
const PRE_FESTIVAL_NAV = [
  { label: "Câștigători 2024", href: ROUTES.festival.awards },
  { label: "Edițiile trecute", href: ROUTES.festival.archive },
];

const FESTIVAL_LIVE_NAV = [
  { label: "Program", href: ROUTES.festival.calendar },
  { label: "Bilete", href: ROUTES.festival.tickets },
];

const POST_FESTIVAL_NAV = [
  { label: "Câștigători 2025", href: ROUTES.festival.awards },
  { label: "Edițiile trecute", href: ROUTES.festival.archive },
];

/* ─────────────────────────────────────────────
   Hero slide data per phase
───────────────────────────────────────────── */
const PRE_FESTIVAL_SLIDES = [
  {
    imageUrl: "https://images.unsplash.com/photo-1619229666372-3c26c399a4cb?w=1200&q=80",
    imageAlt: "Astra Film Festival 2025",
    title: "S-au deschis înscrierile pentru Astra Film Festival 2025.",
    body: "Festivalul Internațional de Film Documentar Astra Film de la Sibiu a deschis sesiunea de înscrieri pentru ediția 2025.",
    ctaHref: ROUTES.festival.root,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80",
    imageAlt: "Astra Film Festival — DocTalks",
    title: "DocTalks: poveștile din spatele camerelor.",
    body: "Conversații cu cineaști, regizori și producători din întreaga lume.",
    ctaHref: ROUTES.festival.doctalks,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1607872863060-fb85bd7229c4?w=1200&q=80",
    imageAlt: "Astra Film Festival — Secțiuni tematice",
    title: "Privește lumea din toate unghiurile.",
    body: "Secțiunile tematice ale ediției 2025 — climate, identitate, reziliență.",
    ctaHref: ROUTES.festival.thematic,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1596040078821-9b5f50e71ea5?w=1200&q=80",
    imageAlt: "Astra Film Festival — Voluntari",
    title: "Hai în echipa din spatele ecranului.",
    body: "Înscrie-te ca voluntar și fă parte din echipa Astra Film.",
    ctaHref: ROUTES.festival.volunteers,
  },
];

const FESTIVAL_LIVE_SLIDES = [
  {
    imageUrl: "https://images.unsplash.com/photo-1619229666372-3c26c399a4cb?w=1200&q=80",
    imageAlt: "Astra Film Festival 2025",
    title: "Aici încep poveștile adevărate.",
    body: "19-26 Octombrie 2025, Sibiu. Documentare care schimbă perspective.",
    ctaHref: ROUTES.festival.calendar,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80",
    imageAlt: "Astra Film Festival — Program",
    title: "Programul complet al festivalului.",
    body: "Filme, DocTalks, concerte și expoziții — tot ce aduce ediția 2025.",
    ctaHref: ROUTES.festival.program,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1607872863060-fb85bd7229c4?w=1200&q=80",
    imageAlt: "Astra Film Festival — Secțiuni tematice",
    title: "Privește lumea din toate unghiurile.",
    body: "Secțiunile tematice ale ediției 2025.",
    ctaHref: ROUTES.festival.thematic,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1596040078821-9b5f50e71ea5?w=1200&q=80",
    imageAlt: "Astra Film Festival — Bilete",
    title: "Ia-ți biletul pentru Astra Film Festival.",
    body: "Abonamente și bilete individuale disponibile acum.",
    ctaHref: ROUTES.festival.tickets,
  },
];

const POST_FESTIVAL_SLIDES = [
  {
    imageUrl: "https://images.unsplash.com/photo-1619229666372-3c26c399a4cb?w=1200&q=80",
    imageAlt: "Astra Film Festival 2025",
    title: "Ediția 32 s-a încheiat. Mulțumim!",
    body: "Peste 100 de documentare, sute de momente memorabile. Descoperă câștigătorii ediției 2025.",
    ctaHref: ROUTES.festival.awards,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80",
    imageAlt: "Astra Film Festival — Arhivă",
    title: "Explorează ediția 32 în arhivă.",
    body: "Toate filmele, evenimentele și premiile ediției 2025 rămân disponibile în arhivă.",
    ctaHref: ROUTES.festival.archive,
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1607872863060-fb85bd7229c4?w=1200&q=80",
    imageAlt: "Astra Film Festival — Newsletter",
    title: "Ne revedem la ediția 33.",
    body: "Înscrie-te la newsletter pentru a fi primul care primește noutăți despre ediția 2026.",
    ctaHref: ROUTES.festival.root,
  },
];


/* ─────────────────────────────────────────────
   Film card used in Today + DocTalks sections.
   Poster is fixed 158×211 (mobile size, fills the
   flex-[1_0_0] half-width column).
   textColor: "dark" | "white"
───────────────────────────────────────────── */
function FilmEventCard({
  title,
  time,
  venue,
  posterUrl,
  slug,
  ticketsUrl,
  textColor = "dark",
}: {
  title: string;
  time: string;
  venue: string;
  posterUrl: string;
  slug: string;
  ticketsUrl?: string;
  textColor?: "dark" | "white";
}) {
  const isDark = textColor === "dark";
  return (
    <div className="w-full flex flex-col gap-[12px] items-start min-w-0 relative group cursor-pointer">
      {/* Stretched link — covers entire card, routes to film detail */}
      <Link
        href={ROUTES.festival.film(slug)}
        className="absolute inset-0 z-[1]"
        aria-label={title}
      />

      {/* Poster — fixed 158×211 on mobile, scales on desktop */}
      <div className="relative w-full h-[211px] lg:h-[401px] overflow-hidden bg-af-dark/20 shrink-0">
        <Image
          src={posterUrl}
          alt={title}
          fill
          className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
          sizes="(max-width: 1024px) 50vw, 25vw"
        />
      </div>

      {/* Content */}
      <div className="flex items-start w-full">
        <div className="flex flex-[1_0_0] flex-col items-start min-w-0">
          {/* Title */}
          <p className={cn(
            "font-heading font-bold text-[18px] leading-[1.5] w-full",
            isDark ? "text-af-dark" : "text-white"
          )}>
            {title}
          </p>

          {/* Time + venue + ticket button row */}
          <div className="flex items-end w-full">
            {/* Time + venue */}
            <div className="flex flex-[1_0_0] flex-col items-start min-w-0">
              <p className={cn(
                "font-heading font-bold text-[18px] leading-[1.3]",
                isDark ? "text-af-dark" : "text-white"
              )}>
                {time}
              </p>
              <p className={cn(
                "font-body font-bold text-[12px] leading-[1.3] truncate w-full",
                isDark ? "text-af-dark" : "text-white"
              )}>
                {venue}
              </p>
            </div>

            {/* Ticket button — sits above stretched link via z-[2] */}
            <div className="relative z-[2] flex flex-col h-[54px] items-end justify-end shrink-0">
              <Link
                href={ticketsUrl ?? ROUTES.tickets.film(slug)}
                className="bg-aff-red text-white flex items-center justify-center p-[8px] hover:bg-af-dark transition-colors"
                aria-label={`Cumpără bilet pentru ${title}`}
              >
                <TicketIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   PAGE
═══════════════════════════════════════════════════════════════ */
export default function FestivalClientPage({ data }: { data: FestivalPageData }) {
  const { isPreFestival, isLive, isPostFestival } = useFestival();

  const navLinks = isLive
    ? FESTIVAL_LIVE_NAV
    : isPostFestival
    ? POST_FESTIVAL_NAV
    : PRE_FESTIVAL_NAV;

  const slides = isLive
    ? FESTIVAL_LIVE_SLIDES
    : isPostFestival
    ? POST_FESTIVAL_SLIDES
    : PRE_FESTIVAL_SLIDES;

  return (
    <PageWrapper brand="aff" navLinks={navLinks}>

      {/* ══════════════════════════════════════════════
          HERO CAROUSEL
          ══════════════════════════════════════════════ */}
      <HeroCarouselSection slides={slides} />

      {/* ══════════════════════════════════════════════
          PRE-FESTIVAL ONLY SECTIONS
          ══════════════════════════════════════════════ */}
      {isPreFestival && <PreFestivalSections />}

      {/* ══════════════════════════════════════════════
          FESTIVAL-LIVE ONLY SECTIONS
          ══════════════════════════════════════════════ */}
      {isLive && <FestivalLiveSections data={data} />}

      {/* ══════════════════════════════════════════════
          POST-FESTIVAL: awards CTA + archive links
          ══════════════════════════════════════════════ */}
      {isPostFestival && <PostFestivalSections />}

      {/* ══════════════════════════════════════════════
          SHARED: Știri + Galerie
          ══════════════════════════════════════════════ */}
      <NewsBlogSection
        title="Știri"
        linkText="Vezi toate știrile"
        linkHref={ROUTES.festival.news}
        articles={MOCK_NEWS}
      />
      <GallerySection
        title="Media"
        linkText="Vezi galeria"
        linkHref={ROUTES.festival.media}
        images={MOCK_GALLERY}
      />
    </PageWrapper>
  );
}

/* ══════════════════════════════════════════════════════════════
   POST-FESTIVAL SECTIONS
═══════════════════════════════════════════════════════════════ */
function PostFestivalSections() {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-16 py-16 lg:py-24">

        {/* Awards CTA */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start lg:items-center mb-12 lg:mb-20">
          <div className="flex-1">
            <p className="font-heading font-bold text-[13px] tracking-[0.15em] text-aff-red uppercase mb-3">
              Ediția 32 · 2025
            </p>
            <h2 className="font-heading font-bold text-[36px] lg:text-[52px] leading-[1.15] text-af-dark mb-5">
              Câștigătorii ediției 32
            </h2>
            <p className="font-body text-[16px] lg:text-[18px] text-af-dark/70 max-w-[480px]">
              Descoperă filmele și creatorii premiați la cea de-a 32-a ediție a Astra Film Festival.
            </p>
          </div>
          <Link
            href={ROUTES.festival.awards}
            className="flex items-center justify-between bg-aff-red w-full lg:w-[360px] px-8 py-5 gap-4 hover:opacity-90 transition-opacity shrink-0"
          >
            <span className="font-heading font-bold text-[24px] leading-[1.2] text-white">
              Vezi premiile
            </span>
            <ArrowActionIcon className="text-white w-6 shrink-0" />
          </Link>
        </div>

        {/* Quick links row */}
        <div className="flex flex-col lg:flex-row gap-4">
          <Link
            href={ROUTES.festival.program}
            className="flex items-center justify-between flex-1 border-[1.5px] border-af-dark px-6 py-5 hover:bg-af-light-gray transition-colors"
          >
            <span className="font-heading font-bold text-[20px] lg:text-[24px] leading-[1.2] text-af-dark">
              Toate filmele ediției 32
            </span>
            <ArrowActionIcon className="text-af-dark w-6 shrink-0" />
          </Link>
          <Link
            href={ROUTES.festival.archive}
            className="flex items-center justify-between flex-1 border-[1.5px] border-af-dark px-6 py-5 hover:bg-af-light-gray transition-colors"
          >
            <span className="font-heading font-bold text-[20px] lg:text-[24px] leading-[1.2] text-af-dark">
              Arhiva edițiilor
            </span>
            <ArrowActionIcon className="text-af-dark w-6 shrink-0" />
          </Link>
        </div>

      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   PRE-FESTIVAL SECTIONS
═══════════════════════════════════════════════════════════════ */
function PreFestivalSections() {
  return (
    <>
      {/* ── Voluntari banner ── */}
      <VolunteerBanner />

      {/* ── Ediția 2024 discover grid ── */}
      <DiscoverSection />
    </>
  );
}

/**
 * Discover section — "Ediția 2024"
 */
function DiscoverSection() {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-5 pt-8 pb-6 lg:px-16 lg:pt-12 lg:pb-10">
      <SectionTitle title="Ediția 2024" className="mb-6 lg:mb-8" />

      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">

        {/* Left column */}
        <div className="flex flex-col gap-6 lg:gap-8 lg:flex-1">
          <Link
            href={ROUTES.festival.awards}
            className="group bg-aff-red flex flex-col gap-5 lg:gap-6 p-6 lg:p-12 lg:h-[260px]"
          >
            <h3 className="font-heading font-bold text-[30px] lg:text-[40px] leading-[1.2] text-white">
              Filme câștigătoare
            </h3>
            <p className="font-body text-[16px] leading-[1.5] text-white">
              Descoperă filmele premiate la ediția 2024 a Astra Film Festival.
            </p>
            <ArrowActionIcon className="text-white mt-auto w-[22px] lg:w-8" />
          </Link>

          <Link
            href={ROUTES.festival.program}
            className="group flex items-center justify-between border-[1.5px] border-af-dark px-6 py-5 lg:px-12 lg:py-6 hover:bg-af-light-gray transition-colors"
          >
            <span className="font-heading font-bold text-[24px] lg:text-[30px] leading-[1.2] text-af-dark">
              Toate filmele
            </span>
            <ArrowActionIcon className="text-af-dark w-[22px] lg:w-8" />
          </Link>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-6 lg:gap-8 lg:flex-1">
          <Link
            href={ROUTES.festival.thematic}
            className="group flex flex-col gap-5 lg:gap-6 p-6 lg:p-12 lg:h-[260px]"
            style={{ backgroundColor: "#A31A1C" }}
          >
            <h3 className="font-heading font-bold text-[30px] lg:text-[40px] leading-[1.2] text-white">
              Secțiuni tematice
            </h3>
            <p className="font-body text-[16px] leading-[1.5] text-white">
              Privește lumea din toate unghiurile prin selecțiile tematice ale festivalului.
            </p>
            <ArrowActionIcon className="text-white mt-auto w-[22px] lg:w-8" />
          </Link>

          <Link
            href={ROUTES.festival.archive}
            className="group flex items-center justify-between border-[1.5px] border-af-dark px-6 py-5 lg:px-12 lg:py-6 hover:bg-af-light-gray transition-colors"
          >
            <span className="font-heading font-bold text-[24px] lg:text-[30px] leading-[1.2] text-af-dark">
              Edițiile trecute
            </span>
            <ArrowActionIcon className="text-af-dark w-[22px] lg:w-8" />
          </Link>
        </div>
      </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   FESTIVAL-LIVE SECTIONS
═══════════════════════════════════════════════════════════════ */
function FestivalLiveSections({ data }: { data: FestivalPageData }) {
  return (
    <>
      <TodaySection films={data.todayFilms} />
      <DocTalksSection films={data.doctalksFilms} />
      <ThematicConcertsSection />
      <CompetitionSection />
      <TicketsCTASection backgroundImage="https://images.unsplash.com/photo-1607872863060-fb85bd7229c4?w=1200&q=80" />
      <ParteneriJuriuSection />
    </>
  );
}

/**
 * "Urmează astăzi" — today's schedule
 *
 * Figma mobile (157229:42445–42524):
 *   pt-[10px] pb-[20px] px-[20px], gap-[30px]
 *   Title row: "Urmează astăzi" text-[36px] + "Vezi tot programul" link (16px + ArrowRightIcon)
 *   Content: flex gap-[20px], 2 cards side by side
 *   Each card: flex-[1_0_0] flex-col gap-[12px]
 *     → poster (fills card width, h-[211px])
 *     → title 18px bold leading-[1.5]
 *     → bottom row: time 18px + venue 12px bold (flex-[1]) + ticket button p-[8px] (icon-only red)
 *
 * Figma desktop (157229:42795–42802):
 *   4-col row, each card 301px wide, poster h-[401px]
 */
function TodaySection({ films }: { films: TodayFilmEntry[] }) {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-16 pt-[10px] md:pt-[40px] lg:pt-[64px] pb-[20px] lg:pb-[64px]">

        {/* Header row */}
        <div className="flex items-end justify-between mb-[30px] lg:mb-[30px]">
          <h2 className="font-heading font-bold text-[36px] lg:text-[70px] leading-[1.2] text-af-dark">
            Urmează astăzi
          </h2>
          <LinkArrow href={ROUTES.festival.calendar} className="pb-[8px] text-af-dark ml-4 shrink-0">
            Vezi tot programul
          </LinkArrow>
        </div>

        {/* Film cards — 2-col mobile, 4-col desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[20px] lg:gap-[36px]">
          {films.map((entry) => (
            <FilmEventCard
              key={entry.id}
              title={entry.title}
              time={entry.time}
              venue={entry.venue}
              posterUrl={entry.posterUrl}
              slug={entry.slug}
              ticketsUrl={entry.ticketsUrl}
              textColor="dark"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * DocTalks section
 *
 * Figma mobile (157229:42525–42569):
 *   Dark bg with photo overlay (opacity-50), pt-[36px] pb-[24px] px-[20px]
 *   Title "DocTalks" 48px bold white
 *   Subtitle "Un film. O temă care persistă..." 20px bold white
 *   Body paragraphs 14px white
 *   2 film cards (flex gap-[20px]) with white text + red ticket buttons
 *   "Toate DocTalks" link: flex gap-[8px] items-center p-[24px] text-[24px] white + ArrowRightIcon
 */
function DocTalksSection({ films }: { films: CompetitionFilmCard[] }) {
  return (
    <section className="relative overflow-hidden bg-af-dark">
      {/* Background photo overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80"
          alt=""
          fill
          className="object-cover opacity-50"
          sizes="100vw"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-af-dark/60" />
      </div>

      {/*
        Desktop: flex-row — LEFT=text+link, RIGHT=2 film cards side by side
        Mobile:  flex-col — text stacked above cards
        Figma: px-[64px] py-[48px], section h=656px
      */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full pt-[36px] pb-[24px] px-5 lg:pt-[48px] lg:pb-[48px] lg:px-16 flex flex-col lg:flex-row lg:gap-[24px] lg:items-start">

        {/* ── LEFT: text + "Toate DocTalks" ── */}
        <div className="flex flex-col gap-[20px] mb-[24px] lg:mb-0 lg:flex-1 lg:gap-[24px] lg:self-stretch">
          <h2 className="font-heading font-bold text-[48px] lg:text-[70px] leading-[1.2] text-white">
            DocTalks
          </h2>
          <p className="font-body font-bold text-[20px] lg:text-[24px] leading-[1.5] text-white">
            Un film. O temă care persistă. O sală care nu se ridică imediat.
          </p>
          <div className="font-body text-[14px] lg:text-[16px] leading-[1.5] text-white">
            <p className="mb-0">
              DocTalk e acel moment rar în care cinemaul se transformă în conversație. Când ceea ce
              vezi se continuă în ceea ce gândești — și împărtășești. Regizori, invitați, jurnaliști,
              public. Toți în același cadru.
            </p>
            <p>
              Nu pentru a închide o idee, ci pentru a o deschide.
            </p>
          </div>

          {/* "Toate DocTalks" — pushed to bottom on desktop */}
          <div className="lg:flex-1 lg:flex lg:items-end lg:pt-[10px]">
            <Link
              href={ROUTES.festival.doctalks}
              className="flex gap-[10px] items-center hover:opacity-70 transition-opacity"
            >
              <span className="font-heading font-bold text-[24px] lg:text-[40px] leading-[1.2] text-white whitespace-nowrap">
                Toate DocTalks
              </span>
              <ArrowActionIcon className="text-white w-[22px] lg:w-8" />
            </Link>
          </div>
        </div>

        {/* ── RIGHT: 2 film cards side-by-side ── */}
        <div className="flex gap-[20px] lg:gap-[24px] lg:flex-1">
          {films.map((film) => (
            <div key={film.slug} className="flex-1 flex flex-col min-w-0 relative group cursor-pointer">
              {/* Stretched link — covers entire card */}
              <Link
                href={ROUTES.festival.film(film.slug)}
                className="absolute inset-0 z-[1]"
                aria-label={film.title}
              />

              {/* Poster */}
              <div className="relative w-full h-[211px] lg:h-[413px] overflow-hidden bg-af-dark/20 shrink-0">
                <Image
                  src={film.posterUrl}
                  alt={film.title}
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>

              {/* Content */}
              <div className="pt-[10px]">
                <p className="font-heading font-bold text-[18px] lg:text-[24px] leading-[1.2] text-white mb-[10px]">
                  {film.title}
                </p>
                <div className="flex items-end w-full">
                  {/* Director + country */}
                  <div className="flex-1 flex flex-col min-w-0">
                    <p className="font-body text-[12px] lg:text-[14px] leading-[1.4] text-white/70 truncate">
                      {film.director}
                    </p>
                    <p className="font-body text-[12px] lg:text-[14px] leading-[1.4] text-white/70">
                      {film.country} · {film.year}
                    </p>
                  </div>
                  {/* Ticket button — above stretched link via z-[2] */}
                  <div className="relative z-[2]">
                    <Link
                      href={ROUTES.tickets.film(film.slug)}
                      className="bg-aff-red text-white flex items-center justify-center h-[54px] px-[8px] lg:px-[20px] hover:bg-af-dark transition-colors shrink-0"
                      aria-label={`Cumpără bilet pentru ${film.title}`}
                    >
                      <span className="hidden lg:block font-body font-semibold text-[16px] leading-[1.5] whitespace-nowrap">
                        Bilete
                      </span>
                      <TicketIcon />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Secțiuni tematice + Concerte + Expoziții
 *
 * Figma mobile (157229:42571–42626):
 *   White bg, px-[20px]
 *   Big red card (Secțiuni tematice): image h-[120px], content p-[24px] gap-[8px], title 24px, description 14px, arrow icon
 *   2-col gray cards (Concerte + Expoziții): gap-[24px], each image h-[120px], content p-[24px] gap-[8px], title 24px
 *
 * Desktop: bigger heights, 3-col (1 full + 2 half) layout
 */
function ThematicConcertsSection() {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-5 py-[30px] lg:px-[64px] lg:pt-[36px] lg:pb-[64px] flex flex-col gap-[24px] lg:gap-[36px]">

        {/* Secțiuni tematice — image TOP on mobile, image LEFT on desktop */}
        <Link
          href={ROUTES.festival.thematic}
          className="group bg-aff-red overflow-hidden flex flex-col lg:flex-row lg:h-[371px]"
        >
          {/* Image — full width on mobile, fixed 640px on desktop */}
          <div className="relative w-full h-[120px] lg:w-[640px] lg:h-full shrink-0 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1607872863060-fb85bd7229c4?w=1200&q=80"
              alt="Secțiuni tematice"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 1024px) 100vw, 640px"
            />
          </div>
          {/* Content */}
          <div className="flex flex-col gap-[8px] p-[24px] lg:p-[48px] lg:justify-center lg:flex-1 text-white">
            <div className="flex flex-col gap-[8px]">
              <h3 className="font-heading font-bold text-[24px] lg:text-[40px] leading-[1.2]">
                Secțiuni tematice
              </h3>
              <p className="font-body text-[14px] lg:text-[16px] leading-[1.5]">
                Pentru a-ți putea oferi cât mai multe posibilități de a explora universul Astra Film,
                am creat aceste parcursuri tematice care sunt menite să grupeze filmele prezentate în
                festival sub cele mai actuale sau discutate teme din societate și nu numai.
              </p>
            </div>
            <div className="flex items-end lg:flex-1 lg:pt-0 mt-2 lg:mt-0">
              <ArrowActionIcon className="text-white w-[22px] lg:w-8" />
            </div>
          </div>
        </Link>

        {/* Concerte + Expoziții — image TOP on mobile, image LEFT on desktop */}
        <div className="flex gap-[24px] lg:gap-[32px]">
          {[
            { label: "Concerte", href: ROUTES.festival.concerts, img: "https://images.unsplash.com/photo-1610614961503-7beb611d1d3f?w=1200&q=80", desc: "Un film și o discuție care dezvăluie privirea și viziunea din spatele poveștilor sale." },
            { label: "Expoziții", href: ROUTES.festival.exhibitions, img: "https://images.unsplash.com/photo-1596040078821-9b5f50e71ea5?w=1200&q=80", desc: "Un film și o discuție care dezvăluie privirea și viziunea din spatele poveștilor sale." },
          ].map(({ label, href, img, desc }) => (
            <Link
              key={label}
              href={href}
              className="group bg-af-light-gray overflow-hidden flex-[1_0_0] flex flex-col lg:flex-row lg:h-[371px] min-w-0"
            >
              {/* Image — full width on mobile, fixed 320px on desktop */}
              <div className="relative w-full h-[120px] lg:w-[320px] lg:h-full shrink-0 overflow-hidden">
                <Image
                  src={img}
                  alt={label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 50vw, 320px"
                />
              </div>
              {/* Content */}
              <div className="flex flex-col gap-[24px] p-[24px] lg:p-[48px] lg:justify-center lg:flex-1">
                <div className="flex flex-col gap-[8px]">
                  <h3 className="font-heading font-bold text-[24px] lg:text-[40px] leading-[1.2] text-af-dark">
                    {label}
                  </h3>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5] text-af-dark">
                    {desc}
                  </p>
                </div>
                <div className="flex items-end lg:flex-1">
                  <ArrowActionIcon className="text-af-dark w-[22px] lg:w-8" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Competition sections + AFF Online card
 *
 * Figma mobile (157229:42627–42720):
 *   Section title "Secțiuni competiționale" text-[36px]
 *   Container (flex-col gap-[24px]):
 *     Row: full-width stacked cards (România, CEE, Voci emergente) + 2-col row (DocSchool, DocShort)
 *     "Toate filmele" — bordered card p-[24px], text-[24px] + ArrowRightIcon right
 *     "Vezi tot programul" — gray card p-[24px], calendar icon + text-[24px] + ArrowRightIcon right
 *     AFF Online — dark card: logo (183×72) + ONLINE 30px + body 16px + arrow | image below h-[188px]
 */
function CompetitionSection() {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-5 lg:px-16">

        {/* Section title */}
        <div className="pt-[30px] lg:pt-[20px] pb-[24px] lg:pb-[36px]">
          <p className="font-heading font-bold text-[36px] lg:text-[40px] leading-[1.2] text-af-dark lg:text-[40px]">
            Secțiuni competiționale
          </p>
        </div>

        {/* Cards container */}
        <div className="flex flex-col gap-[24px] lg:gap-[32px] pb-[30px] lg:pb-[64px]">

          {/*
            Desktop: 2-column grid, h-[672px]
              LEFT col: România (260px) + DocSchool/DocShort row (260px) + "Toate filmele" (flex-1)
              RIGHT col: Central+Est (320px) + Voci emergente (320px)
            Mobile: all cards stacked vertically
          */}
          <div className="flex flex-col gap-[24px] lg:flex-row lg:gap-[32px] lg:h-[672px]">

            {/* ── LEFT column ── */}
            <div className="flex flex-col gap-[24px] lg:gap-[32px] lg:flex-1 lg:h-full">

              {/* Competiția România */}
              <Link
                href={`${ROUTES.festival.competition}?tab=romania`}
                className="group bg-aff-red flex flex-col gap-[20px] items-start p-[24px] lg:p-[48px] hover:opacity-95 transition-opacity lg:h-[260px]"
              >
                <div className="flex flex-col gap-[12px] text-white w-full">
                  <h3 className="font-heading font-bold text-[32px] lg:text-[40px] leading-[1.2]">
                    Competiția România
                  </h3>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5]">
                    Documentare realizate de cineaști români — perspective personale și viziuni autentice
                    asupra lumii de azi.
                  </p>
                </div>
                <div className="flex items-end flex-1 w-full">
                  <ArrowActionIcon className="text-white w-[22px] lg:w-8" />
                </div>
              </Link>

              {/* DocSchool + DocShort — 2-col sub-row */}
              <div className="flex gap-[24px] lg:gap-[32px] items-stretch">
                <Link
                  href={ROUTES.festival.docschool}
                  className="group flex-1 flex flex-col gap-[20px] items-start p-[24px] lg:p-[48px] min-w-0 hover:opacity-95 transition-opacity lg:h-[260px]"
                  style={{ backgroundColor: "#A31A1C" }}
                >
                  <div className="flex flex-col gap-[12px] text-white w-full flex-1">
                    <h3 className="font-heading font-bold text-[24px] lg:text-[40px] leading-[1.2]">
                      DocSchool
                    </h3>
                    <p className="font-body text-[14px] lg:text-[16px] leading-[1.5]">
                      Spațiu liber pentru încercări, idei și cinema în formare.
                    </p>
                  </div>
                  <div className="flex items-end w-full">
                    <ArrowActionIcon className="text-white w-[22px] lg:w-8" />
                  </div>
                </Link>
                <Link
                  href={ROUTES.festival.docshort}
                  className="group flex-1 flex flex-col gap-[20px] items-start p-[24px] lg:p-[48px] min-w-0 hover:opacity-95 transition-opacity lg:h-[260px]"
                  style={{ backgroundColor: "#565252" }}
                >
                  <div className="flex flex-col gap-[12px] text-white w-full flex-1">
                    <h3 className="font-heading font-bold text-[24px] lg:text-[40px] leading-[1.2]">
                      DocShort
                    </h3>
                    <p className="font-body text-[14px] lg:text-[16px] leading-[1.5]">
                      Frânturi de realitate care să te țină pe gânduri.
                    </p>
                  </div>
                  <div className="flex items-end w-full">
                    <ArrowActionIcon className="text-white w-[22px] lg:w-8" />
                  </div>
                </Link>
              </div>

              {/* "Toate filmele" — desktop only: fills remaining left-column height */}
              <div className="hidden lg:flex lg:flex-1">
                <Link
                  href={ROUTES.festival.program}
                  className="group border-[1.5px] border-af-dark flex items-center overflow-hidden hover:bg-af-light-gray transition-colors w-full"
                >
                  <div className="flex gap-[10px] items-center p-[24px] lg:px-[48px] w-full">
                    <span className="font-heading font-bold text-[24px] leading-[1.4] text-af-dark whitespace-nowrap">
                      Toate filmele
                    </span>
                    <div className="flex flex-1 flex-col items-end justify-center min-w-0">
                      <ArrowActionIcon className="text-af-dark w-[22px] lg:w-8" />
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            {/* ── RIGHT column: Central+Est + Voci emergente ── */}
            <div className="flex flex-col gap-[24px] lg:gap-[32px] lg:flex-1 lg:h-full">

              {/* Competiția Central și Est-Europeană */}
              <Link
                href={`${ROUTES.festival.competition}?tab=est`}
                className="group flex flex-col gap-[20px] items-start p-[24px] lg:p-[48px] hover:opacity-95 transition-opacity lg:h-[320px]"
                style={{ backgroundColor: "#1E90FF" }}
              >
                <div className="flex flex-col gap-[12px] text-white w-full">
                  <h3 className="font-heading font-bold text-[32px] lg:text-[40px] leading-[1.2]">
                    Competiția Central și Est-Europeană
                  </h3>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5]">
                    Filme care surprind realități din regiune, cu sinceritate și curaj.
                  </p>
                </div>
                <div className="flex items-end flex-1 w-full">
                  <ArrowActionIcon className="text-white w-[22px] lg:w-8" />
                </div>
              </Link>

              {/* Voci emergente */}
              <Link
                href={`${ROUTES.festival.competition}?tab=voci`}
                className="group flex flex-col gap-[20px] items-start p-[24px] lg:p-[48px] hover:opacity-95 transition-opacity lg:h-[320px]"
                style={{ backgroundColor: "#FF9819" }}
              >
                <div className="flex flex-col gap-[12px] text-white w-full">
                  <h3 className="font-heading font-bold text-[32px] lg:text-[40px] leading-[1.2]">
                    Voci emergente ale Filmului Documentar
                  </h3>
                  <p className="font-body text-[14px] lg:text-[16px] leading-[1.5]">
                    Cineaști aflați la început de drum, cu stiluri proaspete și povești care merită
                    descoperite.
                  </p>
                </div>
                <div className="flex items-end flex-1 w-full">
                  <ArrowActionIcon className="text-white w-[22px] lg:w-8" />
                </div>
              </Link>
            </div>
          </div>

          {/* "Toate filmele" — mobile/tablet only: after both columns */}
          <Link
            href={ROUTES.festival.program}
            className="group lg:hidden border-[1.5px] border-af-dark flex items-center overflow-hidden hover:bg-af-light-gray transition-colors"
          >
            <div className="flex gap-[10px] items-center p-[24px] w-full">
              <span className="font-heading font-bold text-[24px] leading-[1.4] text-af-dark whitespace-nowrap">
                Toate filmele
              </span>
              <div className="flex flex-1 flex-col items-end justify-center min-w-0">
                <ArrowActionIcon className="text-af-dark w-[22px]" />
              </div>
            </div>
          </Link>

          {/* "Vezi tot programul" */}
          <ProgramCalendarBar />

        </div>
      </div>
    </section>
  );
}

/**
 * Parteneri + Juriu utility cards
 *
 * Figma mobile (157229:42731–42747):
 *   White bg, pt-[24px] pb-[30px] px-[20px]
 *   Both cards STACKED VERTICALLY (flex-col gap-[24px]), full-width
 *   "Partenerii ediției 2025": bg-[#f4f2f2], p-[24px], title 24px + ArrowRightIcon flex-end
 *   "Juriu": border-[1.5px] border-[#231f20], p-[24px], title 24px + ArrowRightIcon flex-end
 */
function ParteneriJuriuSection() {
  return (
    <section className="bg-white">
      <div className="max-w-[1440px] mx-auto px-5 pt-[24px] pb-[30px] lg:px-[64px] lg:pt-[64px] lg:pb-[64px]">
        {/* Mobile: stacked; Desktop: side-by-side (each ~640px, gap-[32px]) */}
        <div className="flex flex-col gap-[24px] lg:flex-row lg:gap-[32px]">

          {/* Partenerii ediției 2025 */}
          <Link
            href={ROUTES.festival.partners}
            className="group bg-af-light-gray flex items-center overflow-hidden hover:bg-[#eae8e8] transition-colors lg:flex-1 h-[82px]"
          >
            <div className="flex gap-[24px] items-center px-[24px] w-full">
              <span className="font-heading font-bold text-[24px] leading-[1.4] text-af-dark whitespace-nowrap">
                Partenerii ediției 2025
              </span>
              <div className="flex flex-[1_0_0] flex-col items-end justify-center min-w-0">
                <ArrowActionIcon className="text-af-dark w-[22px]" />
              </div>
            </div>
          </Link>

          {/* Juriu */}
          <Link
            href={ROUTES.festival.jury}
            className="group border-[1.5px] border-af-dark flex items-center overflow-hidden hover:bg-af-light-gray transition-colors lg:flex-1 h-[82px]"
          >
            <div className="flex gap-[24px] items-center px-[24px] w-full">
              <span className="font-heading font-bold text-[24px] leading-[1.4] text-af-dark whitespace-nowrap">
                Juriu
              </span>
              <div className="flex flex-[1_0_0] flex-col items-end justify-center min-w-0">
                <ArrowActionIcon className="text-af-dark w-[22px]" />
              </div>
            </div>
          </Link>

        </div>
      </div>
    </section>
  );
}
