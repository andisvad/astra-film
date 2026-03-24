import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ArrowActionIcon } from "@/components/ui/icons";
import { LogoAFF, LogoAFJ } from "@/components/brand";

interface HeroSectionProps {
    variant?: "prefestival" | "festival-live";
    className?: string;
}

/**
 * HeroSection — Figma Layout / 380 /
 * Both columns use items-stretch + h-full so they always match height.
 * Images: placeholder-1.png (AFF festival), placeholder-2.png (AFJ junior)
 */
export function HeroSection({ variant = "prefestival", className }: HeroSectionProps) {
    return (
          <section className={cn("bg-white overflow-hidden", className)}>
                  <div className="px-5 py-6 md:px-16 md:py-16 flex flex-col gap-6 md:gap-8">
                  
                    {/* 2-col grid — items-stretch forces equal height columns */}
                          <div className="flex flex-col lg:grid lg:grid-cols-2 lg:items-stretch gap-6 md:gap-8">
                          
                            {/* LEFT: AFF card — h-full fills the full column height */}
                                    <Link
                                                  href="/festival"
                                                  className="group bg-aff-red flex flex-col overflow-hidden h-full"
                                                >
                                                <div className="flex flex-col gap-[18px] md:gap-6 p-6 md:p-12">
                                                              <LogoAFF width={248} height={97} className="hidden md:block" />
                                                              <LogoAFF width={183} height={72} className="block md:hidden" />
                                                              <div className="flex flex-col gap-5 md:gap-[30px]">
                                                                              <p className="font-heading font-bold text-[30px] md:text-[40px] leading-[1.2] text-af-dark whitespace-nowrap">
                                                                                                19-26 OCT 2025
                                                                              </p>p>
                                                                              <ArrowActionIcon className="text-af-dark" />
                                                              </div>div>
                                                </div>div>
                                    
                                      {/* Image fills remaining space */}
                                                <div className="relative w-full flex-1 min-h-[188px] md:min-h-[388px] overflow-hidden">
                                                              <Image
                                                                                src="/images/placeholders/placeholder-1.png"
                                                                                alt="Astra Film Festival 2025"
                                                                                fill
                                                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                                                sizes="(max-width: 1024px) 100vw, 50vw"
                                                                                priority
                                                                              />
                                                </div>div>
                                    </Link>Link>
                          
                            {/* RIGHT column */}
                                    <div className="flex flex-col gap-6 md:gap-8 h-full">
                                    
                                      {/* AFJ: desktop = split image+orange | mobile = full orange */}
                                                <Link href="/junior" className="group overflow-hidden block">
                                                              <div className="hidden md:flex flex-row h-[340px]">
                                                                              <div className="relative w-1/2">
                                                                                                <Image
                                                                                                                      src="/images/placeholders/placeholder-2.png"
                                                                                                                      alt="Astra Film Junior"
                                                                                                                      fill
                                                                                                                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                                                                                                                      sizes="25vw"
                                                                                                                    />
                                                                              </div>div>
                                                                              <div className="w-1/2 bg-afj-orange flex flex-col gap-4 p-12">
                                                                                                <LogoAFJ width={188} height={74} />
                                                                                                <p className="font-heading font-bold text-[30px] leading-[1.2] text-af-dark">
                                                                                                                    21-25 OCT 2025
                                                                                                  </p>p>
                                                                                                <div className="text-body text-white">
                                                                                                                    <p>Lumea e mare.</p>p>
                                                                                                                    <p>Hai sa o vedem pe ecran.</p>p>
                                                                                                  </div>div>
                                                                                                <ArrowActionIcon className="text-af-dark mt-auto" />
                                                                              </div>div>
                                                              </div>div>
                                                              <div className="block md:hidden bg-afj-orange p-6">
                                                                              <div className="flex flex-col gap-3">
                                                                                                <LogoAFJ width={188} height={74} />
                                                                                                <div className="flex flex-col gap-5">
                                                                                                                    <p className="font-heading font-bold text-[30px] leading-[1.2] text-af-dark whitespace-nowrap">
                                                                                                                                          21-25 OCT 2025
                                                                                                                      </p>p>
                                                                                                                    <div className="text-body text-white">
                                                                                                                                          <p>Lumea e mare.</p>p>
                                                                                                                                          <p>Hai sa o vedem pe ecran.</p>p>
                                                                                                                      </div>div>
                                                                                                                    <ArrowActionIcon className="text-af-dark" />
                                                                                                  </div>div>
                                                                              </div>div>
                                                              </div>div>
                                                </Link>Link>
                                    
                                      {/* Bottom right: variant-dependent, flex-1 to fill remaining height */}
                                      {variant === "prefestival" ? (
                          <Link
                                            href="/festival/volunteers"
                                            className="group flex flex-col gap-5 md:gap-6 p-6 md:p-12 border-[1.5px] border-af-dark overflow-hidden flex-1"
                                          >
                                          <h3 className="font-heading font-bold text-[30px] md:text-[40px] leading-[1.2] text-af-dark">
                                                            Hai in echipa din spatele ecranului
                                          </h3>h3>
                                          <p className="text-body text-af-dark">
                                                            Inscrie-te ca voluntar si fa parte din echipa Astra Film.
                                                            Atmosfera, film, oameni faini - totul te asteapta.
                                          </p>p>
                                          <ArrowActionIcon className="text-af-dark mt-auto" />
                          </Link>Link>
                        ) : (
                          <div className="grid grid-cols-2 gap-6 md:gap-8 flex-1">
                                          <Link
                                                              href="/festival/program/calendar"
                                                              className="group bg-aff-red flex flex-col gap-5 md:gap-6 p-6 md:p-12 overflow-hidden"
                                                            >
                                                            <h3 className="font-heading font-bold text-[30px] md:text-[40px] leading-[1.2] text-white">
                                                                                Program
                                                            </h3>h3>
                                                            <p className="text-body text-white">
                                                                                Tot ce aduce Astra Film Festival pe ecran, intr-un singur
                                                                                loc. Filme, DocTalks, Dome si multe altele.
                                                            </p>p>
                                                            <ArrowActionIcon className="text-white mt-auto" />
                                          </Link>Link>
                                          <Link
                                                              href="/festival/program/thematic"
                                                              className="group bg-aff-red flex flex-col gap-5 md:gap-6 p-6 md:p-12 overflow-hidden"
                                                            >
                                                            <h3 className="font-heading font-bold text-[30px] md:text-[40px] leading-[1.2] text-white">
                                                                                Sectiuni tematice
                                                            </h3>h3>
                                                            <p className="text-body text-white">
                                                                                Priveste lumea din toate unghiurile
                                                            </p>p>
                                                            <ArrowActionIcon className="text-white mt-auto" />
                                          </Link>Link>
                          </div>div>
                                                )}
                                    </div>div>
                          </div>div>
                  
                    {/* Festival-live only: AFF Online row */}
                    {variant === "festival-live" && (
                      <div className="flex flex-col md:flex-row overflow-hidden md:h-[360px]">
                                  <div className="bg-af-dark flex flex-col gap-4 p-6 md:p-12 justify-center md:w-1/2">
                                                <LogoAFF width={248} height={97} className="hidden md:block" />
                                                <LogoAFF width={183} height={72} className="block md:hidden" />
                                                <p className="font-heading font-bold text-[30px] leading-[1.4]">
                                                                <span className="text-[#ff9891]">ONLINE</span>span>
                                                                <span className="text-white"> 26 OCT - 9 NOV 2025</span>span>
                                                </p>p>
                                                <div className="text-body text-white">
                                                                <p>Ceea ce vezi, te priveste.</p>p>
                                                                <p>Acum si de acasa.</p>p>
                                                </div>div>
                                                <ArrowActionIcon className="text-white" />
                                  </div>div>
                                  <div className="relative md:w-1/2 h-[200px] md:h-auto overflow-hidden">
                                                <Image
                                                                  src="/images/placeholders/placeholder-1.png"
                                                                  alt="Astra Film Festival Online 2025"
                                                                  fill
                                                                  className="object-cover"
                                                                  sizes="(max-width: 1024px) 100vw, 50vw"
                                                                />
                                  </div>div>
                      </div>div>
                          )}
                  </div>div>
          </section>section>
        );
}</div>
