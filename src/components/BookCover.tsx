import {useState} from 'react';
import {PRODUCT_CONFIG} from '../config/product';

interface BookCoverProps {
  size?: 'hero' | 'medium' | 'compact';
  side?: 'front' | 'back';
  onDarkSurface?: boolean;
}

export function BookCover({
  size = 'hero',
  side = 'front',
  onDarkSurface = false,
}: BookCoverProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const imageSrc =
    side === 'back'
      ? PRODUCT_CONFIG.assets.officialBackCoverUrl
      : PRODUCT_CONFIG.assets.officialCoverUrl;

  const altText =
    side === 'back'
      ? `${PRODUCT_CONFIG.title} official back cover featuring book overview and author biography of ${PRODUCT_CONFIG.author.name}`
      : `${PRODUCT_CONFIG.title} official book cover by ${PRODUCT_CONFIG.author.name}, ${PRODUCT_CONFIG.author.designation}`;

  const sizeClasses: Record<NonNullable<BookCoverProps['size']>, string> = {
    hero: 'w-full max-w-[340px] sm:max-w-[385px] lg:max-w-[405px]',
    medium: 'w-full max-w-[295px] sm:max-w-[335px]',
    compact: 'w-full max-w-[240px] sm:max-w-[270px]',
  };

  return (
    <figure className={`m-0 mx-auto ${sizeClasses[size]}`}>
      <div className="relative">
        {/* Subtle champagne gold architectural offset frame */}
        <div
          aria-hidden="true"
          className={`absolute -inset-3 border pointer-events-none ${
            onDarkSurface ? 'border-[#C5A46D]/40' : 'border-[#C5A46D]/50'
          }`}
        />

        {/* Physical edition page-block illusion on right edge */}
        <div
          aria-hidden="true"
          className="absolute top-[7px] bottom-[7px] -right-[10px] w-[10px] bg-gradient-to-r from-[#DFD3C0] via-[#FBF6EE] to-[#D4C5AF] border-y border-r border-[#C5A46D]/45"
        />

        {/* Book Cover Face */}
        <div
          className={`relative aspect-[2/3] w-full overflow-hidden bg-[#B80F13] ${
            onDarkSurface
              ? 'shadow-[0_30px_64px_-16px_rgba(18,4,8,0.78)]'
              : 'shadow-[0_28px_56px_-18px_rgba(48,43,42,0.38)]'
          }`}
        >
          {!imageFailed ? (
            <img
              src={imageSrc}
              alt={altText}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className="w-full h-full object-cover object-center"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#F4EBDD] bg-[#B80F13]">
              <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#C5A46D] mb-3">
                A Practical Guide &amp; Workbook
              </p>
              <p className="font-serif text-3xl leading-tight">{PRODUCT_CONFIG.title}</p>
              <div className="w-10 h-[1px] bg-[#C5A46D] my-4" aria-hidden="true" />
              <p className="font-sans text-xs tracking-[0.18em] uppercase">
                {PRODUCT_CONFIG.author.name}
              </p>
            </div>
          )}

          {/* Subtle realistic left-edge spine crease highlight */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-black/22 via-white/15 to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-3.5 w-[1px] bg-black/12 pointer-events-none"
          />
        </div>
      </div>
    </figure>
  );
}
