"use client";

/**
 * Design System Viewer — /design-system
 *
 * Live catalog of all tokens, icons and components used across the AFF 2025 site.
 * Development only — not linked from any public page.
 *
 * Sections:
 *  1. Colors
 *  2. Typography
 *  3. Icons
 *  4. Components (Button, Tag, Input, Divider, SectionTitle)
 */

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { Input } from "@/components/ui/Input";
import { Divider } from "@/components/ui/Divider";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Icon } from "@/components/ui/icons";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  YouTubeIcon,
  LinkedInIcon,
  XTwitterIcon,
  GoogleIcon,
} from "@/components/ui/icons";

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-6 border-b border-af-dark/10 pb-12">
      <h2 className="font-heading font-bold text-[32px] leading-none text-af-dark pt-10">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-meta text-[11px] text-af-dark/50 mt-1 text-center">{children}</p>
  );
}

/* ─────────────────────────────────────────────
   1. Colors
───────────────────────────────────────────── */

const COLORS = [
  { name: "aff-red",      hex: "#D22729", label: "AFF Red",      bg: "bg-aff-red",      usage: "CTAs, tags, brand AFF" },
  { name: "afj-orange",   hex: "#FF9819", label: "AFJ Orange",   bg: "bg-afj-orange",   usage: "Brand AFJ" },
  { name: "af-dark",      hex: "#231F20", label: "AF Dark",      bg: "bg-af-dark",      usage: "Text, navbar, backgrounds" },
  { name: "af-white",     hex: "#FFFFFF", label: "AF White",     bg: "bg-af-white",     usage: "Page background", border: true },
  { name: "af-light-gray",hex: "#F4F2F2", label: "Light Gray",  bg: "bg-af-light-gray",usage: "Newsletter bg, card hover" },
  { name: "af-text-muted",hex: "rgba(0,0,0,0.6)", label: "Muted", bg: "",            usage: "Placeholder / muted text" },
];

function ColorsSection() {
  return (
    <Section title="Colors">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {COLORS.map((c) => (
          <div key={c.name} className="flex flex-col gap-2">
            <div
              className={`h-20 rounded-sm ${c.bg} ${c.border ? "border border-af-dark/10" : ""}`}
              style={c.bg === "" ? { backgroundColor: c.hex } : undefined}
            />
            <div>
              <p className="font-body font-semibold text-[13px] text-af-dark">{c.label}</p>
              <p className="font-meta text-[11px] text-af-dark/50">{c.hex}</p>
              <p className="font-meta text-[11px] text-af-dark/40 mt-0.5">{c.usage}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   2. Typography
───────────────────────────────────────────── */

const TYPE_SCALE = [
  { cls: "text-h1",      label: "H1 — Barlow SC Bold 40px / 1.2",    sample: "Festival de Film" },
  { cls: "text-h2",      label: "H2 — Barlow SC Bold 30px / 1.4",    sample: "Secțiuni competitive" },
  { cls: "text-h3",      label: "H3 — Barlow SC Bold 24px / 1.4",    sample: "DocTalks & Events" },
  { cls: "text-body-lg", label: "Body LG — Barlow 18px / 1.5",       sample: "Un film care schimbă perspective." },
  { cls: "text-body",    label: "Body — Barlow 16px / 1.5",          sample: "Astra Film Festival 2025, Sibiu." },
  { cls: "text-link",    label: "Link — Barlow SemiBold 16px / 1.5", sample: "Vezi toate filmele →" },
  { cls: "text-small",   label: "Small — Barlow SemiBold 14px / 1.5",sample: "Competiția România" },
  { cls: "text-caption", label: "Caption — Barlow 12px / 1.5",       sample: "19–26 octombrie 2025, Sibiu" },
  { cls: "text-meta",    label: "Meta — Roboto 14px / 1.5",          sample: "09:30 · Sala Thalia · 87 min" },
];

function TypographySection() {
  return (
    <Section title="Typography">
      <div className="flex flex-col gap-5">
        {TYPE_SCALE.map((t) => (
          <div key={t.cls} className="flex flex-col gap-1 border-b border-af-dark/5 pb-5">
            <p className="font-meta text-[11px] text-af-dark/40 uppercase tracking-wide">{t.label}</p>
            <p className={`${t.cls} text-af-dark`}>{t.sample}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   3. Icons — Material Symbols Sharp
───────────────────────────────────────────── */

type IconEntry = { name: string; symbol: string };

const ICONS_NAV: IconEntry[] = [
  { name: "arrow_forward",   symbol: "arrow_forward" },
  { name: "play_arrow",      symbol: "play_arrow" },
  { name: "menu",            symbol: "menu" },
  { name: "close",           symbol: "close" },
  { name: "chevron_right",   symbol: "chevron_right" },
  { name: "expand_more",     symbol: "expand_more" },
  { name: "arrow_drop_down", symbol: "arrow_drop_down" },
  { name: "filter_list",     symbol: "filter_list" },
];

const ICONS_PROGRAM: IconEntry[] = [
  { name: "grid_view",           symbol: "grid_view" },
  { name: "view_list",           symbol: "view_list" },
  { name: "confirmation_number", symbol: "confirmation_number" },
  { name: "shopping_cart",       symbol: "shopping_cart" },
  { name: "storefront",          symbol: "storefront" },
  { name: "calendar_today",      symbol: "calendar_today" },
  { name: "calendar_month",      symbol: "calendar_month" },
];

const ICONS_CONTACT: IconEntry[] = [
  { name: "location_on", symbol: "location_on" },
  { name: "mail",        symbol: "mail" },
  { name: "phone",       symbol: "phone" },
  { name: "chat",        symbol: "chat" },
  { name: "delete",      symbol: "delete" },
  { name: "payments",    symbol: "payments" },
  { name: "open_in_new", symbol: "open_in_new" },
];

const ICONS_SOCIAL = [
  { name: "Facebook",   component: <FacebookIcon size={24} /> },
  { name: "Instagram",  component: <InstagramIcon size={24} /> },
  { name: "TikTok",     component: <TikTokIcon size={24} /> },
  { name: "YouTube",    component: <YouTubeIcon size={24} /> },
  { name: "LinkedIn",   component: <LinkedInIcon size={24} /> },
  { name: "X/Twitter",  component: <XTwitterIcon size={24} /> },
  { name: "Google",     component: <GoogleIcon size={24} /> },
];

function IconGrid({ icons, dark, weight = 400 }: { icons: IconEntry[]; dark?: boolean; weight?: 100|200|300|400|500|600|700 }) {
  return (
    <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
      {icons.map((icon) => (
        <div key={icon.name} className="flex flex-col items-center gap-2">
          <div className={`w-14 h-14 flex items-center justify-center ${dark ? "bg-af-dark text-white" : "bg-af-light-gray text-af-dark"}`}>
            <Icon name={icon.symbol} size={24} weight={weight} />
          </div>
          <p className="font-meta text-[9px] text-af-dark/50 text-center leading-tight break-all">
            {icon.name}
          </p>
        </div>
      ))}
    </div>
  );
}

function IconsSection() {
  const [darkBg, setDarkBg] = useState(false);
  const [weight, setWeight] = useState<100|200|300|400|500|600|700>(400);
  const [fill, setFill] = useState<0|1>(0);

  return (
    <Section title="Icons">

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="font-meta text-[11px] text-af-dark/50">Background:</span>
          {[false, true].map((d) => (
            <button key={String(d)} onClick={() => setDarkBg(d)}
              className={`px-3 py-1.5 text-[12px] font-body border ${!d === !darkBg && d === darkBg ? "" : ""} ${darkBg === d ? "bg-af-dark text-white" : "bg-white text-af-dark border-af-dark/20"}`}>
              {d ? "Dark" : "Light"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="font-meta text-[11px] text-af-dark/50">Weight:</span>
          {([300, 400, 500, 600, 700] as const).map((w) => (
            <button key={w} onClick={() => setWeight(w)}
              className={`px-3 py-1.5 text-[12px] font-body border ${weight === w ? "bg-af-dark text-white" : "bg-white text-af-dark border-af-dark/20"}`}>
              {w}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="font-meta text-[11px] text-af-dark/50">Fill:</span>
          {([0, 1] as const).map((f) => (
            <button key={f} onClick={() => setFill(f)}
              className={`px-3 py-1.5 text-[12px] font-body border ${fill === f ? "bg-af-dark text-white" : "bg-white text-af-dark border-af-dark/20"}`}>
              {f === 0 ? "Outline" : "Filled"}
            </button>
          ))}
        </div>
      </div>

      {/* Icon grids */}
      <div className="flex flex-col gap-8">
        <div>
          <p className="font-body font-semibold text-[13px] text-af-dark/60 mb-3 uppercase tracking-wide">Navigation & Actions</p>
          <IconGrid icons={ICONS_NAV} dark={darkBg} weight={weight} />
        </div>
        <div>
          <p className="font-body font-semibold text-[13px] text-af-dark/60 mb-3 uppercase tracking-wide">Program & Ticketing</p>
          <IconGrid icons={ICONS_PROGRAM} dark={darkBg} weight={weight} />
        </div>
        <div>
          <p className="font-body font-semibold text-[13px] text-af-dark/60 mb-3 uppercase tracking-wide">Contact & Utility</p>
          <IconGrid icons={ICONS_CONTACT} dark={darkBg} weight={weight} />
        </div>
        <div>
          <p className="font-body font-semibold text-[13px] text-af-dark/60 mb-3 uppercase tracking-wide">Social (brand logos — img)</p>
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {ICONS_SOCIAL.map((icon) => (
              <div key={icon.name} className="flex flex-col items-center gap-2">
                <div className={`w-14 h-14 flex items-center justify-center ${darkBg ? "bg-af-dark" : "bg-af-light-gray"}`}>
                  {icon.component}
                </div>
                <p className="font-meta text-[9px] text-af-dark/50 text-center">{icon.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Usage */}
      <div className="bg-af-light-gray p-6">
        <p className="font-body font-semibold text-[13px] text-af-dark mb-2">Cum să folosești iconurile</p>
        <pre className="font-meta text-[12px] text-af-dark/70 leading-relaxed whitespace-pre-wrap">{`import { Icon } from "@/components/ui/icons";

// Simplu
<Icon name="arrow_forward" />

// Cu weight și dimensiune (AFF default: weight=500)
<Icon name="arrow_forward" weight={500} size={20} />

// Filled variant
<Icon name="play_arrow" fill={1} className="text-white" />

// Culoare via Tailwind (currentColor)
<Icon name="calendar_month" className="text-aff-red" />

// Named exports (backward compat)
import { ArrowRightIcon } from "@/components/ui/icons";
<ArrowRightIcon size={20} className="text-af-dark" />`}</pre>
      </div>
    </Section>
  );
}

/* ─────────────────────────────────────────────
   4. Components
───────────────────────────────────────────── */

function ComponentsSection() {
  return (
    <Section title="Components">

      {/* Button */}
      <div className="flex flex-col gap-4">
        <p className="font-body font-semibold text-[13px] text-af-dark/60 uppercase tracking-wide">Button</p>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex flex-col items-center gap-1">
            <Button variant="primary">Primary</Button>
            <Label>primary</Label>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Button variant="secondary">Secondary</Button>
            <Label>secondary</Label>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Button variant="outline">Outline</Button>
            <Label>outline</Label>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Button variant="text">Text link</Button>
            <Label>text</Label>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Button variant="ghost">Ghost</Button>
            <Label>ghost</Label>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex flex-col items-center gap-1">
            <Button variant="primary" size="sm">Small</Button>
            <Label>size=sm</Label>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Button variant="primary" size="md">Medium</Button>
            <Label>size=md (default)</Label>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Button variant="primary" size="lg">Large</Button>
            <Label>size=lg</Label>
          </div>
        </div>
      </div>

      <Divider />

      {/* Tag */}
      <div className="flex flex-col gap-4">
        <p className="font-body font-semibold text-[13px] text-af-dark/60 uppercase tracking-wide">Tag</p>
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex flex-col items-center gap-1">
            <Tag>Documentar</Tag>
            <Label>default (red)</Label>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Tag color="bg-af-dark">Competiție</Tag>
            <Label>color=bg-af-dark</Label>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Tag color="bg-afj-orange">AFJ</Tag>
            <Label>color=bg-afj-orange</Label>
          </div>
        </div>
      </div>

      <Divider />

      {/* Input */}
      <div className="flex flex-col gap-4">
        <p className="font-body font-semibold text-[13px] text-af-dark/60 uppercase tracking-wide">Input</p>
        <div className="flex flex-col gap-3 max-w-[400px]">
          <Input placeholder="Introdu adresa de email" />
          <Input placeholder="Cu săgeată" showArrow />
        </div>
      </div>

      <Divider />

      {/* SectionTitle */}
      <div className="flex flex-col gap-4">
        <p className="font-body font-semibold text-[13px] text-af-dark/60 uppercase tracking-wide">SectionTitle</p>
        <SectionTitle
          title="Știri"
          linkText="Vezi toate știrile"
          linkHref="#"
        />
        <SectionTitle
          title="Program"
          linkText="Deschide calendarul"
          linkHref="#"
        />
      </div>

      <Divider />

      {/* Divider */}
      <div className="flex flex-col gap-4">
        <p className="font-body font-semibold text-[13px] text-af-dark/60 uppercase tracking-wide">Divider</p>
        <Divider />
        <Divider className="border-aff-red" />
        <Divider className="border-afj-orange" />
      </div>

    </Section>
  );
}

/* ─────────────────────────────────────────────
   Page
───────────────────────────────────────────── */

export default function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-af-dark text-white px-5 md:px-16 py-4 flex items-center justify-between">
        <div>
          <span className="font-heading font-bold text-[18px] leading-none">AFF 2025</span>
          <span className="font-body text-[13px] text-white/60 ml-3">Design System</span>
        </div>
        <nav className="hidden md:flex gap-6">
          {["Colors", "Typography", "Icons", "Components"].map((s) => (
            <a
              key={s}
              href={`#${s.toLowerCase()}`}
              className="font-body text-[13px] text-white/70 hover:text-white transition-colors"
            >
              {s}
            </a>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="max-w-[1312px] mx-auto px-5 md:px-16 pb-32 flex flex-col gap-0">
        <div id="colors"><ColorsSection /></div>
        <div id="typography"><TypographySection /></div>
        <div id="icons"><IconsSection /></div>
        <div id="components"><ComponentsSection /></div>
      </div>
    </div>
  );
}
