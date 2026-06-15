import { cn } from "@/lib/utils";

/**
 * Icon system — AFF 2025
 *
 * Uses Material Symbols Sharp (self-hosted via npm `material-symbols`).
 * All UI icons share a single variable font — weight, fill, size controlled via props.
 *
 * Usage:
 *   <Icon name="arrow_forward" />
 *   <Icon name="calendar_month" size={20} weight={500} />
 *   <Icon name="play_arrow" fill={1} className="text-white" />
 *
 * Icon names: https://fonts.google.com/icons  (use the Sharp variant)
 *
 * Social / brand logos stay as <img> — geometry fixed by brand guidelines.
 */

/* ─── Core Icon component ─────────────────────────────────── */

/** AFF-wide default icon weight — change here to restyle all icons at once */
export const AFF_ICON_WEIGHT = 400 as const;

export interface IconProps {
  /** Material Symbols icon name (snake_case), e.g. "arrow_forward" */
  name: string;
  /** Font size in px — also sets optical size axis (opsz) */
  size?: number;
  /** Fill axis: 0 = outline, 1 = filled */
  fill?: 0 | 1;
  /** Weight axis: 100–700. Defaults to AFF_ICON_WEIGHT (400) */
  weight?: 100 | 200 | 300 | 400 | 500 | 600 | 700;
  /** Grade axis: -25 | 0 | 200 */
  grade?: -25 | 0 | 200;
  className?: string;
  "aria-label"?: string;
}

export function Icon({
  name,
  size = 24,
  fill = 0,
  weight = AFF_ICON_WEIGHT,
  grade = 0,
  className,
  "aria-label": ariaLabel,
}: IconProps) {
  return (
    <span
      className={cn("material-symbols-sharp shrink-0 select-none leading-none", className)}
      style={{
        fontSize: size,
        fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${size}`,
      }}
      aria-hidden={ariaLabel ? undefined : "true"}
      aria-label={ariaLabel}
      role={ariaLabel ? "img" : undefined}
    >
      {name}
    </span>
  );
}

/* ─── Named convenience exports ──────────────────────────────
   Keeps existing import paths working during migration.
   Each wrapper passes the correct icon name + AFF-specific defaults.
──────────────────────────────────────────────────────────── */

type SimpleIconProps = Omit<IconProps, "name">;

// Navigation & Actions
export const ArrowRightIcon  = (p: SimpleIconProps) => <Icon name="arrow_forward"   {...p} />;
export const ArrowActionIcon = (p: SimpleIconProps) => <Icon name="arrow_forward"   size={32} {...p} />;
export const PlayIcon        = (p: SimpleIconProps) => <Icon name="play_arrow"      fill={1}  {...p} />;
export const MenuIcon        = (p: SimpleIconProps) => <Icon name="menu"            {...p} />;
export const CloseIcon       = (p: SimpleIconProps) => <Icon name="close"           {...p} />;
export const ChevronRightIcon= (p: SimpleIconProps) => <Icon name="chevron_right"   {...p} />;
export const ChevronDownIcon = (p: SimpleIconProps) => <Icon name="expand_more"     {...p} />;
export const CaretDownIcon   = (p: SimpleIconProps) => <Icon name="arrow_drop_down" {...p} />;
export const CloseXIcon      = (p: SimpleIconProps) => <Icon name="close"           {...p} />;
export const FilterIcon      = (p: SimpleIconProps) => <Icon name="filter_list"     {...p} />;

// Program & Ticketing
export const GridIcon         = (p: SimpleIconProps) => <Icon name="grid_view"          fill={1} {...p} />;
export const CalendarViewIcon = (p: SimpleIconProps) => <Icon name="grid_view"          fill={1} {...p} />;
export const ListViewIcon     = (p: SimpleIconProps) => <Icon name="view_list"          fill={1} {...p} />;
export const TicketIcon       = (p: SimpleIconProps) => <Icon name="confirmation_number" {...p} />;
export const CartIcon         = (p: SimpleIconProps) => <Icon name="shopping_cart"      {...p} />;
export const StoreIcon        = (p: SimpleIconProps) => <Icon name="storefront"         {...p} />;
export const CalendarIcon     = (p: SimpleIconProps) => <Icon name="calendar_today"     {...p} />;
export const CalendarAltIcon  = (p: SimpleIconProps) => <Icon name="calendar_month"     {...p} />;

// Contact & Utility
export const MapIcon     = (p: SimpleIconProps) => <Icon name="location_on"  {...p} />;
export const EnvelopeIcon= (p: SimpleIconProps) => <Icon name="mail"         {...p} />;
export const PhoneIcon   = (p: SimpleIconProps) => <Icon name="phone"        {...p} />;
export const MessageIcon = (p: SimpleIconProps) => <Icon name="chat"         {...p} />;
export const TrashIcon   = (p: SimpleIconProps) => <Icon name="delete"       {...p} />;
export const MoneyIcon   = (p: SimpleIconProps) => <Icon name="payments"     {...p} />;
export const LinkAltIcon = (p: SimpleIconProps) => <Icon name="open_in_new"  {...p} />;

/* ─── Social / brand logos — remain as <img> ─────────────── */

function ImgIcon({
  src,
  alt,
  size,
  className,
}: {
  src: string;
  alt: string;
  size: number;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      width={size}
      height={size}
      alt={alt}
      className={cn("shrink-0", className)}
      draggable={false}
    />
  );
}

export function FacebookIcon({ className, size = 24 }: SimpleIconProps) {
  return <ImgIcon src="/images/icons/facebook-icon.svg" alt="Facebook" size={size ?? 24} className={className} />;
}
export function InstagramIcon({ className, size = 24 }: SimpleIconProps) {
  return <ImgIcon src="/images/icons/Insta-icon.svg" alt="Instagram" size={size ?? 24} className={className} />;
}
export function TikTokIcon({ className, size = 24 }: SimpleIconProps) {
  return <ImgIcon src="/images/icons/TikTok-icon.svg" alt="TikTok" size={size ?? 24} className={className} />;
}
export function YouTubeIcon({ className, size = 24 }: SimpleIconProps) {
  return <ImgIcon src="/images/icons/Youtube-icon.svg" alt="YouTube" size={size ?? 24} className={className} />;
}
export function LinkedInIcon({ className, size = 24 }: SimpleIconProps) {
  return <ImgIcon src="/images/icons/linkedin-icon.svg" alt="LinkedIn" size={size ?? 24} className={className} />;
}
export function XTwitterIcon({ className, size = 24 }: SimpleIconProps) {
  return <ImgIcon src="/images/icons/x-twitter-icon.svg" alt="X" size={size ?? 24} className={className} />;
}
export function GoogleIcon({ className, size = 24 }: SimpleIconProps) {
  return <ImgIcon src="/images/icons/google-icon.svg" alt="Google" size={size ?? 24} className={className} />;
}
