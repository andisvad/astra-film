import { Link } from "react-router";
import { CategoryBadge } from "./CategoryBadge";

interface FilmCardProps {
  id: string;
  title: string;
  image: string;
  category: string;
  categoryVariant?: 'red' | 'orange' | 'teal' | 'purple' | 'blue' | 'green';
  date?: string;
  time?: string;
  location?: string;
  director?: string;
  duration?: string;
  country?: string;
  year?: string;
  href: string;
  aspectRatio?: 'poster' | 'landscape';
}

export function FilmCard({ 
  title, 
  image, 
  category, 
  categoryVariant = 'red',
  date,
  time,
  location,
  director,
  duration,
  country,
  year,
  href,
  aspectRatio = 'poster'
}: FilmCardProps) {
  return (
    <Link to={href} className="group block">
      <div className="flex flex-col h-full">
        {/* Image Container */}
        <div className={`relative overflow-hidden bg-gray-100 mb-3 ${
          aspectRatio === 'poster' ? 'aspect-[2/3]' : 'aspect-video'
        }`}>
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3">
            <CategoryBadge category={category} variant={categoryVariant} />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-2">
          <h3 className="font-barlow font-bold text-lg leading-tight group-hover:text-[#C9302C] transition-colors line-clamp-2">
            {title}
          </h3>

          {/* Film Details */}
          {(director || duration || country || year) && (
            <div className="flex flex-col gap-1 text-sm text-gray-600">
              {director && <p>Regie: {director}</p>}
              {(duration || country || year) && (
                <p className="flex items-center gap-2">
                  {duration && <span>{duration}</span>}
                  {(duration && (country || year)) && <span>•</span>}
                  {country && <span>{country}</span>}
                  {(country && year) && <span>•</span>}
                  {year && <span>{year}</span>}
                </p>
              )}
            </div>
          )}

          {/* Event Details */}
          {(date || time || location) && (
            <div className="flex flex-col gap-1 text-sm text-gray-600 mt-auto">
              {date && <p className="font-semibold text-gray-900">{date}</p>}
              {time && <p>{time}</p>}
              {location && <p>{location}</p>}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
