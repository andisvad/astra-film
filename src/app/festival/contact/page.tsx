"use client";
import { PageWrapper, Container } from "@/components/layout";
import { Breadcrumbs } from "@/components/navigation";
import { Button, Input } from "@/components/ui";

export default function ContactPage() {
  return (
    <PageWrapper brand="aff">
      <Breadcrumbs items={[{ label: "Acasa", href: "/" }, { label: "Festival", href: "/festival" }, { label: "Contact" }]} />
      <section className="bg-white">
        <Container className="pt-5 pb-16">
          <h1 className="font-heading font-bold text-[40px] md:text-[60px] leading-[1.2] text-af-dark mb-8">Contact</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <div className="flex flex-col gap-8">
              <div>
                <h3 className="text-h3 text-af-dark mb-2">Adresa</h3>
                <p className="text-body text-af-dark">11 Piata Mica, Sibiu, Romania</p>
              </div>
              <div>
                <h3 className="text-h3 text-af-dark mb-2">Email</h3>
                <p className="text-body text-af-dark">contact@astrafilm.ro</p>
              </div>
              <div>
                <h3 className="text-h3 text-af-dark mb-2">Telefon</h3>
                <p className="text-body text-af-dark">+40 269 210 034</p>
              </div>
            </div>
            <div className="flex flex-col gap-6 bg-af-light-gray p-6 md:p-10">
              <h3 className="text-h3 text-af-dark">Trimite un mesaj</h3>
              <Input placeholder="Numele tau" />
              <Input placeholder="Adresa de email" type="email" />
              <textarea placeholder="Mesajul tau" className="font-body text-[16px] leading-[1.5] text-af-dark placeholder:text-af-text-muted bg-white px-5 py-3 min-h-[120px] outline-none resize-none" />
              <Button variant="primary">Trimite</Button>
            </div>
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
