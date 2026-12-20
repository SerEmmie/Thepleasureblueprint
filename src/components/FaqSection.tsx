import {useState} from 'react';
import {Minus, Plus} from 'lucide-react';
import {FAQ_ITEMS} from '../data/content';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-24 sm:py-32 bg-[#F4EBDD]"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#B80F13] font-medium mb-4">
              Frequently Asked Questions
            </p>
            <h2
              id="faq-heading"
              className="font-serif text-4xl sm:text-[44px] text-[#302B2A] leading-[1.1] font-medium"
            >
              Clear Answers Before You Begin.
            </h2>
            <div className="w-12 h-[1px] bg-[#C5A46D] my-6" aria-hidden="true" />
            <p className="font-sans text-sm leading-[1.75] text-[#544D4B]">
              Everything you need to know about the book, its educational approach, launch details,
              and purchasing through Selar.
            </p>
          </div>

          {/* Right Accessible Accordion List */}
          <div className="lg:col-span-8 border-t border-[#C5A46D]/45 divide-y divide-[#C5A46D]/35">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id} className="py-1">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full py-6 flex items-start justify-between gap-6 text-left group cursor-pointer"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-serif italic text-base text-[#A98850] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-serif text-2xl sm:text-[26px] text-[#302B2A] group-hover:text-[#B80F13] transition-colors leading-snug">
                          {item.question}
                        </span>
                      </span>

                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-8 h-8 flex items-center justify-center shrink-0 text-[#B80F13] border border-[#C5A46D]/45 group-hover:border-[#B80F13] transition-colors"
                      >
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5 stroke-[1.75]" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 stroke-[1.75]" />
                        )}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-7 pl-9 sm:pl-10 pr-6 sm:pr-12"
                    >
                      <p className="font-sans text-sm sm:text-[15px] leading-[1.8] text-[#544D4B] max-w-[65ch]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
