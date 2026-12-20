import {ArrowUpRight} from 'lucide-react';
import {SELAR_CHECKOUT_URL, isSelarCheckoutConfigured} from '../config/product';

export interface PurchaseButtonProps {
  label: string;
  variant?: 'primary' | 'inverse' | 'compact' | 'outline';
  fullWidth?: boolean;
  onUnconfiguredClick: () => void;
  className?: string;
}

export function PurchaseButton({
  label,
  variant = 'primary',
  fullWidth = false,
  onUnconfiguredClick,
  className = '',
}: PurchaseButtonProps) {
  const configured = isSelarCheckoutConfigured();

  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 font-sans font-medium tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#C5A46D]';

  const variantStyles: Record<NonNullable<PurchaseButtonProps['variant']>, string> = {
    primary:
      'bg-[#B80F13] text-[#FFFFFF] border border-[#B80F13] hover:bg-[#960C0F] hover:border-[#960C0F] px-7 py-4 text-xs sm:text-[13px] min-h-[48px]',
    inverse:
      'bg-[#F4EBDD] text-[#B80F13] border border-[#C5A46D] hover:bg-[#FFFFFF] hover:text-[#7A090C] px-8 py-4 text-xs sm:text-[13px] min-h-[48px]',
    compact:
      'bg-[#B80F13] text-[#FFFFFF] border border-[#B80F13] hover:bg-[#960C0F] px-5 py-2.5 text-[11px] min-h-[40px]',
    outline:
      'bg-transparent text-[#B80F13] border border-[#B80F13] hover:bg-[#B80F13] hover:text-[#FFFFFF] px-6 py-3.5 text-xs min-h-[44px]',
  };

  const widthClass = fullWidth ? 'w-full' : '';
  const combinedClass = `${baseStyles} ${variantStyles[variant]} ${widthClass} ${className}`.trim();

  if (configured) {
    return (
      <a
        href={SELAR_CHECKOUT_URL}
        target="_self"
        className={combinedClass}
        data-selar-cta="configured"
      >
        <span>{label}</span>
        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onUnconfiguredClick}
      className={combinedClass}
      data-selar-cta="pending-configuration"
      aria-haspopup="dialog"
    >
      <span>{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-80" aria-hidden="true" />
    </button>
  );
}
