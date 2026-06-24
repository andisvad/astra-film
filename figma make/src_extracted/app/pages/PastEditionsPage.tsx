import { Link } from "react-router";
import { NewsletterSection } from "../components/NewsletterSection";
import { DonationSection } from "../components/DonationSection";

export function PastEditionsPage() {
  const years = [
    2024, 2023, 2022, 2021, 2020, 2019,
    2018, 2017, 2016, 2015, 2014, 2013,
    2012, 2011, 2010, 2009, 2008, 2007,
  ];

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
              EDIȚIILE TRECUTE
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
            <Link to="#" className="hover:text-[#C9302C]">Arhivă</Link>
            <span>&gt;</span>
            <span className="text-black">Astra Film Festival 2024</span>
          </nav>
        </div>
      </section>

      {/* Years Grid */}
      <section className="container mx-auto px-4 lg:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {years.map((year) => (
            <Link
              key={year}
              to={`/filme/${year}`}
              className="aspect-square bg-[#C9302C] hover:bg-[#A52824] text-white flex items-center justify-center text-4xl lg:text-5xl font-bold transition-colors group relative overflow-hidden"
            >
              <span className="relative z-10">{year}</span>
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity" />
            </Link>
          ))}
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
