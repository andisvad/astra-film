import { Calendar, MapPin, Clock } from "lucide-react";

interface EventDetailsCardProps {
  dates?: string;
  time?: string;
  location?: string;
  buttonText?: string;
  buttonVariant?: 'primary' | 'secondary' | 'white';
  onButtonClick?: () => void;
}

export function EventDetailsCard({ 
  dates, 
  time, 
  location, 
  buttonText,
  buttonVariant = 'white',
  onButtonClick 
}: EventDetailsCardProps) {
  const buttonStyles = {
    primary: 'bg-[#C9302C] text-white hover:bg-[#A52824]',
    secondary: 'bg-[#F39200] text-white hover:bg-[#D17F00]',
    white: 'bg-white text-gray-900 border-2 border-gray-900 hover:bg-gray-100',
  };

  return (
    <div className="bg-[#F5F5F5] border border-gray-200 p-6 lg:p-8">
      <div className="space-y-4">
        {dates && (
          <div className="flex items-start gap-3">
            <Calendar size={20} className="text-gray-700 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-600 mb-1">Data</p>
              <p className="font-barlow font-bold text-lg">{dates}</p>
            </div>
          </div>
        )}

        {time && (
          <div className="flex items-start gap-3">
            <Clock size={20} className="text-gray-700 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-600 mb-1">Ora</p>
              <p className="font-barlow font-semibold">{time}</p>
            </div>
          </div>
        )}

        {location && (
          <div className="flex items-start gap-3">
            <MapPin size={20} className="text-gray-700 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-600 mb-1">Locație</p>
              <p className="font-barlow font-semibold">{location}</p>
            </div>
          </div>
        )}

        {buttonText && (
          <button 
            onClick={onButtonClick}
            className={`w-full py-3 px-6 font-barlow font-bold uppercase text-sm transition-colors ${buttonStyles[buttonVariant]}`}
          >
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
}
