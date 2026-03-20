import { cn } from "@/lib/utils";
import type { ButtonVariant, ButtonSize } from "@/lib/types";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  children: React.ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-aff-red text-white border-[1.5px] border-aff-red hover:bg-[#b82123] transition-colors",
  secondary:
    "bg-af-dark text-white border-[1.5px] border-af-dark hover:bg-[#3a3637] transition-colors",
  outline:
    "bg-transparent border-[1.5px] border-current hover:opacity-80 transition-opacity",
  text:
    "bg-transparent underline decoration-solid underline-offset-2 hover:opacity-70 transition-opacity",
  ghost:
    "bg-transparent hover:opacity-70 transition-opacity",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-5 py-2 text-[14px]",
  md: "px-[30px] py-3 text-[16px]",
  lg: "px-10 py-4 text-[16px]",
};

/**
 * Button — Figma: multiple button variants across cards, CTAs, footer
 * Supports both <button> and <a> rendering via `href` prop.
 */
export function Button({
  variant = "outline",
  size = "md",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center font-body font-semibold leading-[1.5] cursor-pointer whitespace-nowrap",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
