import { CategoryBadge } from "./CategoryBadge";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  category?: string;
  categoryVariant?: 'red' | 'orange' | 'teal' | 'purple' | 'blue' | 'green';
  overlay?: boolean;
}

export function PageHero({ 
  title, 
  subtitle, 
  description, 
  image, 
  category,
  categoryVariant = 'red',
  overlay = true 
}: PageHeroProps) {
  return (
    <div className={`relative ${image ? 'min-h-[300px] lg:min-h-[400px]' : ''}`}>
      {image && (
        <>
          <div className="absolute inset-0">
            <img 
              src={image} 
              alt={title}
              className="w-full h-full object-cover"
            />
          </div>
          {overlay && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          )}
        </>
      )}
      
      <div className={`relative ${image ? 'text-white' : 'text-gray-900'} px-4 lg:px-16 py-12 lg:py-20`}>
        <div className="max-w-4xl">
          {category && (
            <div className="mb-4">
              <CategoryBadge category={category} variant={categoryVariant} size="lg" />
            </div>
          )}
          
          {subtitle && (
            <p className={`text-sm lg:text-base font-semibold uppercase tracking-wide mb-3 ${
              image ? 'text-white/90' : 'text-gray-600'
            }`}>
              {subtitle}
            </p>
          )}
          
          <h1 className="font-barlow font-bold text-4xl lg:text-5xl xl:text-6xl leading-tight mb-4">
            {title}
          </h1>
          
          {description && (
            <p className={`text-lg lg:text-xl max-w-2xl ${
              image ? 'text-white/90' : 'text-gray-700'
            }`}>
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
