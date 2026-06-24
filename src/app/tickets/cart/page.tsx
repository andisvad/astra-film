"use client";

import Image from "next/image";
import Link from "next/link";
import { PageWrapper, Container } from "@/components/layout";
import { Button, Divider } from "@/components/ui";

const MOCK_CART = [
  { id: "1", title: "Tata", venue: "Sala Thalia", date: "Luni, 20 OCT", time: "18:30", qty: 2, price: 25 },
  { id: "2", title: "Lectii de zbor", venue: "Astra Film Cinema", date: "Marti, 21 OCT", time: "20:00", qty: 1, price: 25 },
];

/**
 * Eventbook Cart/Checkout — Figma: AFF-filmpage-eventbook-cos-desktop (1440x3850)
 *
 * Structure:
 * - Navbar (Eventbook variant)
 * - Cart items list
 * - Order summary
 * - Checkout form
 * - Eventbook footer
 */
export default function CartPage() {
  const total = MOCK_CART.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <PageWrapper brand="aff">
      <section className="bg-white">
        <Container className="pt-[60px] pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[60px] leading-[1.2] text-af-dark mb-8">
            Cosul meu
          </h1>

          <div className="flex flex-col lg:flex-row gap-8 md:gap-16">
            {/* ═══ LEFT: Cart Items ═══ */}
            <div className="flex-1">
              <div className="flex flex-col divide-y divide-af-dark/10">
                {MOCK_CART.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col md:flex-row gap-6 py-6"
                  >
                    {/* Film poster thumbnail */}
                    <div className="relative w-[80px] h-[107px] shrink-0 overflow-hidden bg-af-light-gray">
                      <Image
                        src="https://images.unsplash.com/photo-1580707221190-bd94d9087b7f?w=400&q=80"
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>

                    {/* Item details */}
                    <div className="flex flex-col gap-2 flex-1">
                      <h3 className="font-heading font-bold text-[24px] text-af-dark">
                        {item.title}
                      </h3>
                      <p className="text-body text-af-dark/70">
                        {item.venue}
                      </p>
                      <p className="text-body text-af-dark/70">
                        {item.date}, {item.time}
                      </p>
                      <p className="text-small text-af-dark">
                        {item.qty} x {item.price} lei
                      </p>
                    </div>

                    {/* Price + remove */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="font-heading font-bold text-[24px] text-af-dark">
                        {item.qty * item.price} lei
                      </span>
                      <button className="text-small text-aff-red hover:underline cursor-pointer">
                        Sterge
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/festival/program/calendar/list"
                className="text-link text-af-dark hover:text-aff-red transition-colors mt-6 inline-block"
              >
                ← Continua cumparaturile
              </Link>
            </div>

            {/* ═══ RIGHT: Order Summary ═══ */}
            <div className="lg:w-[400px] shrink-0">
              <div className="bg-af-light-gray p-8 md:p-10 flex flex-col gap-6 sticky top-[100px]">
                <h2 className="font-heading font-bold text-[30px] text-af-dark">
                  Sumar comanda
                </h2>

                <div className="flex flex-col gap-3">
                  {MOCK_CART.map((item) => (
                    <div key={item.id} className="flex justify-between text-body text-af-dark">
                      <span>{item.title} x{item.qty}</span>
                      <span>{item.qty * item.price} lei</span>
                    </div>
                  ))}
                </div>

                <Divider />

                <div className="flex justify-between">
                  <span className="font-heading font-bold text-[24px] text-af-dark">Total</span>
                  <span className="font-heading font-bold text-[30px] text-aff-red">{total} lei</span>
                </div>

                <Button variant="primary" className="w-full h-[54px] text-[16px]">
                  Finalizeaza comanda
                </Button>

                <p className="text-caption text-af-dark/60 text-center">
                  Prin plasarea comenzii, esti de acord cu Termenii si conditiile Eventbook.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Eventbook attribution */}
      <div className="bg-af-light-gray py-7">
        <Container className="flex items-center justify-center gap-5">
          <span className="font-heading font-bold text-[24px] text-af-dark">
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
