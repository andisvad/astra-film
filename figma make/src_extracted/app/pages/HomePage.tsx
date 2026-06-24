import { Link } from 'react-router';
import { useState, useEffect } from 'react';
import svgPaths from '../../imports/svg-9zl6g24rpg';
import { NewsSection } from '../components/NewsSection';
import { AstraHeader } from '../components/AstraHeader';
import { Footer } from '../components/Footer';
import { LogoAstraFilmFestivalLarge, LogoAstraFilmJuniorLarge } from '../components/Logos';

type FestivalPhase = 'pre-festival' | 'festival-live' | 'post-festival';

// Arrow Icon Component
function ArrowIcon({ color = "black" }: { color?: string }) {
  return (
    <div className="h-[29px] relative shrink-0 w-[32px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 29">
        <path d={svgPaths.p138a9bf0} fill={color} />
      </svg>
    </div>
  );
}

// Double Arrow Icon Component
function DoubleArrowIcon() {
  return (
    <div className="h-[56px] relative shrink-0 w-[32px]">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 56">
        <g>
          <path d={svgPaths.p37691d00} fill="#231F20" />
        </g>
      </svg>
    </div>
  );
}

export function HomePage() {
  const [phase, setPhase] = useState<FestivalPhase>(() => {
    const saved = localStorage.getItem('festivalPhase');
    return (saved as FestivalPhase) || 'pre-festival';
  });
  const [showToggle, setShowToggle] = useState(false);

  useEffect(() => {
    localStorage.setItem('festivalPhase', phase);
  }, [phase]);

  const handlePhaseChange = (newPhase: FestivalPhase) => {
    setPhase(newPhase);
    setShowToggle(false);
  };

  const newsItems = [
    {
      id: '1',
      title: 'Astra Film Festival anunță selecția oficială 2025',
      description: 'Peste 100 de documentare din întreaga lume vor fi prezentate în cele 8 zile de festival la Sibiu',
      imageUrl: 'https://images.unsplash.com/photo-1769693315413-74be314eff1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG1tYWtlciUyMGNhbWVyYSUyMHByb2R1Y3Rpb258ZW58MXx8fHwxNzczODE3MTg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      tag: 'Premiere',
      link: '/news/1',
    },
    {
      id: '2',
      title: 'Proiecție specială de ziua poetei Ana Blandiana',
      description: 'Filmul documentar despre viața și literatura Anei Blandiana va fi proiectat la Astra Film Cinema',
      imageUrl: 'https://images.unsplash.com/photo-1691071666279-58adb714d0b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwZmVzdGl2YWwlMjBhd2FyZHMlMjBjZXJlbW9ueXxlbnwxfHx8fDE3NzM4MTcxODd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      tag: 'Evenimente',
      link: '/news/2',
    },
  ];

  return (
    <div className="relative w-full min-h-screen bg-white">
      {/* Custom Navbar for Homepage */}
      <AstraHeader />

      {/* Main Content */}
      <div className="content-stretch flex flex-col items-center w-full">
        {/* Hero Section */}
        <div className="bg-white content-stretch flex flex-col items-center overflow-clip p-16 relative w-full">
          <div className="content-stretch flex flex-col items-start relative w-full max-w-[1312px]">
            <div className="content-stretch flex gap-8 items-start relative w-full">
              {/* Left: Big Red Card - takes 50% */}
              <div className="bg-[#d22729] content-stretch flex flex-[1_0_0] flex-col h-[712px] items-start min-h-px min-w-px overflow-clip relative">
                <div className="h-[340px] relative shrink-0 w-full">
                  <div className="flex flex-col justify-center size-full">
                    <div className="content-stretch flex flex-col items-start justify-center p-12 relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col gap-6 items-start relative shrink-0 w-full">
                          <LogoAstraFilmFestivalLarge />
                          <div className="content-stretch flex flex-col gap-[30px] items-start justify-center relative shrink-0 w-full">
                            <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[40px] text-[#231f20] whitespace-nowrap">
                              {phase === 'pre-festival' && '19-26 OCT 2025'}
                              {phase === 'festival-live' && 'ACUM LIVE'}
                              {phase === 'post-festival' && 'EDIȚIA 2025'}
                            </p>
                            <ArrowIcon color="#231F20" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Hero Image */}
                <div className="content-stretch flex flex-col h-[388px] items-center justify-end overflow-clip relative shrink-0 w-full">
                  <div className="h-[527px] relative shrink-0 w-full max-w-[791px]">
                    <img
                      alt="Festival"
                      className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                      src="https://images.unsplash.com/photo-1681893206312-caf3e53dcf44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG0lMjBmZXN0aXZhbCUyMGNpbmVtYSUyMGF1ZGllbmNlfGVufDF8fHx8MTc3MzgxNzE4NHww&ixlib=rb-4.1.0&q=80&w=1080"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column - takes 50%, two cards stacked */}
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-8 items-start min-h-px min-w-px relative">
                {/* Top Card - Split card with image and orange content */}
                <div className="bg-white content-stretch flex h-[340px] items-start overflow-clip relative shrink-0 w-full">
                  {/* Image Left Half */}
                  <div className="content-stretch flex flex-[1_0_0] flex-col h-full items-end justify-center min-h-px min-w-px relative">
                    <div className="flex-[1_0_0] min-h-px min-w-px relative w-full">
                      <img
                        alt="Documentary"
                        className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                        src="https://images.unsplash.com/photo-1765188987985-6a9a0769b79b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwcHJvamVjdG9yJTIwdmludGFnZSUyMGNpbmVtYXxlbnwxfHx8fDE3NzM4MTcxODV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                      />
                    </div>
                  </div>
                  {/* Orange Content Right Half */}
                  <div className="bg-[#ff9819] flex-[1_0_0] h-full min-h-px min-w-px relative">
                    <div className="content-stretch flex flex-col items-start p-12 relative size-full">
                      <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                        <div className="content-stretch flex flex-col gap-4 items-start relative shrink-0 w-full">
                          <LogoAstraFilmJuniorLarge />
                          <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.4] min-w-full not-italic relative shrink-0 text-[#231f20] text-[30px] w-[min-content]">
                            21-25 OCT 2025
                          </p>
                          <div className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">
                            <p className="mb-0">Lumea e mare.</p>
                            <p>Hai să o vedem pe ecran.</p>
                          </div>
                          <ArrowIcon color="#231F20" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Row - Content varies by phase */}
                {phase === 'pre-festival' && (
                  // Pre-festival: Single volunteer card with border
                  <div className="content-stretch flex gap-8 h-[340px] items-start relative shrink-0 w-full">
                    <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative">
                      <div className="content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
                        <div className="h-[341px] relative shrink-0 w-full">
                          <div className="content-stretch flex flex-col gap-6 items-start p-12 relative size-full">
                            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                              <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[40px] w-full">
                                Hai în echipa din spatele ecranului
                              </p>
                            </div>
                            <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] min-w-full not-italic relative shrink-0 text-[#231f20] text-[16px] w-[min-content]">
                              Înscrie-te ca voluntar și fă parte din echipa Astra Film. Atmosferă, film, oameni faini — totul te așteaptă.
                            </p>
                            <DoubleArrowIcon />
                          </div>
                        </div>
                        <div className="h-[175px] shrink-0 w-full" />
                      </div>
                      <div aria-hidden="true" className="absolute border-[#231f20] border-[1.5px] border-solid inset-[-1.5px] pointer-events-none" />
                    </div>
                  </div>
                )}

                {(phase === 'festival-live' || phase === 'post-festival') && (
                  // Festival-live and Post-festival: TWO red cards side by side
                  <div className="content-stretch flex gap-8 h-[340px] items-start relative shrink-0 w-full">
                    {/* Card 2 - Program Card (Red) */}
                    <div className="bg-[#d22729] content-stretch flex flex-col flex-1 h-full items-start overflow-clip relative shrink-0">
                      <div className="content-stretch flex flex-col items-start p-12 relative size-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[40px] text-white w-full">
                            {phase === 'festival-live' ? 'Program complet' : 'Vezi selecția'}
                          </p>
                        </div>
                        <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white w-full mt-6">
                          {phase === 'festival-live' 
                            ? 'Tot ce aduce Astra Film Festival pe ecran, într-un singur loc.'
                            : 'Descoperă toate filmele care au fost prezentate la ediția 2025 a Astra Film Festival.'}
                        </p>
                        <div className="absolute bottom-12 left-12">
                          <DoubleArrowIcon />
                        </div>
                      </div>
                    </div>

                    {/* Card 3 - Thematic Sections Card (Red) */}
                    <div className="bg-[#d22729] content-stretch flex flex-col flex-1 h-full items-start overflow-clip relative shrink-0">
                      <div className="content-stretch flex flex-col items-start p-12 relative size-full">
                        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full">
                          <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[40px] text-white w-full">
                            Secțiuni tematice
                          </p>
                        </div>
                        <p className="font-['Barlow:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[16px] text-white w-full mt-6">
                          Privește lumea din toate unghiurile
                        </p>
                        <div className="absolute bottom-12 left-12">
                          <DoubleArrowIcon />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* News Section - Now using reusable component */}
        <NewsSection newsItems={newsItems} />

        {/* Media Gallery Section */}
        <div className="bg-white content-stretch flex flex-col gap-9 items-start overflow-clip pb-16 pt-5 px-16 relative w-full">
          <div className="w-full max-w-[1312px] mx-auto">
            {/* Section Title */}
            <div className="content-stretch flex gap-6 items-center relative shrink-0 w-[768px]">
              <p className="font-['Barlow_Semi_Condensed:Bold',sans-serif] leading-[1.2] not-italic relative shrink-0 text-[#231f20] text-[40px] whitespace-nowrap">
                Media
              </p>
              <Link to="/media" className="content-stretch flex gap-[10px] items-center justify-center pt-3 relative shrink-0 group">
                <p className="font-['Barlow_SemiBold:Regular',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#231f20] text-[16px] whitespace-nowrap group-hover:underline">
                  Vezi galeria
                </p>
                <div className="h-4 relative shrink-0 w-[17px]">
                  <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 16">
                    <path d={svgPaths.p3e0b6180} fill="#231F20" />
                  </svg>
                </div>
              </Link>
            </div>

            {/* Gallery Grid - Horizontal Scroll */}
            <div className="content-stretch flex flex-col gap-12 items-start relative shrink-0 w-full mt-9">
              <div className="content-stretch flex gap-8 items-start relative shrink-0 overflow-x-auto">
                {[
                  'https://images.unsplash.com/photo-1760822400484-d7e9e2c6aacc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZXN0aXZhbCUyMGNyb3dkJTIwb3V0ZG9vciUyMGV2ZW50fGVufDF8fHx8MTc3MzgxNzE4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
                  'https://images.unsplash.com/photo-1759659334772-c3a05b8178e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGludGVydmlldyUyMG1pY3JvcGhvbmV8ZW58MXx8fHwxNzczODE3MTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
                  'https://images.unsplash.com/photo-1627782794775-f07d8f3f3855?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwZmVzdGl2YWwlMjBwb3N0ZXIlMjBvdXRkb29yfGVufDF8fHx8MTc3MzgxNzE4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
                  'https://images.unsplash.com/photo-1681893206312-caf3e53dcf44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG0lMjBmZXN0aXZhbCUyMGNpbmVtYSUyMGF1ZGllbmNlfGVufDF8fHx8MTc3MzgxNzE4NHww&ixlib=rb-4.1.0&q=80&w=1080',
                  'https://images.unsplash.com/photo-1765188987985-6a9a0769b79b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaWxtJTIwcHJvamVjdG9yJTIwdmludGFnZSUyMGNpbmVtYXxlbnwxfHx8fDE3NzM4MTcxODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
                  'https://images.unsplash.com/photo-1769693315413-74be314eff1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N1bWVudGFyeSUyMGZpbG1tYWtlciUyMGNhbWVyYSUyMHByb2R1Y3Rpb258ZW58MXx8fHwxNzczODE3MTg1fDA&ixlib=rb-4.1.0&q=80&w=1080',
                  'https://images.unsplash.com/photo-1760822400484-d7e9e2c6aacc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZXN0aXZhbCUyMGNyb3dkJTIwb3V0ZG9vciUyMGV2ZW50fGVufDF8fHx8MTc3MzgxNzE4Nnww&ixlib=rb-4.1.0&q=80&w=1080',
                  'https://images.unsplash.com/photo-1593940256067-fb4acd831804?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWElMjB0aGVhdGVyJTIwc2VhdHMlMjByZWR8ZW58MXx8fHwxNzczODE3MTg2fDA&ixlib=rb-4.1.0&q=80&w=1080',
                ].map((src, index) => (
                  <div key={index} className="relative shrink-0 size-[304px] hover:scale-105 transition-transform duration-300 cursor-pointer overflow-hidden">
                    <img
                      alt={`Gallery ${index + 1}`}
                      className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                      src={src}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>

      {/* Admin Phase Toggle */}
      <div className="fixed bottom-4 right-4 z-[9999]">
        {!showToggle ? (
          <button
            onClick={() => setShowToggle(true)}
            className="bg-gray-800 text-white px-4 py-2 rounded-lg shadow-lg hover:bg-gray-700 transition-colors text-sm font-medium"
            title="Admin: Change festival phase"
          >
            Phase: {phase}
          </button>
        ) : (
          <div className="bg-white border-2 border-gray-800 rounded-lg shadow-xl p-4 min-w-[200px]">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-sm">Festival Phase</h3>
              <button
                onClick={() => setShowToggle(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            <div className="space-y-2">
              <button
                onClick={() => handlePhaseChange('pre-festival')}
                className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                  phase === 'pre-festival'
                    ? 'bg-[#C9302C] text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                Pre-Festival
              </button>
              <button
                onClick={() => handlePhaseChange('festival-live')}
                className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                  phase === 'festival-live'
                    ? 'bg-[#C9302C] text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                Festival Live
              </button>
              <button
                onClick={() => handlePhaseChange('post-festival')}
                className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                  phase === 'post-festival'
                    ? 'bg-[#C9302C] text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                Post-Festival
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}