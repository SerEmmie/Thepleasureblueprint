import {useState} from 'react';
import {Check, RotateCcw} from 'lucide-react';
import {PRODUCT_CONFIG} from '../config/product';
import {DESIRE_STYLE_EXERCISE} from '../data/content';
import {BookCover} from './BookCover';
import {EditorialImage} from './EditorialImage';

type PreviewKind = 'exercise-excerpt' | 'front-cover' | 'back-cover' | 'workbook-spread';

interface PreviewSlide {
  id: PreviewKind;
  index: string;
  label: string;
  formatTag: string;
  summary: string;
}

const PREVIEW_SLIDES: PreviewSlide[] = [
  {
    id: 'exercise-excerpt',
    index: '01',
    label: "Workbook Excerpt: Desire Style",
    formatTag: 'Real Interactive Excerpt',
    summary:
      'A real excerpt from the workbook inside The Pleasure Blueprint. Try clicking the reflection options above to experience how each chapter guides personal discovery.',
  },
  {
    id: 'front-cover',
    index: '02',
    label: 'Official Front Cover',
    formatTag: 'Digital & Print-Ready Edition',
    summary:
      'The official front cover of The Pleasure Blueprint—a practical guide and workbook authored by Elizabeth Adewale, Certified Holistic Sex Educator.',
  },
  {
    id: 'back-cover',
    index: '03',
    label: 'Official Back Cover',
    formatTag: 'Edition Overview & Author Note',
    summary:
      'Explore the full back cover overview detailing the five core themes inside the book and Elizabeth Adewale’s public health and sex education background.',
  },
  {
    id: 'workbook-spread',
    index: '04',
    label: 'Chapter-by-Chapter Workbook Format',
    formatTag: 'Paperback-Compatible Interior',
    summary:
      'Each chapter pairs clear, science-backed guidance with dedicated workbook reflection pages—formatted cleanly for both digital reading and printed paperback presentation.',
  },
];

type DesireOption = (typeof DESIRE_STYLE_EXERCISE.options)[number];

function InteractiveExercisePreview() {
  const [selections, setSelections] = useState<Record<number, DesireOption>>({});

  const answeredCount = Object.keys(selections).length;

  const handleSelect = (statementIdx: number, option: DesireOption) => {
    setSelections((prev) => ({
      ...prev,
      [statementIdx]: prev[statementIdx] === option ? option : option,
    }));
  };

  return (
    <div className="w-full max-w-[560px] mx-auto bg-[#FBF4F0] border border-[#960C0F]/35 shadow-[0_24px_48px_-20px_rgba(48,43,42,0.25)] p-5 sm:p-8 text-[#302B2A]">
      {/* Top diamond rule matching the real book interior */}
      <div className="flex items-center gap-2 mb-4" aria-hidden="true">
        <span className="w-12 h-[1.5px] bg-[#C5A46D]" />
        <span className="w-2 h-2 rotate-45 bg-[#C5A46D]" />
      </div>

      <div className="flex items-start justify-between gap-4">
        <h3 className="font-serif text-2xl sm:text-[28px] text-[#B80F13] font-semibold leading-tight">
          {DESIRE_STYLE_EXERCISE.title}
        </h3>
        {answeredCount > 0 && (
          <button
            type="button"
            onClick={() => setSelections({})}
            className="inline-flex items-center gap-1.5 font-sans text-[11px] text-[#960C0F] hover:text-[#B80F13] transition-colors shrink-0 cursor-pointer pt-1"
            aria-label="Reset sample selections"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <div className="mt-3 space-y-2 font-serif text-[15px] sm:text-base leading-relaxed text-[#463C3A]">
        <p>{DESIRE_STYLE_EXERCISE.intro}</p>
        <p>{DESIRE_STYLE_EXERCISE.instruction}</p>
      </div>

      <p className="mt-4 mb-3 font-sans text-xs sm:text-[13px] font-semibold text-[#B80F13]">
        {DESIRE_STYLE_EXERCISE.prompt}
      </p>

      {/* Faithful Workbook Response Table */}
      <div className="bg-[#FFFFFF] border border-[#C5A46D]/40 p-3.5 sm:p-5">
        <div className="grid grid-cols-12 items-center gap-2 pb-3 mb-2 border-b border-[#C5A46D]/35">
          <span className="col-span-6 sm:col-span-7 font-sans text-[11px] font-semibold text-[#B80F13]">
            Response options:
          </span>
          <div className="col-span-6 sm:col-span-5 grid grid-cols-3 text-center gap-1">
            {DESIRE_STYLE_EXERCISE.options.map((opt) => (
              <span
                key={opt}
                className="font-sans text-[10px] sm:text-[11px] font-medium text-[#B80F13]"
              >
                {opt}
              </span>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#C5A46D]/25">
          {DESIRE_STYLE_EXERCISE.statements.map((statement, idx) => {
            const selected = selections[idx];
            return (
              <div
                key={statement}
                className="py-3 grid grid-cols-12 items-center gap-2"
                role="radiogroup"
                aria-label={statement}
              >
                <div className="col-span-6 sm:col-span-7 flex items-baseline gap-2 pr-1">
                  <span className="font-sans text-xs font-semibold text-[#A98850] tabular-nums shrink-0">
                    {idx + 1}.
                  </span>
                  <span className="font-sans text-[11px] sm:text-xs leading-snug text-[#302B2A]">
                    {statement}
                  </span>
                </div>

                <div className="col-span-6 sm:col-span-5 grid grid-cols-3 place-items-center gap-1">
                  {DESIRE_STYLE_EXERCISE.options.map((opt) => {
                    const isChecked = selected === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        role="radio"
                        aria-checked={isChecked}
                        aria-label={`${statement} — ${opt}`}
                        onClick={() => handleSelect(idx, opt)}
                        className={`w-6 h-6 sm:w-7 sm:h-7 flex items-center justify-center border transition-colors cursor-pointer ${
                          isChecked
                            ? 'bg-[#B80F13] border-[#B80F13] text-[#F4EBDD]'
                            : 'bg-[#FFFFFF] border-[#C5A46D]/75 hover:border-[#B80F13]'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[2.2]" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-3.5 font-sans text-[11px] text-[#544D4B] flex items-center justify-between gap-2">
        <span>Sample preview from inside The Pleasure Blueprint</span>
        {answeredCount > 0 && (
          <span className="text-[#B80F13] font-medium tabular-nums">
            {answeredCount}/{DESIRE_STYLE_EXERCISE.statements.length} reflected
          </span>
        )}
      </p>
    </div>
  );
}

function WorkbookStructureSpread() {
  return (
    <div className="w-full max-w-[520px] mx-auto bg-[#FFFFFF] border border-[#C5A46D]/50 shadow-[0_24px_48px_-20px_rgba(48,43,42,0.28)] grid grid-cols-1 sm:grid-cols-2 relative overflow-hidden">
      {/* Center spine shadow on sm+ */}
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-transparent via-[#302B2A]/10 to-transparent pointer-events-none"
      />

      {/* Left Page: Guided Education */}
      <div className="p-6 sm:p-8 flex flex-col justify-between border-b sm:border-b-0 sm:border-r border-[#C5A46D]/25">
        <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#A98850]">
          Part I · The Guide
        </span>

        <div className="my-6 space-y-3">
          <p className="font-serif text-2xl text-[#B80F13] leading-tight">
            Guided Learning Experience
          </p>
          <p className="font-sans text-xs leading-[1.75] text-[#544D4B]">
            Clear, accurate, science-backed chapters written to remove misinformation, answer real
            questions, and explain how desire and pleasure work without pressure.
          </p>
        </div>

        <span className="font-sans text-[10px] text-[#544D4B]">
          Digital Ebook &amp; Print-Ready Typography
        </span>
      </div>

      {/* Right Page: Chapter Workbook */}
      <div className="p-6 sm:p-8 flex flex-col justify-between bg-[#FAF5EC]">
        <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#960C0F] sm:text-right">
          Part II · Chapter Workbook
        </span>

        <div className="my-6 space-y-3">
          <p className="font-serif italic text-2xl text-[#302B2A] leading-tight">
            Reflect &amp; Apply
          </p>
          <p className="font-sans text-xs leading-[1.75] text-[#544D4B]">
            {DESIRE_STYLE_EXERCISE.closingNote}
          </p>
          <div className="pt-2 space-y-2.5" aria-hidden="true">
            <div className="h-[1px] w-full bg-[#C5A46D]/45" />
            <div className="h-[1px] w-full bg-[#C5A46D]/45" />
            <div className="h-[1px] w-4/5 bg-[#C5A46D]/45" />
          </div>
        </div>

        <span className="font-sans text-[10px] text-[#544D4B] sm:text-right">
          Interactive Self-Discovery Exercises
        </span>
      </div>
    </div>
  );
}

export function LookInsideSection() {
  const [activeId, setActiveId] = useState<PreviewKind>('exercise-excerpt');
  const activeSlide =
    PREVIEW_SLIDES.find((slide) => slide.id === activeId) ?? PREVIEW_SLIDES[0];

  return (
    <section
      id="look-inside"
      aria-labelledby="look-inside-heading"
      className="py-24 sm:py-32 bg-[#FFFFFF] border-y border-[#C5A46D]/25"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Editorial Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-14 sm:mb-16">
          <div className="lg:col-span-7">
            <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#960C0F] font-medium mb-4">
              A Look Inside The Book
            </p>
            <h2
              id="look-inside-heading"
              className="font-serif text-4xl sm:text-5xl text-[#302B2A] leading-[1.1] font-medium"
            >
              More Than Reading. A Practical Journey of Discovery.
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="font-sans text-sm sm:text-[15px] leading-[1.75] text-[#544D4B]">
              It is a guided learning experience, not just information to read.{' '}
              {DESIRE_STYLE_EXERCISE.closingNote}
            </p>
          </div>
        </div>

        {/* Interactive Preview Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Interactive Preview Stage */}
          <div className="lg:col-span-7 bg-[#F4EBDD] border border-[#C5A46D]/35 p-5 sm:p-9 lg:p-11 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-6 border-b border-[#C5A46D]/35 text-xs font-sans text-[#544D4B]">
              <span className="font-medium text-[#B80F13] tabular-nums">
                Preview {activeSlide.index} of 04 · {activeSlide.label}
              </span>
              <span className="text-[#960C0F]">{activeSlide.formatTag}</span>
            </div>

            <div className="my-auto py-2">
              {activeSlide.id === 'exercise-excerpt' && <InteractiveExercisePreview />}
              {activeSlide.id === 'front-cover' && (
                <div className="py-3">
                  <BookCover size="medium" side="front" />
                </div>
              )}
              {activeSlide.id === 'back-cover' && (
                <div className="py-3">
                  <BookCover size="medium" side="back" />
                </div>
              )}
              {activeSlide.id === 'workbook-spread' && <WorkbookStructureSpread />}
            </div>

            <p className="mt-6 pt-5 border-t border-[#C5A46D]/35 font-sans text-xs sm:text-[13px] leading-relaxed text-[#544D4B]">
              {activeSlide.summary}
            </p>
          </div>

          {/* Right: Editorial Flatlay, Authentic Pull-Quote & Interactive Selector */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <EditorialImage
              src={PRODUCT_CONFIG.assets.workbookDeskEditorialUrl}
              alt="Open linen-bound workbook with cream pages, burgundy silk ribbon bookmark, and brass pen resting on natural stone"
              aspectClass="aspect-[16/9]"
              fallbackLabel="Workbook Editorial Flatlay"
              caption={DESIRE_STYLE_EXERCISE.pullQuote}
            />

            <div>
              <p className="font-sans text-[11px] tracking-[0.2em] uppercase text-[#960C0F] font-medium mb-4">
                Explore Book Previews
              </p>

              <div
                role="tablist"
                aria-label="Book and workbook previews"
                className="divide-y divide-[#C5A46D]/25 border-y border-[#C5A46D]/30"
              >
                {PREVIEW_SLIDES.map((slide) => {
                  const isActive = slide.id === activeSlide.id;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveId(slide.id)}
                      className={`w-full text-left py-3.5 px-3 flex items-center justify-between gap-4 transition-colors duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-[#F4EBDD] text-[#B80F13]'
                          : 'bg-transparent text-[#302B2A] hover:bg-[#FAF5EC]'
                      }`}
                    >
                      <span className="flex items-baseline gap-3 min-w-0">
                        <span className="font-serif italic text-sm text-[#A98850] tabular-nums shrink-0">
                          {slide.index}
                        </span>
                        <span
                          className={`font-sans text-xs sm:text-[13px] truncate ${
                            isActive ? 'font-semibold text-[#B80F13]' : 'font-normal text-[#302B2A]'
                          }`}
                        >
                          {slide.label}
                        </span>
                      </span>
                      <span className="font-sans text-[11px] text-[#544D4B] whitespace-nowrap shrink-0">
                        {isActive ? 'Viewing' : 'Inspect'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 p-5 bg-[#FAF5EC] border border-[#C5A46D]/30">
                <p className="font-serif italic text-lg text-[#B80F13] leading-snug">
                  &ldquo;{DESIRE_STYLE_EXERCISE.pullQuote}&rdquo;
                </p>
                <p className="mt-2 font-sans text-xs text-[#544D4B]">
                  Get ready to learn, reflect, explore, and create your own pleasure blueprint.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
