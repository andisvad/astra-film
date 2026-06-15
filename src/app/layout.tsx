import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Semi_Condensed, Roboto } from "next/font/google";
import { NavigationProvider } from "@/context/NavigationContext";
import { FestivalProvider } from "@/context/FestivalContext";
import { PhaseSwitcher } from "@/components/ui";
import "@/styles/globals.css";

const barlow = Barlow({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowSemiCondensed = Barlow_Semi_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  variable: "--font-barlow-semi-condensed",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Astra Film Festival 2025",
    template: "%s | Astra Film Festival 2025",
  },
  description:
    "Festivalul Internațional de Film Documentar Astra Film, Sibiu, România. 19-26 Octombrie 2025.",
  keywords: [
    "Astra Film Festival",
    "film documentar",
    "Sibiu",
    "festival",
    "2025",
    "documentary film",
  ],
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: "Astra Film Festival",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#D22729",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro" className={`${barlow.variable} ${barlowSemiCondensed.variable} ${roboto.variable}`}>
      <body className="min-h-screen bg-af-white text-af-dark antialiased overflow-x-hidden">
        <FestivalProvider>
          <NavigationProvider initialBrand="af" initialVariant="af-v0">
            {children}
            <PhaseSwitcher />
          </NavigationProvider>
        </FestivalProvider>
      </body>
    </html>
  );
}
