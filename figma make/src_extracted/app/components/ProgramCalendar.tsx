import { useState } from 'react';
import { Screening, getFestivalDates, formatDate, formatShortDate } from '@/data/mockScreenings';
import { CategoryBadge } from './CategoryBadge';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { Link } from 'react-router';

interface ProgramCalendarProps {
  screenings: Screening[];
}

export function ProgramCalendar({ screenings }: ProgramCalendarProps) {
  const festivalDates = getFestivalDates();
  const [selectedDate, setSelectedDate] = useState(festivalDates[0]);

  // Filter screenings by selected date
  const dayScreenings = screenings.filter(s => s.date === selectedDate);

  // Group by time
  const screeningsByTime = dayScreenings.reduce((acc, screening) => {
    if (!acc[screening.time]) {
      acc[screening.time] = [];
    }
    acc[screening.time].push(screening);
    return acc;
  }, {} as Record<string, Screening[]>);

  const times = Object.keys(screeningsByTime).sort();

  return (
    <div className="min-h-screen bg-white">
      {/* Date selector */}
      <div className="border-b border-gray-200 bg-white sticky top-[82px] z-40">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-4 scrollbar-hide">
            {festivalDates.map(date => {
              const isSelected = date === selectedDate;
              return (
                <button
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`
                    flex-shrink-0 px-6 py-3 rounded-lg font-semibold transition-all
                    ${isSelected 
                      ? 'bg-[#C9302C] text-white' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
                  `}
                >
                  <div className="text-center">
                    <div className="text-sm">{formatShortDate(date)}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected date header */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-[#C9302C]" />
            <h2 className="text-2xl font-bold">{formatDate(selectedDate)}</h2>
          </div>
          <p className="text-gray-600 mt-2">{dayScreenings.length} proiecții programate</p>
        </div>
      </div>

      {/* Calendar grid */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <div className="space-y-8">
          {times.map(time => (
            <div key={time} className="border-l-4 border-[#C9302C] pl-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-gray-500" />
                <h3 className="text-xl font-bold">{time}</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {screeningsByTime[time].map(screening => (
                  <Link
                    key={screening.id}
                    to={`/film/${screening.filmId}`}
                    className="group bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    {/* Film image */}
                    <div className="aspect-video overflow-hidden bg-gray-100">
                      <img
                        src={screening.filmImage}
                        alt={screening.filmTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    {/* Film details */}
                    <div className="p-4">
                      <div className="mb-2">
                        <CategoryBadge
                          category={screening.category}
                          variant={screening.categoryVariant}
                          size="sm"
                        />
                      </div>

                      <h4 className="font-bold text-lg mb-2 group-hover:text-[#C9302C] transition-colors line-clamp-2">
                        {screening.filmTitle}
                      </h4>

                      <div className="text-sm text-gray-600 space-y-1">
                        <p>de {screening.director}</p>
                        <p>{screening.duration}</p>
                        
                        <div className="flex items-start gap-2 pt-2 border-t border-gray-100 mt-2">
                          <MapPin className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                          <p className="text-xs">{screening.venueShort}</p>
                        </div>
                      </div>

                      {/* Tags */}
                      {(screening.hasQA || screening.hasDocTalk || screening.isDocSchool) && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {screening.hasQA && (
                            <span className="text-xs bg-[#C9302C] text-white px-2 py-1 rounded">
                              Q&A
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
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        {dayScreenings.length === 0 && (
          <div className="text-center py-16">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Nu există proiecții programate pentru această zi</p>
          </div>
        )}
      </div>
    </div>
  );
}
