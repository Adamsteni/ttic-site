const imageSequence = (prefix, count, pad = 2) =>
  Array.from({ length: count }, (_, i) =>
    `gallery-images/${prefix}-${String(i + 1).padStart(pad, '0')}.jpg`
  );

export const galleryFilters = [
  { id: 'all', label: 'All Highlights' },
  { id: 'labs', label: 'Classrooms & Labs' },
  { id: 'early', label: 'Early Years' },
  { id: 'sports', label: 'Sports & Culture' },
  { id: 'clubs', label: 'Clubs & Extracurricular' },
];

export const galleryItems = [
  {
    id: 'science-labs',
    category: 'labs',
    badge: 'Classrooms & Labs',
    badgeClass: 'bg-navy/90 text-gold',
    fallback: 'https://placehold.co/800x500/0F294A/F2B705?text=Science+Laboratory',
    title: 'Modern Science Laboratories',
    description: 'Fully stocked Physics, Chemistry & Biology labs for practical WAEC/NECO mastery.',
    alt: 'Secondary School Science Laboratory',
    slides: ['https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80'],
  },
  {
    id: 'montessori',
    category: 'early',
    badge: 'Early Years',
    badgeClass: 'bg-horizon text-navy',
    fallback: 'https://placehold.co/800x500/B8D4E8/0F294A?text=Early+Years',
    title: 'Interactive Montessori Rooms',
    description: 'Bright, tactile learning aids that make phonics and counting joyful for toddlers.',
    slides: ['gallery-images/early-years.jpg'],
  },
  {
    id: 'sports',
    category: 'sports',
    badge: 'Sports & Culture',
    badgeClass: 'bg-gold text-navy',
    fallback: 'https://placehold.co/800x500/F2B705/0F294A?text=Inter-House+Sports',
    title: 'Annual Inter-House Sports',
    description: 'Building teamwork, physical fitness, and healthy sportsmanship across all houses.',
    slides: imageSequence('sports', 30),
    interval: 3200,
  },
  {
    id: 'clubs',
    category: 'clubs',
    badge: 'Clubs & Extracurricular',
    badgeClass: 'bg-gold text-navy',
    fallback: 'https://placehold.co/800x500/F2B705/0F294A?text=Clubs+%26+Extracurricular',
    title: 'Club & Extracurricular',
    description: 'Creative, sporting, and leadership clubs that help every pupil discover talents beyond the classroom.',
    slides: imageSequence('clubs', 3),
  },
  {
    id: 'heritage',
    category: 'sports',
    badge: 'Sports & Culture',
    badgeClass: 'bg-gold text-navy',
    fallback: 'https://placehold.co/800x500/F2B705/0F294A?text=Nigerian+Cultural+Day',
    title: 'Nigerian Cultural Heritage Day',
    description: 'Celebrating unity in diversity through traditional attire, drama, music, and cuisine.',
    slides: imageSequence('heritage', 3),
  },
  {
    id: 'literacy',
    category: 'early',
    badge: 'Early Years',
    badgeClass: 'bg-horizon text-navy',
    fallback: 'https://placehold.co/800x500/B8D4E8/0F294A?text=Reading+%26+Literacy+Nook',
    title: 'Early Literacy & Reading Nook',
    description: 'Cultivating a lifelong love for books and confident diction from an early age.',
    slides: imageSequence('literacy', 2),
  },
];
