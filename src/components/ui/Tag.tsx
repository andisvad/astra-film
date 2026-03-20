import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  color?: string;
  className?: string;
}

/**
 * Tag — Figma: red badge overlay on news/blog cards
 * Default: #D22729 background, white semibold 14px text, 10px padding
 */
export function Tag({ children, color = "bg-aff-red", className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-start p-[10px] text-[14px] font-body font-semibold leading-[1.5] text-white whitespace-nowrap",
        color,
        className
      )}
    >
      {children}
    </span>
  );
}
