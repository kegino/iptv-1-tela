import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "sage" | "ghost" | "light";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F5F0]";

const variants = {
  primary:
    "bg-[#C25934] text-white shadow-[0_10px_24px_-8px_rgba(194,89,52,0.45)] hover:bg-[#AD4D2B]",
  secondary:
    "bg-white text-[#1B2620] border border-[#E7E0D6] hover:bg-[#EFECE6] hover:border-[#D7CDC0]",
  whatsapp:
    "bg-[#16A34A] text-white shadow-[0_10px_24px_-8px_rgba(22,163,74,0.4)] hover:bg-[#15803D]",
  sage:
    "bg-[#3D6B59] text-white shadow-[0_10px_24px_-8px_rgba(61,107,89,0.35)] hover:bg-[#315849]",
  ghost:
    "text-[#1B2620] border border-[#E7E0D6] bg-transparent hover:bg-[#EFECE6]",
  light:
    "bg-[#F8F5F0] text-[#1B2620] hover:bg-white shadow-sm",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-base",
};

export function WhatsAppButton({
  href,
  keyword = "IPTV 1 Tela",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} — IPTV 1 Tela`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-4.5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
