import {useEffect, useState} from 'react';
import {PRODUCT_CONFIG} from '../config/product';
import {PurchaseButton} from './PurchaseButton';

interface MobileStickyBarProps {
  onUnconfiguredClick: () => void;
}

export function MobileStickyBar({onUnconfiguredClick}: MobileStickyBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 540);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-label="Quick purchase bar"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF5EC]/96 backdrop-blur-sm border-t border-[#C5A46D]/45 px-4 py-2.5 shadow-[0_-8px_24px_-12px_rgba(48,43,42,0.22)]"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-serif text-base font-medium text-[#B80F13] truncate leading-tight">
            {PRODUCT_CONFIG.title}
          </p>
          <p className="font-sans text-[11px] text-[#544D4B] tabular-nums truncate">
            {PRODUCT_CONFIG.price.formatted} · {PRODUCT_CONFIG.launchDate}
          </p>
        </div>

        <PurchaseButton
          label="Get Copy"
          variant="compact"
          onUnconfiguredClick={onUnconfiguredClick}
        />
      </div>
    </div>
  );
}
