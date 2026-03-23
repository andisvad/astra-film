import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
  size?: number;
}

/**
 * Arrow right icon — small, used in section title links (17×16)
 * Kept as inline SVG so color is controllable via currentColor / className
 */
export function ArrowRightIcon({ className, size = 17 }: IconProps) {
  return (
    <svg
      width={size}
      height={Math.round(size * (16 / 17))}
      viewBox="0 0 17 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
    >
      <path
        d="M1 8H16M16 8L9 1M16 8L9 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Large action arrow — used in hero cards (Figma: 32×29 desktop, 22×20 mobile)
 * Source: /images/icons/Arrow.svg
 * Using <img> to render exact Figma export. Size controlled via width/height props.
 */
export function ArrowActionIcon({ className, size = 32 }: IconProps) {
  return (
    <img
      src="/images/icons/Arrow.svg"
      width={size}
      height={Math.round(size * (20 / 22))}
      alt=""
      aria-hidden="true"
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}

/**
 * Menu / hamburger icon — navbar (30×30)
 * Source: /images/icons/Burger_menu.svg
 */
export function MenuIcon({ className, size = 30 }: IconProps) {
  return (
    <img
      src="/images/icons/Burger_menu.svg"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}

/**
 * Close / X icon — burger menu close button (30×30)
 * Source: /images/icons/Burger_menu_close.svg
 */
export function CloseIcon({ className, size = 30 }: IconProps) {
  return (
    <img
      src="/images/icons/Burger_menu_close.svg"
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}

/**
 * Facebook icon — footer social links (24×24)
 * Source: /images/icons/FB-icon.svg
 */
export function FacebookIcon({ className, size = 24 }: IconProps) {
  return (
    <img
      src="/images/icons/FB-icon.svg"
      width={size}
      height={size}
      alt="Facebook"
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}

/**
 * Instagram icon — footer social links (24×24)
 * Source: /images/icons/Insta-icon.svg
 */
export function InstagramIcon({ className, size = 24 }: IconProps) {
  return (
    <img
      src="/images/icons/Insta-icon.svg"
      width={size}
      height={size}
      alt="Instagram"
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}

/**
 * TikTok icon — footer social links (24×24)
 * Source: /images/icons/TikTok-icon.svg
 */
export function TikTokIcon({ className, size = 24 }: IconProps) {
  return (
    <img
      src="/images/icons/TikTok-icon.svg"
      width={size}
      height={size}
      alt="TikTok"
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}

/**
 * YouTube icon — footer social links (24×24)
 * Source: /images/icons/Youtube-icon.svg
 */
export function YouTubeIcon({ className, size = 24 }: IconProps) {
  return (
    <img
      src="/images/icons/Youtube-icon.svg"
      width={size}
      height={size}
      alt="YouTube"
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}

/** Grid view icon — kept as inline SVG (no Figma export needed) */
export function GridIcon({ className, size = 18 }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
    >
      <rect x="0" y="0" width="7" height="7" rx="1" fill="currentColor" />
      <rect x="11" y="0" width="7" height="7" rx="1" fill="currentColor" />
      <rect x="0" y="11" width="7" height="7" rx="1" fill="currentColor" />
      <rect x="11" y="11" width="7" height="7" rx="1" fill="currentColor" />
    </svg>
  );
}
