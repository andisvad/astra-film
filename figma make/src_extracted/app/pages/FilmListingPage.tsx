import { Link, useParams } from "react-router";
import { NewsletterSection } from "../components/NewsletterSection";
import { DonationSection } from "../components/DonationSection";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function FilmListingPage() {
  const { year } = useParams();

  const films = Array(12).fill(null).map((_, index) => ({
    id: index + 1,
    title: "Alice Da & DIY",
    country: "Austria / România",
    year: year || "2024",
    duration: "95 min",
  }));

  return (
    <div>
      {/* Header */}
      <section className="bg-[#C9302C] text-white">
        <div className="container mx-auto px-4 lg:px-6 py-16 lg:py-24">
          <div className="max-w-3xl">
            <div className="inline-block bg-black text-white px-4 py-2 text-sm uppercase mb-4">
              EDIȚIA 32 • SIBIU
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold uppercase tracking-tight mb-6">
              ASTRA FILM FESTIVAL {year || "2024"}
            </h1>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 lg:px-6 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-600">
            <Link to="/" className="hover:text-[#C9302C]">AFF</Link>
            <span>&gt;</span>
            <Link to="/editii-trecute" className="hover:text-[#C9302C]">Arhivă</Link>
            <span>&gt;</span>
            <span className="text-black">Astra Film Festival {year || "2024"}</span>
          </nav>
        </div>
      </section>

      {/* Films Grid */}
      <section className="container mx-auto px-4 lg:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-6">
          {films.map((film) => (
            <Link
              key={film.id}
              to="#"
              className="group"
            >
              <div className="aspect-[2/3] bg-gray-200 mb-3 overflow-hidden">
                <ImageWithFallback
                  src={`https://images.unsplash.com/photo-${1536440136000 + film.id * 10000}?w=400&h=600&fit=crop`}
                  alt={film.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="font-semibold text-sm mb-1 group-hover:text-[#C9302C] transition-colors">
                {film.title}
              </h3>
              <p className="text-xs text-gray-600">
                {film.country} • {film.year} • {film.duration}
              </p>
            </Link>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-center gap-2 mt-12">
          <button className="px-4 py-2 border border-gray-300 hover:border-black transition-colors">
            1
          </button>
          <button className="px-4 py-2 border border-gray-300 hover:border-black transition-colors">
            2
          </button>
        </div>
      </section>

      {/* Newsletter & Donation Section */}
      <section className="container mx-auto px-4 lg:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NewsletterSection />
          <DonationSection />
        </div>
      </section>
    </div>
  );
}
