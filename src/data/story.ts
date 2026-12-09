export interface StoryChapter {
  id: string;
  index: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  paragraphs: string[];
  quote: string;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'beginning',
    index: '01',
    tabLabel: 'The Beginning',
    title: 'From a Little Home Kitchen',
    subtitle: '27 July 2026 — Taking the first step',
    paragraphs: [
      'Every meaningful journey begins with a small step. Mine began with a simple love for baking and the courage to turn that love into something of my own on 27 July 2026.',
      'One week later, I received my very first order. It may have been the beginning of a small business, but to me it was a big moment—someone was willing to trust me with a cake for their special occasion, and that trust meant everything.',
      'That is how RJ19 Bakes began: not with a grand bakery or a big team, but with a home kitchen, a passion for creating, and the determination to keep learning one cake at a time.',
    ],
    quote: '“A small beginning can hold a very big dream.”',
  },
  {
    id: 'more-than-baking',
    index: '02',
    tabLabel: 'More Than Baking',
    title: 'More Than Baking',
    subtitle: 'Building a business while caring for a family',
    paragraphs: [
      'A home baker works in the same space where family life happens. Balancing everyday home responsibilities with a growing passion takes planning, patience, and showing up even on demanding days.',
      'Every order is also a lesson. Baking teaches patience and attention to detail. Decorating teaches practice and persistence. Serving customers teaches listening, care, and trust—and running a small business proves that confidence grows through action, not by waiting until everything feels perfect.',
    ],
    quote: '“Progress does not always happen in one big leap. Sometimes it means showing up and trying again.”',
  },
  {
    id: 'daughters-cake',
    index: '03',
    tabLabel: '1st Birthday Cake',
    title: 'The Cake That Means the Most',
    subtitle: 'A mother’s love, made by hand',
    paragraphs: [
      'Every baker has creations they remember, but one cake will always hold a special place in my heart: the cake I made with my own hands for my little daughter’s first birthday.',
      'A child’s first birthday is a once-in-a-lifetime milestone. Making her cake was my way of giving her something personal, created by her mumma with love—bringing together motherhood and baking in my most emotional achievement so far.',
      'I hope that one day she looks back and knows that her mumma followed a dream, and that one of the most special creations in that journey was made just for her.',
    ],
    quote: '“Some cakes are made with emotions and become memories for a lifetime.”',
  },
  {
    id: 'dream-bigger',
    index: '04',
    tabLabel: 'Dream Bigger',
    title: 'A Dream Bigger Than Cakes',
    subtitle: 'Growing, teaching & opening doors for women',
    paragraphs: [
      'My dream for RJ19 Bakes goes beyond making beautiful cakes. I want to create opportunities for women who wish to earn for themselves, build confidence, and create something of their own.',
      'One of my biggest dreams is to become a baking teacher—to share what I learn, guide others with patience, and create a welcoming space where women can practise, grow, and move towards earning independently.',
    ],
    quote: '“If my journey can inspire another woman to take her first step, that is the truest achievement.”',
  },
];

export const BRAND_VALUES: string[] = [
  'Cakes created with care and a personal touch.',
  'Celebrations made sweeter with thoughtful baking.',
  'Continuous learning, honest effort and quality.',
  'A belief that women can build skills, confidence and independence.',
  'A dream to grow, teach and inspire.',
];

export const FOUNDER_MILESTONES = [
  { label: 'Started Baking', value: '27 July 2026', detail: 'First steps in a home kitchen' },
  { label: 'First Customer Order', value: '1 Week In', detail: 'First celebration entrusted to Khushi' },
  { label: 'Heartfelt Creation', value: '1st Birthday Cake', detail: 'Handcrafted for her daughter' },
  { label: 'Future Vision', value: 'Baking Classes', detail: 'Empowering women to earn independently' },
];
