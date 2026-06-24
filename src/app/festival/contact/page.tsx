"use client";
/**
 * Contact — AFF-Contact-desktop (Figma 157229:24431)
 *
 * Layout desktop:
 *   Row 1: Left=form (heading + form fields) | Right=photo
 *   Row 2: Email block | Additional emails | Phone block (3 columns)
 *   Row 3: Address block | Map placeholder (2 columns)
 */

import { useState } from "react";
import { PageWrapper } from "@/components/layout";
import { EnvelopeIcon, PhoneIcon, MapIcon } from "@/components/ui/icons";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "", agreed: false });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Static — form submission not implemented yet
    setSent(true);
  }

  return (
    <PageWrapper brand="aff">
      <main className="min-h-screen bg-white">

        {/* Breadcrumbs */}
        <div className="px-5 lg:px-16 pt-8 lg:pt-[60px]">
          <p className="font-body text-[12px] text-af-dark">AFF &gt; Contact</p>
        </div>

        {/* ── Row 1: Form + Photo ───────────────────────────── */}
        <section className="px-5 lg:px-16 py-8 lg:p-16 max-w-[1440px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">

            {/* Form */}
            <div className="flex-1 min-w-0 flex flex-col gap-8">
              <div className="flex flex-col gap-6">
                <h1 className="font-heading font-bold text-[40px] lg:text-[48px] leading-[1.2] text-af-dark">
                  Contactează-ne
                </h1>
                <p className="font-body text-[16px] lg:text-[18px] leading-[1.5] text-af-dark">
                  Ai o întrebare? O poveste de spus? Suntem aici.
                </p>
              </div>

              {sent ? (
                <div className="bg-af-light-gray p-6">
                  <p className="font-heading font-bold text-[20px] text-af-dark">
                    Mesajul tău a fost trimis. Îți mulțumim!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label className="font-body text-[16px] text-af-dark">Nume</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                      className="border border-af-dark px-3 py-3 font-body text-[16px] text-af-dark outline-none focus:border-aff-red h-[48px]"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="font-body text-[16px] text-af-dark">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                      className="border border-af-dark px-3 py-3 font-body text-[16px] text-af-dark outline-none focus:border-aff-red h-[48px]"
                      required
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2">
                    <label className="font-body text-[16px] text-af-dark">Mesaj</label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                      placeholder="Scrie mesajul tău..."
                      className="border border-af-dark px-3 py-3 font-body text-[16px] text-af-dark placeholder:text-af-text-muted outline-none focus:border-aff-red resize-none h-[180px]"
                      required
                    />
                  </div>

                  {/* Checkbox */}
                  <div className="flex items-start gap-2 pb-4">
                    <input
                      type="checkbox"
                      id="agree"
                      checked={form.agreed}
                      onChange={e => setForm(p => ({ ...p, agreed: e.target.checked }))}
                      className="mt-1 size-[18px] border border-af-dark shrink-0"
                      required
                    />
                    <label htmlFor="agree" className="font-body text-[14px] text-af-dark leading-[1.5]">
                      Sunt de acord cu{" "}
                      <a href="/festival/legal" className="underline">
                        Termenii și condițiile Astra Film
                      </a>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="bg-aff-red text-white font-body text-[16px] leading-[1.5] px-6 py-3 hover:bg-af-dark transition-colors self-start"
                  >
                    Trimite
                  </button>
                </form>
              )}
            </div>

            {/* Photo */}
            <div className="hidden lg:block flex-1 min-w-0 h-[734px] bg-af-light-gray relative overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1627931539006-d5c4677e05ea?w=800&q=80"
                alt="Astra Film Festival contact"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* ── Row 2: Email + Phone ──────────────────────────── */}
        <section className="px-5 lg:px-16 py-8 lg:p-16 max-w-[1440px] mx-auto border-t border-af-dark/10">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-start">

            {/* Email left */}
            <div className="flex-1 flex flex-col gap-6">
              <EnvelopeIcon size={48} className="text-af-dark" />
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-4">
                  <h2 className="font-heading font-bold text-[28px] lg:text-[32px] leading-[1.3] text-af-dark">
                    Email
                  </h2>
                  <p className="font-body text-[16px] leading-[1.5] text-af-dark">
                    Ne poți trimite oricând un email pe orice temă
                  </p>
                </div>
                <div className="font-body text-[16px] leading-[1.5] text-af-dark flex flex-col gap-1">
                  <p><strong>Festival:</strong> <a href="mailto:aff@astrafilm.ro" className="underline">aff@astrafilm.ro</a></p>
                  <p><strong>Junior:</strong> <a href="mailto:info.junior@astrafilm.ro" className="underline">info.junior@astrafilm.ro</a></p>
                  <p><strong>Cinematheque:</strong> <a href="mailto:melinda@astrafilm.ro" className="underline">melinda@astrafilm.ro</a></p>
                </div>
              </div>
            </div>

            {/* Email right (more emails) */}
            <div className="flex-1 flex flex-col gap-1 lg:pt-[72px]">
              <div className="font-body text-[16px] leading-[1.5] text-af-dark flex flex-col gap-1">
                <p><strong>Submissions:</strong> <a href="mailto:submission@astrafilm.ro" className="underline">submission@astrafilm.ro</a></p>
                <p><strong>Guest Office:</strong> <a href="mailto:guest@astrafilm.ro" className="underline">guest@astrafilm.ro</a></p>
                <p><strong>Events:</strong> <a href="mailto:adriana@astrafilm.ro" className="underline">adriana@astrafilm.ro</a></p>
                <p><strong>Print traffic & Virtual Festival Platform:</strong></p>
                <p>
                  <a href="mailto:horia@astrafilm.ro" className="underline">horia@astrafilm.ro</a>{" / "}
                  <a href="mailto:claudiud@astrafilm.ro" className="underline">claudiud@astrafilm.ro</a>
                </p>
                <p><strong>Volunteering:</strong> <a href="mailto:melinda@astrafilm.ro" className="underline">melinda@astrafilm.ro</a></p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex-1 flex flex-col gap-6">
              <PhoneIcon size={48} className="text-af-dark" />
              <div className="flex flex-col gap-4">
                <h2 className="font-heading font-bold text-[28px] lg:text-[32px] leading-[1.3] text-af-dark">
                  Telefon
                </h2>
                <p className="font-body text-[16px] leading-[1.5] text-af-dark">
                  O voce prietenoasă îți va răspunde la celălalt capăt al apelului.
                </p>
                <a href="tel:+40712387192" className="font-body text-[16px] leading-[1.5] text-af-dark underline">
                  +40 (0) 712 387 192
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Row 3: Address + Map ──────────────────────────── */}
        <section className="px-5 lg:px-16 py-8 lg:p-16 max-w-[1440px] mx-auto border-t border-af-dark/10">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">

            {/* Address */}
            <div className="flex-1 flex flex-col gap-6">
              <MapIcon size={48} className="text-af-dark" />
              <div className="flex flex-col gap-4">
                <h2 className="font-heading font-bold text-[28px] lg:text-[32px] leading-[1.3] text-af-dark">
                  Unde ne găsești
                </h2>
                <p className="font-body text-[16px] leading-[1.5] text-af-dark">
                  Ne găsești în inima Sibiului, acolo unde poveștile prind viață.
                </p>
                <a
                  href="https://maps.google.com/?q=11+Piata+Mica+Sibiu+Romania"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-[16px] leading-[1.5] text-af-dark underline"
                >
                  11 Piața Mică, Sibiu, România
                </a>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="flex-1 h-[280px] lg:h-[384px] bg-af-light-gray relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <MapIcon size={48} className="text-af-dark/30" />
              </div>
            </div>
          </div>
        </section>

      </main>
    </PageWrapper>
  );
}
