import { Link } from "react-router";
import { ArrowRight, Play } from "lucide-react";
import { NewsletterSection } from "../components/NewsletterSection";
import { DonationSection } from "../components/DonationSection";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function FilmJuniorPage() {
  const filters = ["Animaţie", "Ştiinţă", "Natura", "Aventură"];

  return (
    <div>
      {/* Hero Section with Video */}
      <section className="relative h-[400px] lg:h-[600px] bg-black">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1600&h=900&fit=crop"
          alt="Astra Film Junior"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center hover:scale-110 transition-transform">
            <Play size={24} className="text-black ml-1" fill="currentColor" />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-8 lg:p-12">
          <div className="container mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold uppercase tracking-tight text-white mb-4">
              ASTRA FILM<br />JUNIOR
            </h1>
            <p className="text-xl lg:text-2xl text-white">21-25 OCT 2025</p>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="bg-white">
        <div className="container mx-auto px-4 lg:px-6 py-12">
          <div className="max-w-4xl">
            <h2 className="text-3xl font-bold mb-6">Educație prin film pentru statornici curiosi</h2>
            <p className="text-lg text-gray-700 mb-8">
              Astra Film Junior este secțiunea dedicată copiilor și adolescenților, care aduce documentare captivante despre natură, 
              știință, aventură și multe altele. Filmele sunt selectate special pentru a inspira, educa și distra tinerii spectatori.
            </p>
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="bg-gray-50">
        <div className="container mx-auto px-4 lg:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Video Workshops */}
            <div className="bg-[#F39200] text-white p-8 min-h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-3">Film poți spune</h3>
                <p className="text-sm opacity-90">Workshop-uri interactive de producție video</p>
              </div>
              <ArrowRight size={20} />
            </div>

            {/* Science Films */}
            <div className="bg-[#4A90E2] text-white p-8 min-h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-3">Știință prin film</h3>
                <p className="text-sm opacity-90">Descoperiri și experimente fascinante</p>
              </div>
              <ArrowRight size={20} />
            </div>

            {/* Nature Films */}
            <div className="bg-[#7ED321] text-white p-8 min-h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-3">Natura selvaje</h3>
                <p className="text-sm opacity-90">Aventuri în lumea sălbatică</p>
              </div>
              <ArrowRight size={20} />
            </div>

            {/* Creative Workshops */}
            <div className="bg-[#C9302C] text-white p-8 min-h-[200px] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-3">Ateliere creative</h3>
                <p className="text-sm opacity-90">Creează, explorează, învață</p>
              </div>
              <ArrowRight size={20} />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Content */}
      <section className="container mx-auto px-4 lg:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          {/* Cinema Card */}
          <div className="bg-black text-white p-8 lg:p-12 min-h-[300px] flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-4">Cinematecă</h3>
              <p className="text-lg mb-6">
                Proiecții speciale dedicate copiilor și tinerilor, cu filme documentare premiate internațional.
              </p>
            </div>
            <Link 
              to="#" 
              className="inline-flex items-center gap-2 text-white hover:text-[#F39200] transition-colors group"
            >
              Află mai multe <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* School Programs */}
          <div className="bg-white border-2 border-black p-8 lg:p-12 min-h-[300px] flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-4">Programe școlare</h3>
              <p className="text-lg mb-6 text-gray-700">
                Proiecții educaționale pentru grupe și clase școlare, însoțite de discuții moderate.
              </p>
            </div>
            <Link 
              to="#" 
              className="inline-flex items-center gap-2 text-black hover:text-[#F39200] transition-colors group"
            >
              Rezervă acum <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Filters & Programs */}
      <section className="bg-gray-50">
        <div className="container mx-auto px-4 lg:px-6 py-12">
          <h2 className="text-3xl font-bold uppercase mb-6">Vezi tot programul</h2>
          <div className="flex flex-wrap gap-3 mb-8">
            <button className="px-6 py-2 bg-white border-2 border-black hover:bg-black hover:text-white transition-colors">
              Toate
            </button>
            {filters.map((filter) => (
              <button 
                key={filter}
                className="px-6 py-2 bg-white border border-gray-300 hover:border-black hover:bg-gray-50 transition-colors"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Media Gallery */}
      <section className="container mx-auto px-4 lg:px-6 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl lg:text-3xl font-bold uppercase">Media</h2>
          <Link 
            to="#" 
            className="text-sm uppercase hover:text-[#F39200] transition-colors flex items-center gap-1"
          >
            Vezi toate <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array(4).fill(null).map((_, index) => (
            <div key={index} className="aspect-square bg-gray-300 overflow-hidden group cursor-pointer">
              <ImageWithFallback
                src={`https://images.unsplash.com/photo-${1503676260728 + index * 10000}?w=400&h=400&fit=crop`}
                alt={`Media ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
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
