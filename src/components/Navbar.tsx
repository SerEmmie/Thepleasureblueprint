import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {PRODUCT_CONFIG} from '../config/product';
import {NAV_LINKS} from '../data/content';
import {PurchaseButton} from './PurchaseButton';

interface NavbarProps {
  onUnconfiguredClick: () => void;
}

export function Navbar({onUnconfiguredClick}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#F4EBDD]/95 backdrop-blur-sm border-b border-[#C5A46D]/30">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line editorial wordmark */}
        <a
          href="#top"
          className="font-serif text-xl sm:text-2xl font-medium tracking-[0.02em] text-[#B80F13] whitespace-nowrap shrink-0"
        >
          {PRODUCT_CONFIG.title}
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-[13px] font-sans font-normal text-[#302B2A]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[#302B2A] hover:text-[#B80F13] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1px] after:bg-[#C5A46D] hover:after:w-full after:transition-all after:duration-200"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block">
            <PurchaseButton
              label="Get the Book"
              variant="compact"
              onUnconfiguredClick={onUnconfiguredClick}
            />
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden w-11 h-11 flex items-center justify-center text-[#B80F13] hover:bg-[#B80F13]/8 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden bg-[#FAF5EC] border-t border-[#C5A46D]/30 px-5 sm:px-8 py-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#C5A46D]/25">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 font-serif text-xl text-[#302B2A] hover:text-[#B80F13] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-6 pt-5 border-t border-[#C5A46D]/30">
            <PurchaseButton
              label="Get The Pleasure Blueprint"
              variant="primary"
              fullWidth
              onUnconfiguredClick={() => {
                setMobileMenuOpen(false);
                onUnconfiguredClick();
              }}
            />
            <p className="mt-3 text-center text-xs text-[#544D4B] tabular-nums">
              {PRODUCT_CONFIG.price.formatted} · Launching {PRODUCT_CONFIG.launchDate}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
