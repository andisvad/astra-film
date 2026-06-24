import { Filter, X } from 'lucide-react';
import { useState } from 'react';

export interface FilterOptions {
  category: string;
  venue: string;
  hasQA: boolean;
  hasDocTalk: boolean;
  isDocSchool: boolean;
}

interface ProgramFiltersProps {
  filters: FilterOptions;
  onChange: (filters: FilterOptions) => void;
  onReset: () => void;
}

const categories = [
  { value: '', label: 'Toate categoriile' },
  { value: 'competitive', label: 'Competiționale', variant: 'red' },
  { value: 'thematic', label: 'Secțiuni tematice', variant: 'purple' },
  { value: 'docschool', label: 'DocSchool', variant: 'orange' },
  { value: 'author-portrait', label: 'Portret de autor', variant: 'teal' },
];

const venues = [
  { value: '', label: 'Toate locațiile' },
  { value: 'Thalia', label: 'Sala Thalia' },
  { value: 'Radu Stanca', label: 'Radu Stanca' },
  { value: 'Gong', label: 'Teatrul Gong' },
  { value: 'Casa Cultură', label: 'Casa de Cultură' },
  { value: 'ASTRA', label: 'Muzeul ASTRA' },
];

export function ProgramFilters({ filters, onChange, onReset }: ProgramFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasActiveFilters = 
    filters.category !== '' || 
    filters.venue !== '' || 
    filters.hasQA || 
    filters.hasDocTalk || 
    filters.isDocSchool;

  const activeFilterCount = [
    filters.category !== '',
    filters.venue !== '',
    filters.hasQA,
    filters.hasDocTalk,
    filters.isDocSchool,
  ].filter(Boolean).length;

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        {/* Filter toggle button */}
        <div className="py-4 flex items-center justify-between">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-gray-700 hover:text-[#C9302C] transition-colors"
          >
            <Filter className="w-5 h-5" />
            <span className="font-semibold">Filtrează</span>
            {activeFilterCount > 0 && (
              <span className="bg-[#C9302C] text-white text-xs px-2 py-1 rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>

          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#C9302C] transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Resetează filtre</span>
            </button>
          )}
        </div>

        {/* Filter options */}
        {isExpanded && (
          <div className="pb-6 space-y-6 border-t border-gray-100 pt-6">
            {/* Category filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Categorie
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
                {categories.map(cat => (
                  <button
                    key={cat.value}
                    onClick={() => onChange({ ...filters, category: cat.value })}
                    className={`
                      px-4 py-2 rounded-lg text-sm font-medium transition-all
                      ${filters.category === cat.value
                        ? 'bg-[#C9302C] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }
                    `}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Venue filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Locație
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
                {venues.map(venue => (
                  <button
                    key={venue.value}
                    onClick={() => onChange({ ...filters, venue: venue.value })}
                    className={`
                      px-4 py-2 rounded-lg text-sm font-medium transition-all
                      ${filters.venue === venue.value
                        ? 'bg-[#C9302C] text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }
                    `}
                  >
                    {venue.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Special events */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Evenimente speciale
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => onChange({ ...filters, hasQA: !filters.hasQA })}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${filters.hasQA
                      ? 'bg-[#C9302C] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  Q&A cu echipa
                </button>
                <button
                  onClick={() => onChange({ ...filters, hasDocTalk: !filters.hasDocTalk })}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${filters.hasDocTalk
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  DocTalk
                </button>
                <button
                  onClick={() => onChange({ ...filters, isDocSchool: !filters.isDocSchool })}
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-all
                    ${filters.isDocSchool
                      ? 'bg-[#F39200] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  DocSchool
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
