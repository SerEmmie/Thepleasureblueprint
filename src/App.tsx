import {useCallback, useState} from 'react';
import {BookOpen, Compass, Eye, Feather, Shield, Sparkles} from 'lucide-react';
import {
  LegalLinkConfig,
  PRODUCT_CONFIG,
  SELAR_CHECKOUT_URL,
  isSelarCheckoutConfigured,
} from './config/product';
import {
  AUDIENCE_PROFILES,
  BENEFITS,
  BIGGER_PICTURE_POINTS,
  BOOK_EXPLORATION_TOPICS,
  BenefitItem,
  RELATIONSHIP_PATHS,
} from './data/content';
import {BookCover} from './components/BookCover';
import {EditorialImage} from './components/EditorialImage';
import {FaqSection} from './components/FaqSection';
import {LookInsideSection} from './components/LookInsideSection';
import {MobileStickyBar} from './components/MobileStickyBar';
import {Navbar} from './components/Navbar';
import {NoticeModal, NoticeModalContent} from './components/NoticeModal';
import {PurchaseButton} from './components/PurchaseButton';

function BenefitIcon({kind}: {kind: BenefitItem['icon']}) {
  const iconClass = 'w-5 h-5 stroke-[1.35] text-[#B80F13]';
  switch (kind) {
    case 'compass':
      return <Compass className={iconClass} aria-hidden="true" />;
    case 'feather':
      return <Feather className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'shield':
      return <Shield className={iconClass} aria-hidden="true" />;
    case 'bookOpen':
      return <BookOpen className={iconClass} aria-hidden="true" />;
    case 'eye':
      return <Eye className={iconClass} aria-hidden="true" />;
  }
}

/**
 * Subtle gold editorial wave accent inspired directly by the signature
 * gold wave underline on the official book cover of The Pleasure Blueprint.
 */
function GoldWaveAccent({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 120 12"
      fill="none"
      aria-hidden="true"
      className={`w-24 h-3 text-[#C5A46D] ${className}`}
    >
      <path
        d="M2 8.5C28 2.5 52 2.5 76 6.5C94 9.5 108 8.5 118 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function App() {
  const [modalContent, setModalContent] = useState<NoticeModalContent | null>(null);
  const selarReady = isSelarCheckoutConfigured();

  const handleUnconfiguredCheckout = useCallback(() => {
    setModalContent({
      eyebrow: 'Selar Checkout Integration',
      title: 'Checkout Link Pending Configuration',
      body: 'Purchases for The Pleasure Blueprint are processed exclusively on Selar. No payment or card details are collected on this website. Once your live Selar product URL is configured, every purchase button on this page will redirect directly to Selar in the same tab.',
      detail: `Central configuration variable: SELAR_CHECKOUT_URL = "${SELAR_CHECKOUT_URL}" inside src/config/product.ts.`,
    });
  }, []);

  const handleLegalLinkClick = useCallback((link: LegalLinkConfig) => {
    setModalContent({
      eyebrow: 'Site Information Placeholder',
      title: link.label,
      body: link.placeholderNotice,
      detail: 'Update PRODUCT_CONFIG.legalLinks in src/config/product.ts to connect your live URL.',
    });
  }, []);

  const closeModal = useCallback(() => {
    setModalContent(null);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[#F4EBDD] text-[#302B2A] flex flex-col">
      <Navbar onUnconfiguredClick={handleUnconfiguredCheckout} />

      <main className="flex-1">
        {/* =================================================================
            SECTION 1: HERO
           ================================================================= */}
        <section
          aria-labelledby="hero-heading"
          className="relative py-16 sm:py-24 lg:py-28 bg-[#F4EBDD] overflow-x-clip"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
              {/* Left Column: Editorial Headline, Copy, CTA & Launch Details */}
              <div className="lg:col-span-7">
                <p className="font-sans text-[11px] sm:text-xs tracking-[0.22em] uppercase text-[#B80F13] font-medium mb-6">
                  A GUIDE TO UNDERSTANDING YOUR BODY &amp; PLEASURE
                </p>

                <h1
                  id="hero-heading"
                  className="font-serif text-[42px] sm:text-[54px] lg:text-[62px] text-[#302B2A] leading-[1.06] font-medium tracking-[-0.01em] max-w-[17ch]"
                >
                  Understanding Your Body Is Where Confidence Begins.
                </h1>

                <GoldWaveAccent className="my-6" />

                <p className="font-serif italic text-xl sm:text-2xl text-[#B80F13] leading-snug max-w-[44ch] mb-4">
                  Pleasure is personal. Understanding it starts with understanding yourself.
                </p>

                <p className="font-sans text-[15px] sm:text-base leading-[1.8] text-[#544D4B] max-w-[56ch]">
                  The Pleasure Blueprint is a practical guide and workbook designed to help you
                  explore your body, understand what feels good to you, and build a more confident
                  relationship with pleasure.
                </p>

                {/* Primary Purchase CTA */}
                <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-4">
                  <PurchaseButton
                    label="GET THE PLEASURE BLUEPRINT"
                    variant="primary"
                    onUnconfiguredClick={handleUnconfiguredCheckout}
                    className="w-full sm:w-auto"
                  />
                </div>

                {/* Transparent Selar Status Note */}
                <p className="mt-3.5 font-sans text-xs text-[#544D4B]">
                  {selarReady
                    ? 'Redirects securely to Selar to complete your purchase.'
                    : 'Checkout via Selar · Selar product link pending configuration.'}
                </p>

                {/* Unboxed Editorial Price & Launch Metadata Strip */}
                <div className="mt-10 pt-7 border-t border-[#C5A46D]/40 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
                  <div>
                    <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#B80F13] mb-1">
                      Launch Price
                    </p>
                    <p className="font-serif text-3xl text-[#302B2A] font-medium tabular-nums leading-none">
                      {PRODUCT_CONFIG.price.formatted}
                      <span className="ml-1.5 font-sans text-[11px] font-normal text-[#544D4B]">
                        {PRODUCT_CONFIG.price.currency}
                      </span>
                    </p>
                  </div>

                  <div className="sm:border-l sm:border-[#C5A46D]/35 sm:pl-7">
                    <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#B80F13] mb-1">
                      Release Date
                    </p>
                    <p className="font-serif text-xl sm:text-2xl text-[#302B2A] leading-tight">
                      Launching {PRODUCT_CONFIG.launchDate}
                    </p>
                  </div>

                  <div className="sm:border-l sm:border-[#C5A46D]/35 sm:pl-7">
                    <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#B80F13] mb-1">
                      Author
                    </p>
                    <p className="font-serif text-xl sm:text-2xl text-[#302B2A] leading-tight">
                      {PRODUCT_CONFIG.author.name}
                    </p>
                    <p className="font-sans text-[11px] text-[#544D4B] mt-0.5">
                      {PRODUCT_CONFIG.author.designation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Official Book Cover Presentation */}
              <div className="lg:col-span-5">
                <div className="relative bg-[#FBF4F0] border border-[#C5A46D]/35 px-8 py-12 sm:px-12 sm:py-14">
                  {/* Subtle editorial corner hairline accents */}
                  <div
                    aria-hidden="true"
                    className="absolute top-3 left-3 w-5 h-5 border-t border-l border-[#C5A46D]/75"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#C5A46D]/75"
                  />

                  <BookCover size="hero" side="front" />

                  <p className="mt-7 text-center font-serif italic text-sm text-[#544D4B]">
                    Get ready to learn, reflect, explore, and create your own pleasure blueprint.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 2: THE BIGGER PICTURE
           ================================================================= */}
        <section
          id="the-bigger-picture"
          aria-labelledby="bigger-picture-heading"
          className="py-24 sm:py-32 bg-[#FAF5EC] border-y border-[#C5A46D]/25"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Editorial Educator Portrait */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <EditorialImage
                  src={PRODUCT_CONFIG.author.alternateEducatorPhotoUrl}
                  alt="Elizabeth Adewale, Certified Holistic Sex Educator, holding handcrafted anatomical teaching models with a warm smile"
                  aspectClass="aspect-[4/5]"
                  fallbackLabel="Elizabeth Adewale — Sex Educator"
                  imgClassName="object-[center_22%] scale-[1.06]"
                  caption="Open, judgment-free body education begins when curiosity replaces hesitation."
                />
              </div>

              {/* Right Contemplative Editorial Essay */}
              <div className="lg:col-span-7">
                <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#B80F13] font-medium mb-4">
                  The Bigger Picture
                </p>

                <h2
                  id="bigger-picture-heading"
                  className="font-serif text-4xl sm:text-5xl text-[#302B2A] leading-[1.1] font-medium mb-7"
                >
                  How Well Do You Really Understand Your Body?
                </h2>

                <div className="space-y-5 font-sans text-[15px] sm:text-base leading-[1.85] text-[#544D4B] max-w-[65ch]">
                  <p>
                    Across adulthood, we are encouraged to educate ourselves on our careers, our
                    finances, and our health—yet meaningful, thoughtful education about our own
                    bodies and pleasure is often left unspoken.
                  </p>
                  <p>
                    Everyone arrives at this conversation from a different place. For many adults,
                    quiet questions linger beneath the surface—not because anything is wrong with
                    them, but because accurate, calm, and respectful education has rarely been made
                    accessible.
                  </p>
                </div>

                {/* Reflective Observations List */}
                <div className="mt-10 border-t border-[#C5A46D]/40 divide-y divide-[#C5A46D]/25">
                  {BIGGER_PICTURE_POINTS.map((item) => (
                    <div
                      key={item.index}
                      className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                    >
                      <div className="sm:col-span-5 flex items-baseline gap-3">
                        <span className="font-serif italic text-base text-[#A98850] tabular-nums shrink-0">
                          {item.index}
                        </span>
                        <h3 className="font-serif text-xl sm:text-[22px] text-[#302B2A] leading-snug">
                          {item.heading}
                        </h3>
                      </div>
                      <p className="sm:col-span-7 font-sans text-sm leading-[1.75] text-[#544D4B] pl-7 sm:pl-0">
                        {item.text}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Authentic Author Transition Note ("Why I Created This Book") */}
                <div className="mt-10 pt-8 border-t border-[#C5A46D]/45 space-y-4">
                  <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#B80F13] font-medium">
                    Why Elizabeth Adewale Created This Book
                  </p>
                  <p className="font-serif italic text-2xl sm:text-[26px] text-[#B80F13] leading-snug max-w-[48ch]">
                    &ldquo;{PRODUCT_CONFIG.author.whyICreatedNote}&rdquo;
                  </p>
                  <p className="font-sans text-sm sm:text-[15px] leading-[1.8] text-[#544D4B] max-w-[62ch]">
                    {PRODUCT_CONFIG.author.whyICreatedMission}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 3: INTRODUCING THE BOOK
           ================================================================= */}
        <section
          id="introducing-the-book"
          aria-labelledby="introducing-book-heading"
          className="py-24 sm:py-32 bg-[#F4EBDD]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
              {/* Left Editorial Narrative & 5 Official Back-Cover Exploration Topics */}
              <div className="lg:col-span-7">
                <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#B80F13] font-medium mb-4">
                  Your Body · Your Pleasure · Your Journey
                </p>

                <h2
                  id="introducing-book-heading"
                  className="font-serif text-4xl sm:text-5xl text-[#302B2A] leading-[1.1] font-medium mb-6"
                >
                  Meet The Pleasure Blueprint.
                </h2>

                <p className="font-serif italic text-xl sm:text-2xl text-[#B80F13] leading-relaxed max-w-[48ch] mb-6">
                  What if understanding your body was the first step towards experiencing pleasure
                  with confidence?
                </p>

                <div className="space-y-4 font-sans text-[15px] sm:text-base leading-[1.8] text-[#544D4B] max-w-[65ch]">
                  <p>
                    <strong className="font-medium text-[#302B2A]">{PRODUCT_CONFIG.title}</strong>{' '}
                    is a practical guide and workbook designed to help you develop a deeper
                    understanding of your body, explore your sexuality, discover what feels good to
                    you, and build confidence in your intimate life.
                  </p>
                  <p>
                    Through guided exploration and practical exercises, it invites you to approach
                    sexuality with curiosity, accurate knowledge, and calm self-awareness—rather
                    than treating pleasure as a list of tricks or performances.
                  </p>
                </div>

                {/* Five Official Topics From The Back Cover */}
                <p className="mt-10 mb-3 font-sans text-[11px] tracking-[0.2em] uppercase text-[#B80F13] font-medium">
                  Inside This Book, You&rsquo;ll Explore
                </p>
                <ol className="border-t border-[#C5A46D]/45 divide-y divide-[#C5A46D]/30">
                  {BOOK_EXPLORATION_TOPICS.map((topic) => (
                    <li
                      key={topic.index}
                      className="py-4 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-6"
                    >
                      <div className="flex items-baseline gap-3 sm:w-72 shrink-0">
                        <span className="font-serif italic text-base text-[#A98850] tabular-nums">
                          {topic.index}
                        </span>
                        <span className="font-serif text-xl text-[#302B2A] font-medium leading-snug">
                          {topic.label}
                        </span>
                      </div>
                      <p className="font-sans text-sm leading-relaxed text-[#544D4B] pl-7 sm:pl-0">
                        {topic.detail}
                      </p>
                    </li>
                  ))}
                </ol>

                <div className="mt-10 flex flex-wrap items-center gap-6">
                  <PurchaseButton
                    label="GET THE PLEASURE BLUEPRINT"
                    variant="primary"
                    onUnconfiguredClick={handleUnconfiguredCheckout}
                  />
                  <span className="font-sans text-xs text-[#544D4B] tabular-nums">
                    {PRODUCT_CONFIG.price.formatted} · Launching {PRODUCT_CONFIG.launchDate}
                  </span>
                </div>
              </div>

              {/* Right Cover Presentation + Archival Publication Colophon */}
              <div className="lg:col-span-5">
                <div className="bg-[#FBF4F0] border border-[#C5A46D]/35 p-8 sm:p-10">
                  <div className="mb-10">
                    <BookCover size="medium" side="front" />
                  </div>

                  <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-[#B80F13] font-medium mb-4">
                    Publication Details
                  </p>

                  <dl className="divide-y divide-[#C5A46D]/25 border-t border-[#C5A46D]/35 text-sm font-sans">
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#544D4B]">Title</dt>
                      <dd className="text-[#302B2A] font-medium text-right">
                        {PRODUCT_CONFIG.title}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#544D4B]">Author</dt>
                      <dd className="text-[#302B2A] font-medium text-right">
                        {PRODUCT_CONFIG.author.name}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#544D4B]">Category</dt>
                      <dd className="text-[#302B2A] text-right">{PRODUCT_CONFIG.category}</dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#544D4B]">Format</dt>
                      <dd className="text-[#302B2A] text-right max-w-[24ch]">
                        {PRODUCT_CONFIG.format}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#544D4B]">Launch Date</dt>
                      <dd className="text-[#302B2A] tabular-nums text-right">
                        {PRODUCT_CONFIG.launchDate}
                      </dd>
                    </div>
                    <div className="py-3 flex justify-between gap-4">
                      <dt className="text-[#544D4B]">Launch Price</dt>
                      <dd className="text-[#B80F13] font-semibold tabular-nums text-right">
                        {PRODUCT_CONFIG.price.formatted} {PRODUCT_CONFIG.price.currency}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 4: WHAT YOU WILL GAIN
           ================================================================= */}
        <section
          id="what-you-will-gain"
          aria-labelledby="benefits-heading"
          className="py-24 sm:py-32 bg-[#FFFFFF] border-y border-[#C5A46D]/25"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="max-w-2xl mb-14 sm:mb-18">
              <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#B80F13] font-medium mb-4">
                What You Will Gain
              </p>
              <h2
                id="benefits-heading"
                className="font-serif text-4xl sm:text-5xl text-[#302B2A] leading-[1.1] font-medium"
              >
                More Understanding. More Awareness. More Confidence.
              </h2>
            </div>

            {/* Clean Architectural 6-Benefit Editorial Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#C5A46D]/35">
              {BENEFITS.map((benefit) => (
                <article
                  key={benefit.number}
                  className="p-8 sm:p-10 border-r border-b border-[#C5A46D]/35 bg-[#FFFFFF] hover:bg-[#FAF5EC]/60 transition-colors duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="font-serif italic text-lg text-[#A98850] tabular-nums">
                        {benefit.number}
                      </span>
                      <BenefitIcon kind={benefit.icon} />
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[26px] text-[#302B2A] font-medium leading-snug mb-3">
                      {benefit.title}
                    </h3>

                    <p className="font-sans text-sm sm:text-[15px] leading-[1.75] text-[#544D4B]">
                      {benefit.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 5: WHO IS THIS BOOK FOR?
           ================================================================= */}
        <section
          id="who-is-this-for"
          aria-labelledby="who-for-heading"
          className="py-24 sm:py-32 bg-[#F4EBDD]"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Inclusive Editorial Copy & Reader Profiles */}
              <div className="lg:col-span-6">
                <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#B80F13] font-medium mb-4">
                  Who Is This Book For?
                </p>

                <h2
                  id="who-for-heading"
                  className="font-serif text-4xl sm:text-5xl text-[#302B2A] leading-[1.1] font-medium mb-6"
                >
                  Your Journey of Understanding Starts Here.
                </h2>

                <p className="font-serif italic text-xl text-[#B80F13] leading-relaxed mb-4">
                  Whether you&rsquo;re single, dating, in a relationship or simply curious, this
                  guide is for you.
                </p>

                <p className="font-sans text-[15px] sm:text-base leading-[1.8] text-[#544D4B] max-w-[58ch] mb-8">
                  Designed for adults of different genders and age groups,{' '}
                  <em className="font-serif text-lg text-[#302B2A]">{PRODUCT_CONFIG.title}</em>{' '}
                  meets you wherever you are—without assumptions about your background or
                  experience.
                </p>

                {/* Single & In a Relationship Editorial Comparison Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
                  {RELATIONSHIP_PATHS.map((path) => (
                    <div
                      key={path.title}
                      className="p-5 bg-[#FAF5EC] border border-[#C5A46D]/40"
                    >
                      <h3 className="font-serif text-xl text-[#B80F13] font-medium mb-1.5">
                        {path.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-[13px] leading-relaxed text-[#544D4B]">
                        {path.description}
                      </p>
                    </div>
                  ))}
                </div>

                <ul className="border-t border-[#C5A46D]/45 divide-y divide-[#C5A46D]/30">
                  {AUDIENCE_PROFILES.map((profile, idx) => (
                    <li key={profile} className="py-3.5 flex items-baseline gap-4">
                      <span className="font-serif italic text-base text-[#A98850] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-sans text-sm sm:text-[15px] leading-relaxed text-[#302B2A]">
                        {profile}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Column: Art-Directed Drapery Still Life & Editorial Pull-Quote */}
              <div className="lg:col-span-6 space-y-10">
                <EditorialImage
                  src={PRODUCT_CONFIG.assets.silkDraperyEditorialUrl}
                  alt="Warm ivory raw silk and deep burgundy fabric draped gently across travertine beside sunlit stone architecture"
                  aspectClass="aspect-[4/3]"
                  fallbackLabel="Editorial Textile Study"
                />

                <blockquote className="py-7 border-y border-[#C5A46D]/45">
                  <p className="font-serif italic text-2xl sm:text-[28px] text-[#B80F13] leading-snug">
                    &ldquo;Confidence grows naturally when silence is replaced with clear,
                    thoughtful understanding.&rdquo;
                  </p>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 6: MEET THE AUTHOR
           ================================================================= */}
        <section
          id="meet-the-author"
          aria-labelledby="author-heading"
          className="py-24 sm:py-32 bg-[#FAF5EC] border-t border-[#C5A46D]/25"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Official Author Portrait */}
              <div className="lg:col-span-5">
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute -inset-3 border border-[#C5A46D]/45 pointer-events-none"
                  />
                  <EditorialImage
                    src={PRODUCT_CONFIG.author.portraitUrl}
                    alt={`${PRODUCT_CONFIG.author.name}, ${PRODUCT_CONFIG.author.fullCredentials}`}
                    aspectClass="aspect-[3/4]"
                    fallbackLabel={PRODUCT_CONFIG.author.name}
                    imgClassName="object-[center_14%] scale-[1.06]"
                    caption={`${PRODUCT_CONFIG.author.name} — ${PRODUCT_CONFIG.author.designation} (MSc/MPH)`}
                  />
                </div>
              </div>

              {/* Official Author Profile & Verified Credentials */}
              <div className="lg:col-span-7">
                <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-[#B80F13] font-medium mb-4">
                  Meet The Author
                </p>

                <h2
                  id="author-heading"
                  className="font-serif text-4xl sm:text-5xl text-[#302B2A] leading-[1.1] font-medium mb-8"
                >
                  Guidance Rooted in Knowledge and Understanding.
                </h2>

                <div className="pb-6 mb-7 border-b border-[#C5A46D]/40">
                  <p className="font-serif text-3xl sm:text-4xl text-[#B80F13] font-medium leading-tight">
                    {PRODUCT_CONFIG.author.name}
                  </p>
                  <p className="mt-2 font-sans text-xs sm:text-[13px] tracking-[0.14em] uppercase text-[#544D4B]">
                    {PRODUCT_CONFIG.author.fullCredentials}
                  </p>
                </div>

                <div className="space-y-5 font-sans text-[15px] sm:text-base leading-[1.85] text-[#544D4B] max-w-[62ch]">
                  {PRODUCT_CONFIG.author.bioParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {/* Verified Credibility Highlights Strip (sourced directly from official Back Cover) */}
                <div className="mt-9 pt-7 border-t border-[#C5A46D]/40 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  {PRODUCT_CONFIG.author.credentialsHighlights.map((item) => (
                    <div key={item.value}>
                      <p className="font-serif text-2xl sm:text-[26px] text-[#B80F13] font-medium tabular-nums leading-tight">
                        {item.value}
                      </p>
                      <p className="mt-1 font-sans text-xs leading-relaxed text-[#544D4B]">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            SECTION 7: A LOOK INSIDE THE BOOK
           ================================================================= */}
        <LookInsideSection />

        {/* =================================================================
            SECTION 8: FREQUENTLY ASKED QUESTIONS
           ================================================================= */}
        <FaqSection />

        {/* =================================================================
            SECTION 9: FINAL SALES SECTION
           ================================================================= */}
        <section
          id="get-your-copy"
          aria-labelledby="final-cta-heading"
          className="py-24 sm:py-32 bg-[#B80F13] text-[#FFFFFF] relative overflow-x-clip"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="border border-[#F3DCAB]/40 p-8 sm:p-14 lg:p-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
                {/* Left Book Cover Display */}
                <div className="lg:col-span-5">
                  <BookCover size="medium" side="front" onDarkSurface />
                </div>

                {/* Right High-Intent Conversion Offer */}
                <div className="lg:col-span-7">
                  <p className="font-sans text-[11px] tracking-[0.24em] uppercase text-[#F3DCAB] font-medium mb-5">
                    Launching {PRODUCT_CONFIG.launchDate}
                  </p>

                  <h2
                    id="final-cta-heading"
                    className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-[#FFFFFF] leading-[1.08] font-medium tracking-[0.005em] mb-5"
                  >
                    Your Relationship With Pleasure Deserves Understanding.
                  </h2>

                  <GoldWaveAccent className="mb-6 text-[#F3DCAB]" />

                  <p className="font-serif italic text-xl sm:text-2xl text-[#FAF5EC] leading-relaxed max-w-[44ch] mb-8">
                    Start with knowledge. Make room for discovery. Build confidence through
                    understanding.
                  </p>

                  {/* Product & Price Summary */}
                  <div className="py-6 border-y border-[#F3DCAB]/35 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                    <div>
                      <p className="font-serif text-2xl sm:text-[26px] text-[#FFFFFF] leading-tight">
                        {PRODUCT_CONFIG.title}
                      </p>
                      <p className="mt-1 font-sans text-xs sm:text-[13px] text-[#FAF5EC]/90 tracking-[0.02em]">
                        {PRODUCT_CONFIG.author.name} · {PRODUCT_CONFIG.author.designation}
                      </p>
                      <p className="mt-1 font-sans text-xs text-[#F3DCAB]">
                        {PRODUCT_CONFIG.format}
                      </p>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <p className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#F3DCAB] mb-1">
                        Launch Price
                      </p>
                      <p className="font-serif text-4xl sm:text-[44px] text-[#FFFFFF] font-medium tabular-nums leading-none">
                        {PRODUCT_CONFIG.price.formatted}
                        <span className="ml-1.5 font-sans text-xs font-normal text-[#FAF5EC]/85">
                          {PRODUCT_CONFIG.price.currency}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Final Purchase CTA */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <PurchaseButton
                      label="GET YOUR COPY NOW"
                      variant="inverse"
                      onUnconfiguredClick={handleUnconfiguredCheckout}
                      className="w-full sm:w-auto"
                    />
                  </div>

                  <p className="mt-4 font-sans text-xs text-[#FAF5EC]/90 tracking-[0.02em]">
                    Purchase securely through Selar.
                    {!selarReady && (
                      <span className="text-[#F3DCAB]">
                        {' '}
                        (Selar product link pending configuration)
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================
          SECTION 10: FOOTER
         ================================================================= */}
      <footer className="bg-[#302B2A] text-[#F4EBDD] border-t border-[#C5A46D]/30 pb-24 md:pb-12 pt-14">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-[#C5A46D]/20">
            <div>
              <a
                href="#top"
                className="font-serif text-2xl sm:text-3xl text-[#F4EBDD] font-medium tracking-[0.02em]"
              >
                {PRODUCT_CONFIG.title}
              </a>
              <p className="mt-2 font-sans text-xs sm:text-[13px] text-[#F4EBDD]/75 tracking-[0.02em]">
                {PRODUCT_CONFIG.author.name} · {PRODUCT_CONFIG.author.fullCredentials}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-6 sm:gap-8"
            >
              {Object.values(PRODUCT_CONFIG.legalLinks).map((link) =>
                link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    className="font-sans text-xs text-[#F4EBDD]/80 hover:text-[#C5A46D] transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ) : (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleLegalLinkClick(link)}
                    className="font-sans text-xs text-[#F4EBDD]/80 hover:text-[#C5A46D] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {link.label}
                  </button>
                )
              )}
            </nav>
          </div>

          <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-sans text-xs text-[#F4EBDD]/60">
            <p>&copy; 2026 {PRODUCT_CONFIG.author.name}. All rights reserved.</p>
            <p>
              {PRODUCT_CONFIG.format} · Launching {PRODUCT_CONFIG.launchDate}
            </p>
          </div>
        </div>
      </footer>

      <MobileStickyBar onUnconfiguredClick={handleUnconfiguredCheckout} />
      <NoticeModal content={modalContent} onClose={closeModal} />
    </div>
  );
}
