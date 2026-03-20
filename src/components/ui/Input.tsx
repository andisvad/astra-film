import { cn } from "@/lib/utils";
import { ArrowRightIcon } from "@/components/ui/icons";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  showArrow?: boolean;
}

/**
 * Input — Figma: newsletter text input (white bg, 60px height, 20px horizontal padding)
 * Arrow icon on right side for submit indication.
 */
export function Input({ showArrow = false, className, ...props }: InputProps) {
  return (
    <div
      className={cn(
        "flex items-center bg-white h-[60px] px-5 py-3 w-full",
        className
      )}
    >
      <input
        className="flex-1 font-body text-[16px] leading-[1.5] text-af-dark placeholder:text-af-text-muted bg-transparent outline-none min-w-0"
        {...props}
      />
      {showArrow && (
        <ArrowRightIcon className="text-af-dark ml-3" />
      )}
    </div>
  );
}
