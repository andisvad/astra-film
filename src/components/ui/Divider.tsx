import { cn } from "@/lib/utils";

interface DividerProps {
  className?: string;
}

/**
 * Divider — Figma: 1px horizontal line in footer credits section
 */
export function Divider({ className }: DividerProps) {
  return (
    <hr
      className={cn(
        "w-full border-0 border-t border-af-dark/20 h-0",
        className
      )}
    />
  );
}
