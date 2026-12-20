import {useEffect} from 'react';
import {X} from 'lucide-react';

export interface NoticeModalContent {
  eyebrow: string;
  title: string;
  body: string;
  detail?: string;
}

interface NoticeModalProps {
  content: NoticeModalContent | null;
  onClose: () => void;
}

export function NoticeModal({content, onClose}: NoticeModalProps) {
  useEffect(() => {
    if (!content) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [content, onClose]);

  if (!content) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#302B2A]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FAF5EC] border border-[#C5A46D]/60 p-7 sm:p-9 shadow-[0_24px_60px_-20px_rgba(48,43,42,0.5)] text-[#302B2A]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close notice"
          className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-[#544D4B] hover:text-[#B80F13] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
        </button>

        <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#B80F13] font-medium mb-3">
          {content.eyebrow}
        </p>

        <h3
          id="notice-modal-title"
          className="font-serif text-3xl text-[#302B2A] leading-tight pr-8"
        >
          {content.title}
        </h3>

        <div className="w-12 h-[1px] bg-[#C5A46D] my-5" aria-hidden="true" />

        <p className="font-sans text-sm leading-relaxed text-[#544D4B]">{content.body}</p>

        {content.detail && (
          <div className="mt-5 p-4 bg-[#F4EBDD] border border-[#C5A46D]/40 text-xs leading-relaxed text-[#302B2A] font-sans">
            {content.detail}
          </div>
        )}

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-[#B80F13] text-[#FFFFFF] font-sans text-xs tracking-[0.14em] uppercase hover:bg-[#960C0F] transition-colors cursor-pointer min-h-[40px]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
