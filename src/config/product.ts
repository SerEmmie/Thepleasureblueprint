/**
 * Central Product & Selar Checkout Configuration
 * ---------------------------------------------------------------------------
 * Update SELAR_CHECKOUT_URL once with your live Selar product page URL.
 * Every purchase button across the landing page reads directly from this
 * single constant and opens in the same tab.
 */

import editorialSculptureStilllife from '../assets/images/editorial_sculpture_stilllife_1797366253682.jpg';
import silkDraperyEditorial from '../assets/images/silk_drapery_editorial_1797366252428.jpg';
import workbookDeskEditorial from '../assets/images/workbook_desk_editorial_1797366255409.jpg';

export const SELAR_CHECKOUT_URL = 'PASTE_SELLAR_PRODUCT_LINK_HERE';

export function isSelarCheckoutConfigured(): boolean {
  const trimmed = SELAR_CHECKOUT_URL.trim();
  return (
    trimmed.length > 0 &&
    trimmed !== 'PASTE_SELLAR_PRODUCT_LINK_HERE' &&
    /^https?:\/\//i.test(trimmed)
  );
}

export interface LegalLinkConfig {
  label: string;
  href: string;
  placeholderNotice: string;
}

export const PRODUCT_CONFIG = {
  title: 'The Pleasure Blueprint',
  subtitle:
    'A practical guide and workbook to help you understand your body, explore pleasure, discover what feels good and build sexual confidence.',
  author: {
    name: 'Elizabeth Adewale',
    designation: 'Certified Holistic Sex Educator',
    fullCredentials: 'Certified Holistic Sex Educator & Public Health Professional (MSc/MPH)',
    portraitUrl: './assets/aistudio/WhatsApp_Image_2026-12-15_at_21.45.34_9e72d0d5.jpeg',
    alternateEducatorPhotoUrl:
      './assets/aistudio/WhatsApp_Image_2026-12-15_at_21.45.34__1__3b93c60d.jpeg',
    bioParagraphs: [
      'Elizabeth Adewale is a certified holistic sex educator and public health professional (MSc/MPH) dedicated to advancing evidence-based sexual and reproductive health education.',
      'Reaching over 500,000 followers online and collaborating with leading health organizations across Nigeria, she empowers individuals with practical, science-backed knowledge about their bodies, intimacy, and reproductive choices.',
    ],
    whyICreatedNote:
      "Over the years, the questions I've received as a sex educator have opened my eyes to how many people are still navigating sex and pleasure with misinformation, knowledge gaps, and a lot of unnecessary struggle.",
    whyICreatedMission:
      'I created The Pleasure Blueprint to bring together accurate information, practical guidance, and thoughtful exercises that help people feel more informed, more confident, and more connected to their pleasure.',
    credentialsHighlights: [
      {value: 'MSc / MPH', label: 'Public Health Professional'},
      {value: '500,000+', label: 'Online Community Reached'},
      {value: 'Evidence-Based', label: 'Health Collaborations Across Nigeria'},
    ],
  },
  category: 'Sex and Sexuality',
  format: 'Digital Ebook & Practical Workbook',
  formatDetail:
    'Digital ebook and practical workbook, with an interior designed with printed paperback compatibility in mind.',
  launchDate: 'December 21, 2026',
  price: {
    amount: 15000,
    formatted: '₦15,000',
    currency: 'NGN',
  },
  assets: {
    officialCoverUrl: './assets/aistudio/Front_Cover_213baae4.png',
    officialBackCoverUrl: './assets/aistudio/Back_Cover_2_600cde11.png',
    sculptureEditorialUrl: editorialSculptureStilllife,
    silkDraperyEditorialUrl: silkDraperyEditorial,
    workbookDeskEditorialUrl: workbookDeskEditorial,
  },
  legalLinks: {
    contact: {
      label: 'Contact',
      href: '',
      placeholderNotice:
        'Contact link placeholder. Add your official email or contact page URL in src/config/product.ts.',
    },
    privacy: {
      label: 'Privacy Policy',
      href: '',
      placeholderNotice:
        'Privacy Policy link placeholder. Add your published Privacy Policy URL in src/config/product.ts.',
    },
    terms: {
      label: 'Terms & Conditions',
      href: '',
      placeholderNotice:
        'Terms & Conditions link placeholder. Add your published Terms & Conditions URL in src/config/product.ts.',
    },
  } satisfies Record<string, LegalLinkConfig>,
} as const;
