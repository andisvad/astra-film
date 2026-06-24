interface CategoryBadgeProps {
  category: string;
  variant?: 'red' | 'orange' | 'teal' | 'purple' | 'blue' | 'green';
  size?: 'sm' | 'md' | 'lg';
}

export function CategoryBadge({ category, variant = 'red', size = 'md' }: CategoryBadgeProps) {
  const variants = {
    red: 'bg-[#C9302C] text-white',
    orange: 'bg-[#F39200] text-white',
    teal: 'bg-[#00A896] text-white',
    purple: 'bg-[#7B2CBF] text-white',
    blue: 'bg-[#023E8A] text-white',
    green: 'bg-[#2D6A4F] text-white',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  return (
    <span 
      className={`inline-block font-barlow font-semibold uppercase tracking-wide ${variants[variant]} ${sizes[size]}`}
    >
      {category}
    </span>
  );
}
