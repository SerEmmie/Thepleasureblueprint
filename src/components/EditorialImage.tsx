import {useState} from 'react';
import {Image as ImageIcon} from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  caption?: string;
  fallbackLabel?: string;
  className?: string;
  imgClassName?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-[3/4]',
  caption,
  fallbackLabel = 'Editorial Photography',
  className = '',
  imgClassName = '',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#EAE0D0] border border-[#C5A46D]/30 ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover ${imgClassName}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#B80F13]/8 text-[#B80F13]">
            <ImageIcon className="w-7 h-7 stroke-[1.25] text-[#C5A46D] mb-3" aria-hidden="true" />
            <p className="font-serif text-lg italic text-[#302B2A]">{fallbackLabel}</p>
            <p className="mt-1 text-xs text-[#544D4B] max-w-[26ch]">{alt}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 font-serif italic text-sm text-[#544D4B] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
