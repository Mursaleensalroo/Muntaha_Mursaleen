// ═══════════════════════════════════════════════════════════════
//  EDIT THIS FILE TO PERSONALIZE YOUR KEEPSAKE
//  Change names, date, story chapters, and gallery here.
// ═══════════════════════════════════════════════════════════════

export const siteConfig = {
  // Your names
  partnerOne: 'Aarav',
  partnerTwo: 'Anaya',

  // Wedding date — ISO format (YYYY-MM-DDTHH:MM:SS)
  weddingDate: '2026-08-16T11:00:00',
  weddingDateDisplay: 'Sixteenth of August',
  weddingYear: 'Two thousand twenty six',

  // Location (optional — leave empty to hide)
  location: 'Goa, India',

  // Tagline shown on hero
  tagline: 'A love letter, in chapters',

  // Opening quote
  openingQuote: {
    text: 'To love another person is to see the face of God.',
    attribution: 'Victor Hugo',
  },
};

// ═══════════════════════════════════════════════════════════════
//  YOUR STORY — Add as many chapters as you like
// ═══════════════════════════════════════════════════════════════

export type Chapter = {
  number: string;        // 'I', 'II', 'III' or '01', '02'
  date: string;          // 'Spring 2019' or 'March 12, 2020'
  title: string;
  body: string;          // Can be multiple paragraphs separated by \n\n
  image?: string;        // Optional: '/photos/story-01.jpg'
  imageAlt?: string;
  imagePosition?: 'left' | 'right';
};

export const chapters: Chapter[] = [
  {
    number: 'I',
    date: 'Autumn, 2019',
    title: 'A coincidence, almost missed',
    body: 'It started with a question neither of us remembers asking. A friend\'s gathering, a quiet corner, a conversation that should have ended after five minutes but somehow stretched into two hours.\n\nThere was no fireworks, no script. Just the slow surprise of finding someone who laughs at the same things, who finishes the sentences you didn\'t know you were starting.',
    image: '/photos/story-01.jpg',
    imageAlt: 'The beginning',
    imagePosition: 'right',
  },
  {
    number: 'II',
    date: 'Winter, 2019',
    title: 'The first proper date',
    body: 'A small restaurant we had both been meaning to try. You ordered the wrong thing on purpose and ate mine instead. I pretended to mind.\n\nWe walked afterward, the kind of walk that has no destination — past closed shopfronts and quiet streets, until it was so late it was almost early.',
    image: '/photos/story-02.jpg',
    imageAlt: 'First date',
    imagePosition: 'left',
  },
  {
    number: 'III',
    date: 'Summer, 2021',
    title: 'The trip that changed things',
    body: 'We had planned for the mountains and got rain for five days straight. You said it was the best holiday of your life. I knew then.',
    image: '/photos/story-03.jpg',
    imageAlt: 'Together travelling',
    imagePosition: 'right',
  },
  {
    number: 'IV',
    date: 'Spring, 2023',
    title: 'Building a small world',
    body: 'A flat with too many plants. A coffee machine that became a daily ritual. The kind of love that lives in the ordinary: groceries, laundry folded together, who gets the window seat on the train.\n\nIt is in these unglamorous hours that I learned what forever might feel like.',
    image: '/photos/story-04.jpg',
    imageAlt: 'Daily life',
    imagePosition: 'left',
  },
  {
    number: 'V',
    date: 'Winter, 2025',
    title: 'A question, an answer',
    body: 'I had a speech prepared. I forgot every word.\n\nYou said yes before I had properly asked.',
    image: '/photos/story-05.jpg',
    imageAlt: 'The proposal',
    imagePosition: 'right',
  },
  {
    number: 'VI',
    date: 'August 16, 2026',
    title: 'And so, here we are',
    body: 'A day we have rehearsed in conversation a thousand times, finally arriving.\n\nThe rest of this story we get to write together.',
  },
];

// ═══════════════════════════════════════════════════════════════
//  GALLERY — Featured photos + albums
// ═══════════════════════════════════════════════════════════════

export type Photo = {
  src: string;
  alt: string;
  caption?: string;
  date?: string;
  // Aspect ratio hint for the masonry layout: 'tall' | 'wide' | 'square'
  shape?: 'tall' | 'wide' | 'square';
};

export type Album = {
  slug: string;
  title: string;
  date: string;
  description: string;
  cover: string;       // Path to cover photo
  photos: Photo[];
};

// Photos that get featured on the main gallery page (above the albums grid)
export const featuredPhotos: Photo[] = [
  { src: '/photos/featured-01.jpg', alt: 'Featured moment 1', caption: 'The morning we said yes to forever', shape: 'wide' },
  { src: '/photos/featured-02.jpg', alt: 'Featured moment 2', caption: 'On a Sunday in Lisbon', shape: 'tall' },
  { src: '/photos/featured-03.jpg', alt: 'Featured moment 3', caption: 'Goa, the year it rained', shape: 'square' },
  { src: '/photos/featured-04.jpg', alt: 'Featured moment 4', caption: 'A quiet afternoon', shape: 'square' },
  { src: '/photos/featured-05.jpg', alt: 'Featured moment 5', caption: 'Dancing in the kitchen', shape: 'wide' },
];

export const albums: Album[] = [
  {
    slug: 'engagement',
    title: 'The engagement',
    date: 'December 2025',
    description: 'A weekend we will remember for the rest of our lives.',
    cover: '/photos/engagement-cover.jpg',
    photos: [
      { src: '/photos/engagement-01.jpg', alt: 'Engagement 1', shape: 'tall' },
      { src: '/photos/engagement-02.jpg', alt: 'Engagement 2', shape: 'square' },
      { src: '/photos/engagement-03.jpg', alt: 'Engagement 3', shape: 'wide' },
      { src: '/photos/engagement-04.jpg', alt: 'Engagement 4', shape: 'square' },
      { src: '/photos/engagement-05.jpg', alt: 'Engagement 5', shape: 'tall' },
      { src: '/photos/engagement-06.jpg', alt: 'Engagement 6', shape: 'wide' },
    ],
  },
  {
    slug: 'travels',
    title: 'Where we have been',
    date: '2019 — Present',
    description: 'Cities, beaches, mountains, and the long drives in between.',
    cover: '/photos/travels-cover.jpg',
    photos: [
      { src: '/photos/travels-01.jpg', alt: 'Travels 1', caption: 'Lisbon, Portugal', shape: 'wide' },
      { src: '/photos/travels-02.jpg', alt: 'Travels 2', caption: 'Kyoto, Japan', shape: 'tall' },
      { src: '/photos/travels-03.jpg', alt: 'Travels 3', caption: 'Goa, India', shape: 'square' },
      { src: '/photos/travels-04.jpg', alt: 'Travels 4', caption: 'Rome, Italy', shape: 'tall' },
      { src: '/photos/travels-05.jpg', alt: 'Travels 5', caption: 'Reykjavik, Iceland', shape: 'wide' },
      { src: '/photos/travels-06.jpg', alt: 'Travels 6', caption: 'Bali, Indonesia', shape: 'square' },
    ],
  },
  {
    slug: 'everyday',
    title: 'The ordinary days',
    date: 'A continuous record',
    description: 'Coffee, kitchens, quiet afternoons. The small things that built us.',
    cover: '/photos/everyday-cover.jpg',
    photos: [
      { src: '/photos/everyday-01.jpg', alt: 'Everyday 1', shape: 'square' },
      { src: '/photos/everyday-02.jpg', alt: 'Everyday 2', shape: 'wide' },
      { src: '/photos/everyday-03.jpg', alt: 'Everyday 3', shape: 'tall' },
      { src: '/photos/everyday-04.jpg', alt: 'Everyday 4', shape: 'square' },
    ],
  },
  {
    slug: 'family',
    title: 'Family',
    date: 'Across the years',
    description: 'The people who made us, and the people we have made our own.',
    cover: '/photos/family-cover.jpg',
    photos: [
      { src: '/photos/family-01.jpg', alt: 'Family 1', shape: 'wide' },
      { src: '/photos/family-02.jpg', alt: 'Family 2', shape: 'square' },
      { src: '/photos/family-03.jpg', alt: 'Family 3', shape: 'tall' },
      { src: '/photos/family-04.jpg', alt: 'Family 4', shape: 'square' },
    ],
  },
];
