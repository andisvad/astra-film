# CLAUDE.md — Astra Film Festival 2025

> **Design System Rules** — see [`DESIGN_SYSTEM.md`](./DESIGN_SYSTEM.md) for the full token/component/styling reference used when translating Figma designs to code.

## Project Overview

This is the **Astra Film Festival 2025** website — a large-scale Next.js application covering ~96 screens across 5 Figma pages. The design source of truth is a Figma file:

- **Figma File**: `TmIeJ7MmuLwQtCAb8q49oy` (AFF-2025)
- **Figma MCP connector** should be used to fetch design details for any node.

## Figma Pages & Node IDs

| Page | Node ID | Content |
|------|---------|---------|
| Components | `157229:23112` | Global shared components (navbar variants, burger menu, daypass, list nav) |
| UI AFF Prefestival | `157180:23011` | 8 screens — pre-festival homepage, LP, archive, film list |
| UI AFF Festival Live | `157229:23503` | ~66 screens — full live festival site |
| UI AFJ | `157229:23504` | ~18 screens — Astra Film Junior sub-brand |
| Eventbook Ticketing | `157229:66910` | 4 screens — ticket booking & cart (React, custom styling) |

## Tech Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4** (config lives in `src/styles/globals.css` via `@theme`)
- **PostCSS** via `@tailwindcss/postcss`
- No additional UI libraries — everything is custom-built to match Figma

## Design System Tokens (from Figma)

### Colors
- `--color-aff-red: #D22729` — AFF brand, CTAs, tags, donation
- `--color-afj-orange: #FF9819` — AFJ brand
- `--color-af-dark: #231F20` — Primary text, AF logo background
- `--color-af-white: #FFFFFF` — Page background
- `--color-af-light-gray: #F4F2F2` — Newsletter section background
- `--color-af-text-muted: rgba(0,0,0,0.6)` — Placeholder text

### Typography (all Barlow family)
- H1: Barlow Semi Condensed Bold 40px / 1.2
- H2: Barlow Semi Condensed Bold 30px / 1.4
- H3: Barlow Semi Condensed Bold 24px / 1.4
- Body: Barlow Regular 16px / 1.5
- Body Large: Barlow Regular 18px / 1.5
- Link: Barlow SemiBold 16px / 1.5
- Small: Barlow SemiBold 14px / 1.5
- Caption: Barlow Regular 12px / 1.5
- Meta: Roboto Regular 14px / 1.5

### Layout Dimensions
- Desktop: 1440px viewport, 64px padding → 1312px content
- Mobile: 375px viewport, 20px padding → 335px content
- Navbar: 82px desktop / 64px mobile
- Grid gap: 32px desktop / 16px mobile

## Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (providers, fonts, metadata)
│   ├── page.tsx                # Homepage (currently design system preview)
│   ├── festival/               # AFF Festival routes
│   ├── junior/                 # AFJ routes
│   └── tickets/                # Eventbook integration routes
├── components/
│   ├── ui/                     # Atoms: Button, Tag, Input, Divider, SectionTitle, Icons
│   ├── brand/                  # LogoAF, LogoAFF, LogoAFJ
│   ├── cards/                  # (Sprint 3) FilmCard, NewsCard, etc.
│   ├── navigation/             # (Sprint 2) Navbar, BurgerMenu, Breadcrumbs
│   ├── sections/               # (Sprint 3+) HeroSection, GallerySection, etc.
│   └── layout/                 # Container, PageWrapper
├── layouts/                    # (Sprint 2+) DefaultLayout, FilmPageLayout, etc.
├── styles/
│   └── globals.css             # Tailwind v4 @theme + font-face + typography utilities
├── lib/
│   ├── types/index.ts          # All TypeScript interfaces
│   ├── constants.ts            # Routes, layout values, brand config
│   └── utils.ts                # cn(), formatDate(), slugify()
├── hooks/
│   ├── useMediaQuery.ts        # Responsive breakpoint detection
│   └── useScrollDirection.ts   # Navbar auto-hide
└── context/
    ├── NavigationContext.tsx    # Active brand, burger menu state
    └── FestivalContext.tsx      # Festival phase (prefestival/live)
```

## Build Progress — Implementation Sprints

### ✅ Sprint 1: Foundation & Design System (COMPLETE)
- [x] Project scaffolding (Next.js + TS + Tailwind v4)
- [x] All design tokens in globals.css
- [x] Font-face declarations (Barlow, Barlow Semi Condensed, Roboto)
- [x] TypeScript types (Film, Event, NewsArticle, TeamMember, CalendarEntry, DayPass, etc.)
- [x] Constants (routes, layout dimensions, brand config)
- [x] Utility functions (cn, formatDate, slugify)
- [x] Atoms: Button (5 variants), Tag, Input, Divider, SectionTitle
- [x] Icons: 10 SVG React components (arrows, social, menu, grid)
- [x] Brand: LogoAF, LogoAFF, LogoAFJ (placeholder SVGs — need Figma export)
- [x] Layout: Container, PageWrapper
- [x] Context: NavigationContext, FestivalContext
- [x] Hooks: useMediaQuery, useScrollDirection
- [x] Root layout with providers

### 🔲 Sprint 2: Shared Organisms (NEXT)
- [ ] **Navbar** — desktop (22 variants via props: brand + state) + mobile (7 variants)
  - Figma component node: `154529:13059` (UI-Navbar-AF-v0 with 22 symbol variants)
  - Desktop: 1440×82, Logo AF (82×82 dark) + Logo AFF (116px red) + Logo AFJ (116px orange) + nav links + Burger (82×82)
  - Mobile: 375×64, compact layout
- [ ] **BurgerMenu** — full-screen overlay
  - Desktop: `157229:23117` (UI-Burgermenu-AF-v2, 1440×871)
  - Mobile: `157229:23268` (UI-Burgermenu-AF-Mobile-v1, 375×2343)
  - Contains AFF/AFJ/AFD sections with submenu items
- [ ] **Footer** — newsletter + donation + links + credits
  - Figma instance: `Footer/3` (1440×777 desktop / 375×1458 mobile)
  - Sections: Newsletter form (light gray bg) + Donation card (red bg) + Logo/address/social + 2 link columns + Credits/legal
- [ ] **DefaultLayout** — wire Navbar + Footer + children
- [ ] **Breadcrumbs**, **Pagination** components

### 🔲 Sprint 3: Prefestival Pages (8 screens)
- [ ] HeroCard, InfoCard, NewsCard molecules
- [ ] HeroSection (complex asymmetric homepage grid)
- [ ] NewsBlogSection, GallerySection (horizontal scroll)
- [ ] FilmCard, ArchiveCard molecules
- [ ] FilmGridSection (4-col desktop / 2-col mobile), ArchiveGridSection (6/3 col)
- [ ] 4 pages: Homepage, Festival LP, Archive, Film List (× 2 breakpoints)

### 🔲 Sprint 4: Festival Live Core (~20 screens)
- [ ] FilmPageLayout (composable template with slots)
- [ ] MovieTitleSection, ScreeningsSection, RecommendationsSection
- [ ] 6 film page templates + 2 event page templates
- [ ] ProgramNav tabs + 7 program list pages

### 🔲 Sprint 5: Festival Live Content & Calendar (~22 screens)
- [ ] CalendarTableSection + CalendarListSection
- [ ] News, About, Contact, Partners, Media, Team, Jury, Awards
- [ ] Tickets + DaypassCard, Volunteers, Accreditation, DocStudentHub, DocTank
- [ ] AFF main LP + AF homepage

### 🔲 Sprint 6: AFJ + Eventbook (~22 screens)
- [ ] AFJ LP, calendars, film pages, tickets
- [ ] Eventbook film booking + cart/checkout pages

## Key Architecture Decisions

1. **Navbar is variant-driven**: Single `<Navbar>` component receives `brand` ("af"|"aff"|"afj") + `variant` props to select from 22 Figma variants. Route determines variant.

2. **Film page templates are composable**: Single `FilmPageLayout` with content slots (`heroSlot`, `aboutSlot`, `screeningsSlot`, `recommendationsSlot`). Each of the 6 film templates composes different slot combinations.

3. **Festival phase toggle**: `FestivalContext` provides `phase: "prefestival" | "live"`. Homepage and LP conditionally render different content.

4. **Brand theming**: Shared components (Footer, Navbar, FilmGrid, Calendar, Tickets) accept `brand` prop and swap colors accordingly. AFJ uses `#FF9819`, AFF uses `#D22729`.

5. **Logo SVGs are placeholders**: The LogoAF/AFF/AFJ components use text-based SVG placeholders. For production, export the exact vector paths from Figma using `get_design_context` on the logo nodes and replace the SVG contents.

## How to Fetch Figma Design Details

Use the Figma MCP connector with these patterns:

```
# Get metadata (structure/layout overview)
Figma:get_metadata(fileKey="TmIeJ7MmuLwQtCAb8q49oy", nodeId="NODE_ID")

# Get design context (code + screenshot + assets)
Figma:get_design_context(fileKey="TmIeJ7MmuLwQtCAb8q49oy", nodeId="NODE_ID", clientFrameworks="react,nextjs", clientLanguages="typescript,html,css")
```

Key node IDs for Sprint 2:
- Desktop Navbar variants: `154529:13059`
- Mobile Navbar variants: `154689:18379`
- Desktop Burger Menu: `157229:23117`
- Mobile Burger Menu: `157229:23268`
- Footer (instance in desktop HP): `153688:8640`

## Running the Project

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # Production build
```
