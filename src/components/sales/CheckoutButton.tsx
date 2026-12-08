import { cx } from "@/components/sales/cx";
import { ArrowRightIcon } from "@/components/sales/Icons";
import { EGG_MANUAL_OFFER } from "@/lib/egg-manual-offer";
import { trackInitiateCheckout } from "@/lib/meta-pixel";

interface CheckoutButtonProps {
  label: string;
  source: string;
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

export function CheckoutButton({
  label,
  source,
  size = "lg",
  fullWidth = false,
  className,
}: CheckoutButtonProps) {
  return (
    <a
      href={EGG_MANUAL_OFFER.checkoutUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackInitiateCheckout(source)}
      className={cx(
        "inline-flex items-center justify-center gap-2.5 rounded-xl bg-gold font-bold tracking-wide text-gold-foreground shadow-sm transition-opacity duration-150 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
        size === "sm" && "min-h-10 px-4 py-2 text-xs sm:text-sm",
        size === "md" && "min-h-12 px-5 py-3 text-sm sm:text-base",
        size === "lg" && "min-h-14 px-6 py-3.5 text-sm sm:px-8 sm:text-base",
        fullWidth && "w-full",
        className,
      )}
    >
      <span className="text-center leading-tight">{label}</span>
      <ArrowRightIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
    </a>
  );
}
