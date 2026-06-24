import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  linkText?: string;
  linkHref?: string;
  centered?: boolean;
}

export function SectionHeader({ 
  title, 
  subtitle, 
  linkText, 
  linkHref, 
  centered = false 
}: SectionHeaderProps) {
  return (
    <div className={`mb-8 lg:mb-12 ${centered ? 'text-center' : ''}`}>
      <div className={`flex ${centered ? 'justify-center' : 'justify-between'} items-end gap-4 mb-3`}>
        <h2 className="font-barlow font-bold text-3xl lg:text-4xl uppercase">
          {title}
        </h2>
        {linkText && linkHref && !centered && (
          <Link 
            to={linkHref}
            className="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-[#C9302C] transition-colors group whitespace-nowrap"
          >
            {linkText}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        )}
      </div>
      {subtitle && (
        <p className="text-gray-600 text-lg max-w-3xl">
          {subtitle}
        </p>
      )}
      {linkText && linkHref && centered && (
        <Link 
          to={linkHref}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-[#C9302C] transition-colors group mt-4"
        >
          {linkText}
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  );
}
