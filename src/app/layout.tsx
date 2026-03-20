import type { Metadata, Viewport } from "next";
import { NavigationProvider } from "@/context/NavigationContext";
import { FestivalProvider } from "@/context/FestivalContext";
import "@/styles/globals.css";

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
    <html lang="ro">
      <body className="min-h-screen bg-af-white text-af-dark antialiased">
        <FestivalProvider phase="prefestival">
          <NavigationProvider initialBrand="af" initialVariant="af-v0">
            {children}
          </NavigationProvider>
        </FestivalProvider>
      </body>
    </html>
  );
}
