export interface BenefitItem {
  number: string;
  title: string;
  description: string;
  icon: 'compass' | 'sparkles' | 'feather' | 'shield' | 'bookOpen' | 'eye';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  {label: 'The Book', href: '#introducing-the-book'},
  {label: 'Benefits', href: '#what-you-will-gain'},
  {label: 'Author', href: '#meet-the-author'},
  {label: 'Inside', href: '#look-inside'},
  {label: 'FAQ', href: '#faq'},
] as const;

export const BIGGER_PICTURE_POINTS = [
  {
    index: '01',
    heading: 'Unfamiliarity with your own body',
    text: 'Many adults grow up learning very little about how their bodies respond, leaving curiosity replaced by assumption.',
  },
  {
    index: '02',
    heading: 'Hesitation around honest questions',
    text: 'Asking clear, grounded questions about pleasure can feel awkward when open, judgment-free spaces have been rare.',
  },
  {
    index: '03',
    heading: 'Misinformation and knowledge gaps',
    text: 'Incomplete information and unspoken cultural narratives often leave people navigating intimacy with unnecessary struggle.',
  },
  {
    index: '04',
    heading: 'Difficulty expressing personal needs',
    text: 'It is hard to communicate what feels comfortable, meaningful, or good when you have never had space to explore it for yourself.',
  },
  {
    index: '05',
    heading: 'A desire for deeper self-assurance',
    text: 'Many people simply wish to move from uncertainty toward greater awareness, ease, and personal confidence.',
  },
] as const;

/**
 * Exact 5 core topics featured on the official Back Cover ("INSIDE THIS BOOK, YOU'LL EXPLORE")
 */
export const BOOK_EXPLORATION_TOPICS = [
  {
    index: '01',
    label: 'Understanding your body and its responses',
    detail: 'Build clear, science-backed familiarity with how your body works and responds.',
  },
  {
    index: '02',
    label: 'Discovering sexual desire and arousal',
    detail: 'Explore spontaneous and responsive desire patterns with curiosity rather than guesswork.',
  },
  {
    index: '03',
    label: 'Exploring what feels good to you',
    detail: 'Guided reflection designed to help you notice and honour your individual preferences.',
  },
  {
    index: '04',
    label: 'Understanding orgasm without pressure',
    detail: 'Replace performance expectations with calm knowledge, ease, and realistic understanding.',
  },
  {
    index: '05',
    label: 'Communicating your needs and preferences',
    detail: 'Develop the clarity and confidence to express what matters to you in your intimate life.',
  },
] as const;

export const BENEFITS: BenefitItem[] = [
  {
    number: '01',
    title: 'Understand Your Body',
    description: 'Develop a better understanding of your body and its responses.',
    icon: 'compass',
  },
  {
    number: '02',
    title: 'Explore Pleasure',
    description: 'Approach pleasure with curiosity, knowledge and self-awareness.',
    icon: 'feather',
  },
  {
    number: '03',
    title: 'Discover What Feels Good',
    description: 'Develop a better understanding of your individual preferences.',
    icon: 'sparkles',
  },
  {
    number: '04',
    title: 'Build Sexual Confidence',
    description: 'Become more comfortable with your own understanding of pleasure.',
    icon: 'shield',
  },
  {
    number: '05',
    title: 'Learn Without Judgment',
    description: 'Engage with an educational resource that encourages curiosity and self-discovery.',
    icon: 'bookOpen',
  },
  {
    number: '06',
    title: 'Develop Self-Awareness',
    description: 'Create space for reflection, learning and a more informed relationship with your body.',
    icon: 'eye',
  },
];

export const AUDIENCE_PROFILES = [
  'Adults interested in learning about their bodies.',
  'People seeking greater self-awareness.',
  'Individuals interested in understanding pleasure.',
  'People who want to approach intimacy and personal confidence with more knowledge.',
  'Readers who appreciate practical educational resources.',
] as const;

export const RELATIONSHIP_PATHS = [
  {
    title: 'Single',
    description: 'You can work through the lessons and workbook exercises on your own, at your own pace.',
  },
  {
    title: 'Dating or In a Relationship',
    description:
      'Use the guide individually at your own pace or as a calm starting point for deeper communication.',
  },
] as const;

/**
 * Exact real workbook exercise supplied by Elizabeth Adewale (Exercise 1: What's Your Desire Style?)
 */
export const DESIRE_STYLE_EXERCISE = {
  title: "Exercise 1: What's Your Desire Style?",
  intro:
    "We've discussed spontaneous and responsive desire. Now it's time to reflect on how you typically experience sexual desire.",
  instruction: 'Read each statement and indicate whether it sounds like you.',
  prompt: 'How often do you experience the following?',
  options: ['Yes', 'No', 'Sometimes'] as const,
  statements: [
    'I sometimes experience sexual desire without any obvious trigger.',
    'Sexual thoughts, fantasies or memories can make me want to have sex.',
    'Seeing something sexually suggestive can suddenly put me in the mood.',
    "I sometimes find myself thinking about sex even when I don't have a sexual partner.",
  ],
  closingNote:
    "Each chapter comes with a workbook to help you reflect on what you've learned, explore your thoughts and put the information into practice.",
  pullQuote:
    'Because learning about pleasure is one thing. Applying that knowledge to your own life is another.',
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-is-it',
    question: 'What is The Pleasure Blueprint?',
    answer:
      'It is an educational guide and practical workbook designed to help readers understand their bodies, explore pleasure, discover what feels good and build sexual confidence.',
  },
  {
    id: 'who-is-it-for',
    question: 'Who is this book for?',
    answer:
      "Whether you're single, dating, in a relationship, or simply curious, it is designed for adults of different genders and age groups who want to develop greater body awareness, understanding and confidence.",
  },
  {
    id: 'techniques-book',
    question: 'Is this a book about sexual techniques?',
    answer:
      'No. The Pleasure Blueprint focuses on evidence-based education, self-discovery, body understanding, practical reflection exercises, and confidence rather than simply teaching sexual techniques.',
  },
  {
    id: 'cost',
    question: 'How much does it cost?',
    answer: 'The launch price is ₦15,000.',
  },
  {
    id: 'how-to-purchase',
    question: 'How do I purchase the book?',
    answer:
      'Click any purchase button on this website. You will be redirected to Selar, where you can complete your purchase securely.',
  },
  {
    id: 'launch-date',
    question: 'When does it launch?',
    answer: 'December 21, 2026.',
  },
  {
    id: 'digital-format',
    question: 'Is it a digital book?',
    answer:
      'It is offered as an ebook and practical workbook, with an interior designed to also suit printed paperback presentation.',
  },
];
