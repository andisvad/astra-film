import { useParams, Link } from 'react-router';
import { AffNavbar } from '../components/AffNavbar';
import { Footer } from '../components/Footer';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function FilmListArchivePage() {
  const { year } = useParams<{ year: string }>();
  
  // Mock films data - in production this would come from an API
  const films = Array(18).fill(null).map((_, index) => ({
    id: index + 1,
    title: index === 0 ? "Alice Da & DIY" : `Film Documentar ${index + 1}`,
    country: index % 3 === 0 ? "România" : index % 3 === 1 ? "Austria" : "Germania",
    year: year || "2024",
    duration: `${80 + index * 3} min`,
    image: `https://images.unsplash.com/photo-${1536440136000 + index * 10000}?w=400&h=600&fit=crop`
  }));

  return (
    <div className="relative w-full bg-white">
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 w-full z-50">
        <AffNavbar />
      </div>

      {/* Main Content */}
      <div className="bg-white w-full pt-[82px]">
        {/* Breadcrumbs */}
        <div className="relative shrink-0 w-full">
          <div className="flex flex-row items-center size-full">
            <div className="content-stretch flex items-center pt-[60px] px-16 relative w-full">
              <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[12px] text-black">
                <Link to="/" className="hover:text-[#d22729]">AFF</Link>
                {' > '}
                <Link to="/editii-trecute" className="hover:text-[#d22729]">Arhivă</Link>
                {' > '}
                <span>Astra Film Festival {year}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Header Section */}
        <div className="bg-white content-stretch flex flex-col gap-9 items-start overflow-clip pb-16 pt-5 px-16 relative shrink-0 w-full">
          <div className="content-stretch flex gap-6 items-center relative shrink-0 w-full">
            <Link 
              to="/editii-trecute"
              className="text-[#d22729] hover:text-[#A02621] transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[70px] text-black">
              Ediția {year}
            </p>
          </div>
        </div>

        {/* Films Grid */}
        <div className="bg-white content-stretch flex flex-col items-center overflow-clip pb-16 px-16 relative shrink-0 w-full">
          <div className="content-stretch flex flex-col gap-9 items-center relative shrink-0 w-full max-w-[1312px]">
            {/* Grid of films - 6 per row */}
            {Array.from({ length: Math.ceil(films.length / 6) }).map((_, rowIndex) => (
              <div
                key={rowIndex}
                className="content-stretch flex gap-9 items-start relative shrink-0 w-full"
              >
                {films.slice(rowIndex * 6, (rowIndex + 1) * 6).map((film) => (
                  <Link
                    key={film.id}
                    to={`/film/${film.id}/qa`}
                    className="flex-[1_0_0] min-h-px min-w-px relative group"
                  >
                    {/* Film Poster */}
                    <div className="h-[301px] relative shrink-0 w-full overflow-hidden mb-6">
                      <ImageWithFallback
                        alt={film.title}
                        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full group-hover:scale-105 transition-transform duration-300"
                        src={film.image}
                      />
                    </div>
                    
                    {/* Film Info */}
                    <div className="content-stretch flex flex-col gap-2 items-start not-italic relative shrink-0 text-[#231f20] w-full">
                      <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] relative shrink-0 text-[20px] w-full group-hover:text-[#d22729] transition-colors">
                        {film.title}
                      </p>
                      <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] relative shrink-0 text-[14px] text-[#666] w-full">
                        {film.country} • {film.year} • {film.duration}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
