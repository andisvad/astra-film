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
 * GallerySection — Figma: Gallery / 19 / (node 153472:8105)
 *
 * Desktop: horizontal scroll, 304×304 square images, 32px gap
 * Left/right gradient fade overlays on edges.
 * Container: 64px padding, pt=20px, pb=64px, 36px section gap.
 *
 * Mobile: Gallery / 8 / (node 153472:7844)
 * 335px visible area, ~300×335 images, horizontal scroll.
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
      <Container className="pt-5 pb-16 flex flex-col gap-9">
        <SectionTitle title={title} linkText={linkText} linkHref={linkHref} />
      </Container>

      {/* Horizontal scroll container — full width with left padding only */}
      <div className="relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-8 md:w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-8 md:w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div
          className="flex gap-6 md:gap-8 overflow-x-auto pb-16 px-5 md:px-16 scroll-smooth snap-x"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {images.map((img) => (
            <div
              key={img.id}
              className="relative shrink-0 w-[200px] h-[200px] md:w-[304px] md:h-[304px] snap-start overflow-hidden"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-300"
                sizes="304px"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
