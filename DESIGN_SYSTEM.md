# Astra Film Festival 2025 — Design System Rules

> **Figma source of truth:** file key `TmIeJ7MmuLwQtCAb8q49oy`  
> Used by Claude Code + Figma MCP to generate pixel-perfect components.

---

## 1. Token Definitions

All design tokens live in `src/styles/globals.css` inside a Tailwind v4 `@theme` block.
They are available as Tailwind utility classes **and** as CSS custom properties.

### Colors

| Token | Tailwind class | Hex | Usage |
|-------|---------------|-----|-------|
| `--color-aff-red` | `bg-aff-red` / `text-aff-red` | `#D22729` | AFF brand, CTAs, tags, donation |
| `--color-afj-orange` | `bg-afj-orange` / `text-afj-orange` | `#FF9819` | AFJ brand |
| `--color-af-dark` | `bg-af-dark` / `text-af-dark` | `#231F20` | Primary text, AF logo background |
| `--color-af-white` | `bg-af-white` / `text-af-white` | `#FFFFFF` | Page background |
| `--color-af-light-gray` | `bg-af-light-gray` | `#F4F2F2` | Newsletter section background |
| `--color-af-text-muted` | `text-af-text-muted` | `rgba(0,0,0,0.6)` | Placeholder / muted text |

**Never hard-code hex values in components.** Always use the Tailwind token class.

### Typography

Three font families loaded via `next/font/google` in `src/app/layout.tsx`:

| CSS var | Tailwind class | Family | Usage |
|---------|---------------|--------|-------|
| `--font-heading` | `font-heading` | Barlow Semi Condensed | All headings, section titles, UI labels |
| `--font-body` | `font-body` | Barlow | Body text, buttons, links, captions |
| `--font-meta` | `font-meta` | Roboto | Event meta (date, time, venue) |

#### Pre-built typography utility classes (in globals.css)

```css
.text-h1    { font-heading bold 40px / 1.2 }
.text-h2    { font-heading bold 30px / 1.4 }
.text-h3    { font-heading bold 24px / 1.4 }
.text-body  { font-body regular 16px / 1.5 }
.text-body-lg { font-body regular 18px / 1.5 }
.text-link  { font-body semibold 16px / 1.5 }
.text-small { font-body semibold 14px / 1.5 }
.text-caption { font-body regular 12px / 1.5 }
.text-meta  { font-meta regular 14px / 1.5 }
```

### Spacing

```
xs → 4px    sm → 8px    md → 16px
lg → 24px   xl → 32px   2xl → 48px   3xl → 64px
```

Use Tailwind's built-in spacing scale (multiples of 4px) for anything not in this set.
For Figma-exact pixel values use arbitrary values: `p-[14px]`, `gap-[36px]`, etc.

### Breakpoints

| Name | Value | Notes |
|------|-------|-------|
| `sm` | 375px | Mobile baseline |
| `md` | 768px | Tablet / mobile→desktop transition |
| `lg` | 1024px | Desktop nav links appear |
| `xl` | 1440px | Figma desktop canvas width |

Pattern: **mobile-first** — base styles for mobile, `md:` / `lg:` for desktop overrides.

---

## 2. Layout System

### Container

```tsx
// src/components/layout/Container.tsx
<Container>          // 20px mobile padding / 64px desktop padding, max-w-[1440px]
<Container fluid>    // full-bleed, no max-width
<Container as="section">  // renders as <section>
```

Figma frame reference: `x=64, width=1312` (desktop) / `x=20, width=335` (mobile).

### Layout constants (`src/lib/constants.ts → LAYOUT`)

```ts
container.maxWidth = 1312      // content area inside 1440px viewport
container.paddingDesktop = 64
container.paddingMobile = 20
grid.gapDesktop = 32           // card grid gap desktop
grid.gapMobile = 16            // card grid gap mobile
navbar.desktop.height = 82
navbar.mobile.height = 64
```

---

## 3. Component Library

All components are under `src/components/`. No third-party UI library.

### Atoms — `src/components/ui/`

| Component | File | Key props |
|-----------|------|-----------|
| `Button` | `Button.tsx` | `variant` (primary/secondary/outline/text/ghost), `size` (sm/md/lg), `href` |
| `Tag` | `Tag.tsx` | `color` (Tailwind bg class, default `bg-aff-red`) |
| `Input` | `Input.tsx` | standard HTML input wrapper |
| `Divider` | `Divider.tsx` | horizontal rule |
| `SectionTitle` | `SectionTitle.tsx` | section heading with optional link |

#### Button variants
```tsx
<Button variant="primary">   // bg-aff-red, white text, 1.5px border
<Button variant="secondary"> // bg-af-dark, white text
<Button variant="outline">   // transparent, 1.5px border-current
<Button variant="text">      // underlined link style
<Button variant="ghost">     // transparent, no border
```

### Brand Logos — `src/components/brand/`

All logos render real SVG paths extracted from Figma. Color is baked in (white fill).

#### LogoAF
```tsx
<LogoAF size="default" />   // 82×31px (desktop full)
<LogoAF size="mobile" />    // larger variant for home state
```

#### LogoAFF
```tsx
<LogoAFF size="navbar" />   // 40×16px — mobile compact inactive band
<LogoAFF size="compact" />  // 76×30px — desktop compact band (116px block)
<LogoAFF size="full" />     // 132×52px — expanded AFF band
<LogoAFF size="hero" />     // 248×97px — AFF landing page hero
<LogoAFF size="hero-sm" />  // 183×72px — AFF hero mobile
```

#### LogoAFJ
```tsx
<LogoAFJ size="navbar" />   // 40×16px — mobile compact inactive band
<LogoAFJ size="compact" />  // 76×30px — desktop compact band
<LogoAFJ size="full" />     // 132×52px — expanded AFJ band
<LogoAFJ size="hero" />     // 188×74px — AFJ landing page hero
```

### Navigation — `src/components/navigation/`

| Component | Description |
|-----------|-------------|
| `Navbar` | Sticky top bar — AF dark + AFF red + AFJ orange + burger. Active brand expands to `flex-1`. |
| `BurgerMenu` | Full-screen overlay menu |
| `Breadcrumbs` | Page breadcrumb trail |
| `Pagination` | Page navigation |

**Navbar active-band logic** (driven by `usePathname()`):
- `/festival/**`, `/program/**`, `/sectiuni/**`, `/film/**`, `/competitie/**`, `/bilete`, etc. → AFF expanded
- `/junior/**`, `/afj/**` → AFJ expanded
- `/` (home) → AF dark expanded (flex-1)

### Cards — `src/components/cards/`

| Component | Figma usage |
|-----------|-------------|
| `FilmCard` | 4-col desktop / 2-col mobile film grid |
| `NewsCard` | News/blog list |
| `ArchiveCard` | 6-col desktop / 3-col mobile archive grid |

### Layout — `src/components/layout/`

| Component | Description |
|-----------|-------------|
| `Container` | Max-width wrapper with brand padding |
| `PageWrapper` | Full page shell (Navbar + content + Footer) |

---

## 4. Icon System

Two categories of icons, both exported from `src/components/ui/icons/index.tsx`.

### Inline SVG icons (color via `currentColor`)

Use these when you need to control color via Tailwind's `text-*` on the parent:

```tsx
import { ArrowRightIcon, ArrowActionIcon, MenuIcon, CloseIcon, GridIcon } from "@/components/ui/icons";

<ArrowRightIcon size={17} className="text-aff-red" />
<ArrowActionIcon className="text-white" />
<MenuIcon size={30} />
<CloseIcon size={30} />
```

### Image-based icons (`<img>` tags, color baked in)

For social, utility, and UI icons where color is fixed:

```tsx
import { FacebookIcon, InstagramIcon, TikTokIcon, YouTubeIcon, LinkedInIcon,
         XTwitterIcon, GoogleIcon, LinkAltIcon, ChevronRightIcon, ChevronDownIcon,
         CaretDownIcon, CloseXIcon, CalendarViewIcon, ListViewIcon,
         TicketIcon, CartIcon, StoreIcon, CalendarIcon, CalendarAltIcon,
         MapIcon, EnvelopeIcon, PhoneIcon, MessageIcon, TrashIcon, MoneyIcon }
  from "@/components/ui/icons";
```

SVG source files: `public/images/icons/*.svg`

**Naming convention:** `{descriptor}-icon.svg` → `{Descriptor}Icon` React component.

### Figma SVG paths (extracted paths for complex brand graphics)

Raw path data lives in `src/lib/svg-paths/`:
- `svg-navbar.ts` — Navbar logo paths (AFF, AFJ wordmarks at navbar scale)
- `svg-hero-footer.ts` — Hero/footer logo paths at large scale
- `svg-icons.ts` — Burger menu and misc icon paths

These are used **only** inside the `Logo*` brand components and should not be used directly in page code.

---

## 5. Styling Approach

**Framework:** Tailwind CSS v4 (config via `@theme` in `globals.css`, no `tailwind.config.js`)

### Rules

1. **Use Tailwind utility classes first.** Only write custom CSS when a utility doesn't exist.
2. **Arbitrary values** for Figma-exact pixels: `p-[14px]`, `text-[36px]`, `h-[401px]`.
3. **Mobile-first** responsive: base = mobile, `md:` = 768px+, `lg:` = 1024px+.
4. **`cn()` utility** for conditional class merging (from `src/lib/utils.ts`):
   ```ts
   import { cn } from "@/lib/utils";
   className={cn("base-class", condition && "conditional-class", className)}
   ```
5. **Card border standard:** `border-[1.5px] border-af-dark` (matches `--card-border` CSS var).
6. **Transition standard:** `transition-colors` for background/color changes, `transition-opacity` for opacity hovers.
7. **Font weight:** Use named weights — `font-normal` (400), `font-semibold` (600), `font-bold` (700).

### Responsive pattern

```tsx
// Figma: mobile-first
<div className="px-5 md:px-16">          // 20px mobile / 64px desktop
<div className="text-[36px] lg:text-[70px]">  // mobile 36 / desktop 70
<div className="grid grid-cols-2 lg:grid-cols-4">  // 2-col → 4-col
<div className="h-[211px] lg:h-[401px]"> // card image heights
```

---

## 6. Asset Management

### Images

- Stored in `public/images/` — served as static assets
- Subdirectories: `icons/`, `logos/`, `placeholders/`
- In components: use Next.js `<Image>` with `fill` + `object-cover` for responsive images:
  ```tsx
  import Image from "next/image";
  <div className="relative w-full h-[211px] overflow-hidden">
    <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
  </div>
  ```
- Placeholder images: `public/images/placeholders/` — use during development

### Fonts

Loaded via `next/font/google` in `src/app/layout.tsx` — no manual `@font-face` needed.
CSS variables injected automatically: `--font-barlow`, `--font-barlow-semi-condensed`, `--font-roboto`.

---

## 7. Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout — fonts, providers, metadata
│   ├── page.tsx            # Homepage
│   ├── festival/           # AFF Festival pages (/festival/**)
│   └── junior/             # AFJ pages (/junior/**)
├── components/
│   ├── ui/                 # Atoms: Button, Tag, Input, Divider, SectionTitle, Icons
│   ├── brand/              # LogoAF, LogoAFF, LogoAFJ
│   ├── cards/              # FilmCard, NewsCard, ArchiveCard
│   ├── navigation/         # Navbar, BurgerMenu, Breadcrumbs, Pagination
│   ├── sections/           # Page sections (HeroSection, etc.)
│   └── layout/             # Container, PageWrapper
├── styles/
│   └── globals.css         # Tailwind v4 @theme tokens + typography utilities
├── lib/
│   ├── types/index.ts      # TypeScript interfaces (Film, Event, NewsArticle, etc.)
│   ├── constants.ts        # ROUTES, LAYOUT, BRANDS, SOCIAL_LINKS
│   ├── utils.ts            # cn(), formatDate(), slugify()
│   └── svg-paths/          # Raw SVG path data extracted from Figma
├── hooks/
│   ├── useMediaQuery.ts    # Responsive breakpoint detection
│   └── useScrollDirection.ts
└── context/
    ├── NavigationContext.tsx  # isBurgerOpen, toggleBurger, active brand
    └── FestivalContext.tsx    # phase: "prefestival" | "live"
```

---

## 8. Figma → Code Workflow

### Fetching design context

```
get_design_context(fileKey="TmIeJ7MmuLwQtCAb8q49oy", nodeId="NODE_ID",
  clientFrameworks="react,nextjs", clientLanguages="typescript,html,css")
```

### Figma Pages & key node IDs

| Page | Node ID |
|------|---------|
| Components (navbar, burger, daypass) | `157229:23112` |
| UI AFF Prefestival | `157180:23011` |
| UI AFF Festival Live | `157229:23503` |
| UI AFJ | `157229:23504` |
| Eventbook Ticketing | `157229:66910` |

| Component | Node ID |
|-----------|---------|
| Desktop Navbar variants | `154529:13059` |
| Mobile Navbar Variant2 (AFF) | `154689:18380` |
| Desktop Burger Menu | `157229:23117` |
| Mobile Burger Menu | `157229:23268` |
| Footer (desktop HP instance) | `153688:8640` |

### Adaptation rules when translating Figma → code

1. **Replace Figma colors** with Tailwind token classes (e.g. `#D22729` → `bg-aff-red`).
2. **Replace Figma fonts** with `font-heading` / `font-body` / `font-meta`.
3. **Use `<Image>` from Next.js** instead of `<img>` for content images.
4. **Use `<Link>` from Next.js** instead of `<a>` for internal navigation.
5. **Use `cn()`** for conditional class merging.
6. **Preserve exact pixel values** from Figma for sizes, gaps, and padding using arbitrary Tailwind values.
7. **Never import from `@/lib/svg-paths/` directly** in page/section code — use the `Logo*` components instead.
8. **Brand color swap:** when a Figma component appears in both AFF (red) and AFJ (orange) contexts, accept a `brand` prop and swap `bg-aff-red` ↔ `bg-afj-orange`.

---

## 9. TypeScript Types (`src/lib/types/index.ts`)

Key interfaces:

```ts
Film          // slug, title, director, country, year, duration, synopsis, posterUrl, ...
Event         // slug, title, type, date, time, venue, filmSlug?, ...
NewsArticle   // slug, title, excerpt, content, publishedAt, imageUrl, tags, ...
TeamMember    // name, role, imageUrl, bio?
CalendarEntry // date, events: Event[]
DayPass       // id, name, price, description, validDays
```

---

## 10. Context Providers

### NavigationContext

```tsx
const { isBurgerOpen, toggleBurger } = useNavigation();
```

### FestivalContext

```tsx
const { phase } = useFestival(); // "prefestival" | "live"
// Use to conditionally render pre-festival vs live content
```
