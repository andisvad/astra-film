import { useState } from 'react';
import { Screening, getFestivalDates, formatDate } from '@/data/mockScreenings';
import { CategoryBadge } from './CategoryBadge';
import { Clock, MapPin, Calendar, ChevronRight } from 'lucide-react';
import { Link } from 'react-router';

interface ProgramListProps {
  screenings: Screening[];
}

export function ProgramList({ screenings }: ProgramListProps) {
  const festivalDates = getFestivalDates();

  // Group screenings by date
  const screeningsByDate = festivalDates.map(date => ({
    date,
    screenings: screenings.filter(s => s.date === date).sort((a, b) => a.time.localeCompare(b.time))
  }));

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-8">
        <div className="space-y-12">
          {screeningsByDate.map(({ date, screenings: dayScreenings }) => (
            <div key={date}>
              {/* Date header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b-2 border-[#C9302C]">
                <Calendar className="w-6 h-6 text-[#C9302C]" />
                <h2 className="text-2xl font-bold">{formatDate(date)}</h2>
                <span className="ml-auto text-gray-500 text-sm">
                  {dayScreenings.length} {dayScreenings.length === 1 ? 'proiecție' : 'proiecții'}
                </span>
              </div>

              {/* Screenings list */}
              <div className="space-y-3">
                {dayScreenings.map(screening => (
                  <Link
                    key={screening.id}
                    to={`/film/${screening.filmId}`}
                    className="group block bg-white border border-gray-200 rounded-lg hover:shadow-md hover:border-[#C9302C] transition-all"
                  >
                    <div className="flex flex-col md:flex-row gap-4 p-4">
                      {/* Time */}
                      <div className="flex-shrink-0 md:w-24">
                        <div className="flex items-center gap-2 text-[#C9302C] font-bold">
                          <Clock className="w-4 h-4" />
                          <span className="text-lg">{screening.time}</span>
                        </div>
                      </div>

                      {/* Film poster */}
                      <div className="flex-shrink-0 w-24 h-36 md:w-20 md:h-28 rounded overflow-hidden bg-gray-100">
                        <img
                          src={screening.filmImage}
                          alt={screening.filmTitle}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>

                      {/* Film info */}
                      <div className="flex-1 min-w-0">
                        <div className="mb-2">
                          <CategoryBadge
                            category={screening.category}
                            variant={screening.categoryVariant}
                            size="sm"
                          />
                        </div>

                        <h3 className="font-bold text-xl mb-1 group-hover:text-[#C9302C] transition-colors">
                          {screening.filmTitle}
                        </h3>

                        <div className="text-sm text-gray-600 space-y-1">
                          <p>de {screening.director}</p>
                          <p>{screening.duration}</p>
                        </div>

                        {/* Tags */}
                        {(screening.hasQA || screening.hasDocTalk || screening.isDocSchool) && (
                          <div className="flex flex-wrap gap-2 mt-2">
                            {screening.hasQA && (
                              <span className="text-xs bg-[#C9302C] text-white px-2 py-1 rounded">
                                Q&A cu echipa
                              </span>
                            )}
                            {screening.hasDocTalk && (
                              <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded">
                                DocTalk
                              </span>
                            )}
                            {screening.isDocSchool && (
                              <span className="text-xs bg-[#F39200] text-white px-2 py-1 rounded">
                                DocSchool
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Venue */}
                      <div className="flex-shrink-0 md:w-48 flex md:flex-col items-start md:items-end justify-between md:justify-start gap-2">
                        <div className="flex items-start gap-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <span className="md:text-right">{screening.venueShort}</span>
                        </div>

                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-[#C9302C] transition-colors md:mt-auto" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {dayScreenings.length === 0 && (
                <p className="text-center text-gray-500 py-8">
                  Nu există proiecții programate pentru această zi
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
