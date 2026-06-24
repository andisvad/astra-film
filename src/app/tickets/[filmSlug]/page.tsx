"use client";

import { use, useState } from "react";
import Image from "next/image";
import { PageWrapper, Container } from "@/components/layout";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

/**
 * Eventbook Film Booking Page — Figma: AFF-filmpage-eventbook-desktop (1440x1299)
 *
 * Two-column layout on gray background:
 * Left: Film info (poster 200px + title + meta + synopsis)
 * Right: Booking panel (venue + date + price + quantity + add to cart)
 *
 * Footer shows "Ticketing powered by Eventbook"
 */
export default function FilmBookingPage({
  params,
}: {
  params: Promise<{ filmSlug: string }>;
}) {
  const { filmSlug } = use(params);
  const [quantity, setQuantity] = useState(1);

  return (
    <PageWrapper
      brand="aff"
      navLinks={[
        { label: "RO", href: "#" },
      ]}
    >
      <section className="bg-white">
        <Container className="pt-[60px] pb-16">
          <div className="flex flex-col md:flex-row gap-6 md:gap-0">
            {/* ═══ LEFT: Film Info ═══ */}
            <div className="flex flex-col md:flex-row bg-af-light-gray flex-1">
              {/* Top area: poster + meta */}
              <div className="flex flex-col">
                <div className="flex flex-col md:flex-row gap-8 md:gap-20 p-8 md:pt-16 md:px-16 md:pb-5">
                  {/* Poster */}
                  <div className="relative w-[160px] md:w-[200px] shrink-0 aspect-[3/4] overflow-hidden bg-af-dark/10">
                    <Image
                      src="https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80"
                      alt="Film poster"
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                  </div>

                  {/* Meta */}
                  <div className="flex flex-col gap-3 w-[304px]">
                    <h1 className="font-heading font-bold text-[36px] md:text-[48px] leading-[1.2] text-af-dark">
                      Tata
                    </h1>
                    <p className="text-body-lg text-af-dark">
                      Regizor: Lina Vdovii, Radu Ciorniciuc
                    </p>
                    <p className="text-body-lg text-af-dark">Durata: 1h 24m</p>
                    <p className="text-body-lg text-af-dark">
                      Tara: Romania, Germania, Tarile de Jos
                    </p>
                    <p className="text-body-lg text-af-dark">Anul: 2024</p>
                  </div>
                </div>

                {/* Synopsis */}
                <div className="px-8 md:px-16 pb-8 md:pb-16 pt-5">
                  <p className="text-body-lg text-af-dark max-w-full">
                    Cum e sa te implici ca jurnalista de investigatii sa ajuti pe
                    propriul tata sa scape si sa fie indreptatit pentru abuzurile
                    inimaginabile suferite ca muncitor migrant in Italia, in timp ce
                    te apasa tumultul de resentimente aduse din copilarie fata de el?
                  </p>
                </div>
              </div>
            </div>

            {/* ═══ RIGHT: Booking Panel ═══ */}
            <div className="bg-af-light-gray p-8 md:p-16 md:w-[480px] shrink-0 flex flex-col">
              <div className="flex flex-col gap-[30px] flex-1">
                {/* Venue */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[18px]">📍</span>
                    <span className="text-body-lg text-af-dark">Locatie</span>
                  </div>
                  <p className="font-heading font-bold text-[24px] leading-[1.3] text-af-dark">
                    Filarmonica de Stat Sibiu - Sala Thalia
                  </p>
                </div>

                {/* Date */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[18px]">📅</span>
                    <span className="text-body-lg text-af-dark">Data</span>
                  </div>
                  <p className="font-heading font-bold text-[24px] leading-[1.3] text-af-dark">
                    18:30 - Luni, 20 Octombrie 2025
                  </p>
                </div>

                {/* Price */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[18px]">💰</span>
                    <span className="text-body-lg text-af-dark">Pret</span>
                  </div>
                  <p className="font-heading font-bold text-[33px] leading-[1.3] text-aff-red">
                    25 lei (Bilet de intrare single)
                  </p>
                </div>

                {/* Quantity + Add to cart */}
                <div className="flex flex-col gap-[26px] pt-4">
                  <div className="flex gap-[44px] items-center">
                    {/* Quantity selector */}
                    <div className="flex items-center gap-[10px]">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="text-[24px] font-semibold text-af-dark w-[30px] text-center cursor-pointer hover:opacity-70"
                      >
                        -
                      </button>
                      <div className="border-[1.5px] border-af-dark flex items-center justify-center w-[68px] h-[54px] px-8 py-4">
                        <span className="font-body font-semibold text-[16px] text-af-dark">
                          {quantity}
                        </span>
                      </div>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="text-[24px] font-semibold text-af-dark w-[30px] text-right cursor-pointer hover:opacity-70"
                      >
                        +
                      </button>
                    </div>

                    {/* Add to cart button */}
                    <button className="flex-1 flex items-center justify-center gap-[10px] bg-aff-red h-[54px] px-5 py-3 cursor-pointer hover:bg-[#b82123] transition-colors">
                      <span className="text-[20px]">🛒</span>
                      <span className="font-body font-semibold text-[16px] text-white">
                        Adauga in cos
                      </span>
                    </button>
                  </div>

                  {/* Astra Pass note */}
                  <p className="text-[16px] text-aff-red text-center">
                    <span className="font-bold">Ai Astra Pass?</span>{" "}
                    <span className="underline cursor-pointer hover:opacity-80">
                      Rezerva loc in sala (bilet cu valoare 0)
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Eventbook attribution bar */}
      <div className="bg-af-light-gray py-7">
        <Container className="flex items-center justify-center gap-5">
          <span className="font-heading font-bold text-[24px] text-af-dark text-center">
            Ticketing powered by
          </span>
          <span className="font-heading font-bold text-[24px] text-af-dark">
            EVENTBOOK
          </span>
        </Container>
      </div>
    </PageWrapper>
  );
}
