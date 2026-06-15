import Image from "next/image";
import { cn } from "@/lib/utils";
import { SectionTitle } from "@/components/ui";
import { Container } from "@/components/layout";

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

interface GallerySectionProps {
  title?: string;
  linkText?: string;
  linkHref?: string;
  images: GalleryImage[];
  className?: string;
}

/**
 * GallerySection — Figma:
 *
 * Desktop (153472:8105 / Gallery / 19 /):
 *   px=64, pt=20, pb=64, section gap=36
 *   Horizontal scroll strip: 8× 304×304px squares, 32px gap
 *   Clipped at container edges (overflow hidden on wrapper)
 *
 * Mobile (153472:7844 / Gallery / 8 /):
 *   px=20, pt=24, pb=30, gap=30
 *   2 images visible at a time (~300×335px each), 24px gap
 *   Scroll overflows to right edge
 */
export function GallerySection({
  title = "Media",
  linkText = "Vezi galeria",
  linkHref = "/festival/media",
  images,
  className,
}: GallerySectionProps) {
  return (
    <section className={cn("bg-white", className)}>
      <Container className="pt-6 pb-[30px] md:pt-5 md:pb-16">
        <SectionTitle title={title} linkText={linkText} linkHref={linkHref} />

        {/* Scroll strip: starts at container left edge, bleeds past the right edge */}
        <div className="relative mt-[30px] md:mt-9 -ml-5 md:-ml-16 -mr-5 md:-mr-16 overflow-hidden">
          {/* Left fade — sits in the padding gutter, does not overlap first image */}
          <div className="absolute left-0 top-0 bottom-0 w-5 md:w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          {/* Right fade overlay */}
          <div className="absolute right-0 top-0 bottom-0 w-8 md:w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div
            className="flex gap-6 md:gap-8 overflow-x-auto scroll-smooth pl-5 md:pl-16"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {images.map((img) => (
              <div
                key={img.id}
                className="relative shrink-0 w-[calc(50vw-32px)] h-[calc(50vw-32px)] md:w-[304px] md:h-[304px] overflow-hidden"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 50vw, 304px"
                />
              </div>
            ))}
            {/* Trailing spacer so last image isn't flush to edge */}
            <div className="shrink-0 w-5 md:w-16" aria-hidden />
          </div>
        </div>
      </Container>
    </section>
  );
}
