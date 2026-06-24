import { useState, useEffect } from 'react';
import { Link } from 'react-router';

interface CarouselSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
  tags: string[];
}

interface HeroCarouselProps {
  slides: CarouselSlide[];
  autoPlayInterval?: number;
}

export function HeroCarousel({ slides, autoPlayInterval = 5000 }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [slides.length, autoPlayInterval]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
  };

  const currentSlide = slides[currentIndex];

  return (
    <div className="h-[729px] relative shrink-0 w-full">
      {/* Background Image with Overlay */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute bg-black inset-0" />
        <img 
          alt="" 
          className="absolute max-w-none object-cover opacity-80 size-full transition-opacity duration-700" 
          src={currentSlide.imageUrl} 
          key={currentSlide.id}
        />
      </div>

      {/* Content */}
      <div className="flex flex-row items-end overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-end p-[64px] relative size-full max-w-[1440px] mx-auto">
          <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full max-w-[732px]">
            {/* Tags */}
            <div className="content-stretch flex gap-[10px] items-start relative shrink-0">
              {currentSlide.tags.map((tag, index) => (
                <div key={index} className="bg-[#d22729] content-stretch flex items-start px-[10px] py-[6px] relative shrink-0">
                  <p className="font-['Barlow:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[14px] text-white whitespace-nowrap">
                    {tag}
                  </p>
                </div>
              ))}
            </div>

            {/* Title */}
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[70px] text-white w-full">
                {currentSlide.title}
              </p>
            </div>

            {/* Subtitle */}
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
              <p className="font-['Barlow:Bold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[20px] text-white w-full">
                {currentSlide.subtitle}
              </p>
            </div>

            {/* Description */}
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
              <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white w-full">
                {currentSlide.description}
              </p>
            </div>

            {/* CTA Button */}
            <div className="content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full">
              <Link 
                to={currentSlide.ctaLink}
                className="content-stretch flex items-start relative shrink-0 group"
              >
                <div className="content-stretch flex gap-[10px] items-center px-[20px] py-[12px] relative shrink-0 border-[1.5px] border-solid border-white group-hover:border-[3px] transition-all">
                  <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white whitespace-nowrap">
                    {currentSlide.ctaText}
                  </p>
                </div>
              </Link>
            </div>

            {/* Carousel Controls */}
            <div className="flex gap-4 items-center mt-4">
              {/* Previous Button */}
              <button
                onClick={goToPrevious}
                className="p-2 hover:opacity-70 transition-opacity"
                aria-label="Previous slide"
              >
                <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
                  <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                </svg>
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {slides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex ? 'w-8 bg-white' : 'w-2 bg-white/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Next Button */}
              <button
                onClick={goToNext}
                className="p-2 hover:opacity-70 transition-opacity"
                aria-label="Next slide"
              >
                <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
                  <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
