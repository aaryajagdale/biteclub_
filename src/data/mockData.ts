import type { Cafe, Review, UserProfileData, JournalData } from '../types';

export const mockCafes: Cafe[] = [
  {
    id: 'subko-coffee',
    name: 'Subko Coffee',
    location: 'Bandra West, Mumbai',
    neighborhood: 'Bandra West',
    city: 'Mumbai',
    rating: 4.8,
    reviewCount: 312,
    followersCount: '2.4k',
    tags: ['Coffee', 'Study', 'Aesthetic'],
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop',
    isOfficial: true,
    description: 'Specialty coffee roasters and bakehouse serving single-origin Indian coffees in a restored heritage space in Bandra.'
  },
  {
    id: 'third-wave',
    name: 'Third Wave Roastery',
    location: 'Indiranagar, Bengaluru',
    neighborhood: 'Indiranagar',
    city: 'Bengaluru',
    rating: 4.6,
    reviewCount: 208,
    followersCount: '1.2k',
    tags: ['Work', 'Coffee', 'Budget'],
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1200&auto=format&fit=crop',
    isOfficial: true,
    description: 'High energy specialty coffee shop with fast wifi, comfortable work desks, and custom pour-over brews.',
    menuItems: [
      { id: 'm1', name: 'Single Origin Filter', price: '₹280', category: 'Coffee' },
      { id: 'm2', name: 'Cortado', price: '₹240', category: 'Coffee' },
      { id: 'm3', name: 'Miso Banana Bread', price: '₹320', category: 'Bakery' },
      { id: 'm4', name: 'Iced Spanish Latte', price: '₹290', category: 'Cold Coffee' },
      { id: 'm5', name: 'Avocado Toast', price: '₹390', category: 'Food' }
    ]
  },
  {
    id: 'garden-room',
    name: 'The Garden Room',
    location: 'Kalyani Nagar, Pune',
    neighborhood: 'Kalyani Nagar',
    city: 'Pune',
    rating: 4.7,
    reviewCount: 164,
    followersCount: '980',
    tags: ['Date', 'Aesthetic', 'Brunch'],
    image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=1200&auto=format&fit=crop',
    isOfficial: false,
    description: 'Botanical café sanctuary surrounded by lush tropical greenery, artisanal pastries, and daylight filtering through glass arches.'
  },
  {
    id: 'maison-pastry',
    name: 'Maison Pastry Room',
    location: 'Hauz Khas, Delhi',
    neighborhood: 'Hauz Khas',
    city: 'Delhi',
    rating: 4.9,
    reviewCount: 421,
    followersCount: '3.1k',
    tags: ['Desserts', 'Brunch', 'Coffee'],
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop',
    isOfficial: true,
    description: 'Parisian-inspired patisserie crafting French viennoiserie, sourdough brunch dishes, and custom dark roast espresso blends.'
  },
  {
    id: 'blue-tokai',
    name: 'Blue Tokai Coffee',
    location: 'Indiranagar, Bengaluru',
    neighborhood: 'Indiranagar',
    city: 'Bengaluru',
    rating: 4.7,
    reviewCount: 290,
    followersCount: '1.8k',
    tags: ['Work', 'Coffee', 'Outdoor'],
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?q=80&w=1200&auto=format&fit=crop',
    isOfficial: true,
    description: 'Direct-trade Indian coffee roasters offering fresh estate brews, pet-friendly gardens, and casual community seating.'
  },
  {
    id: 'kala-ghoda',
    name: 'Kala Ghoda Café',
    location: 'Fort, Mumbai',
    neighborhood: 'Fort',
    city: 'Mumbai',
    rating: 4.8,
    reviewCount: 380,
    followersCount: '2.1k',
    tags: ['Aesthetic', 'Brunch', 'Coffee'],
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
    isOfficial: false,
    description: 'Iconic art district spot known for organic baked goods, cozy loft seating, and rich pour-overs in historical South Mumbai.'
  }
];

export const mockSocialReviews: Review[] = [
  {
    id: 'rev-1',
    user: {
      name: 'Sarah Deshmukh',
      handle: '@sarah_d',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
      initials: 'SD'
    },
    cafeName: 'Subko Coffee',
    location: 'Bandra West, Mumbai',
    timeAgo: '2h',
    content: '"The coffee is insane and the vibe is perfect for getting work done."',
    rating: 5,
    tags: ['Coffee', 'Study', 'Aesthetic'],
    likes: 128,
    comments: 24,
    images: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=600&auto=format&fit=crop'
    ],
    interactingAvatars: ['SD', 'MK', 'AR']
  },
  {
    id: 'rev-2',
    user: {
      name: 'Mira K.',
      handle: '@mirak',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop',
      initials: 'MK'
    },
    cafeName: 'Blue Tokai',
    location: 'Indiranagar, Bengaluru',
    timeAgo: '6h',
    content: '"Sunny courtyard seating, great filter brew. Gets busy after 11 — go early!"',
    rating: 5,
    tags: ['Brunch', 'Outdoor'],
    likes: 84,
    comments: 11,
    images: [
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=800&auto=format&fit=crop'
    ],
    interactingAvatars: ['SD', 'NM', 'AR']
  },
  {
    id: 'rev-3',
    user: {
      name: 'Arjun Mehta',
      handle: '@arjun',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
      initials: 'AR'
    },
    cafeName: 'Maison Pastry Room',
    location: 'Hauz Khas, Delhi',
    timeAgo: '1d',
    content: '"Hands down the best pistachio croissant in Delhi. Pair it with their flat white."',
    rating: 5,
    tags: ['Desserts', 'Brunch'],
    likes: 156,
    comments: 32,
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop'
    ],
    interactingAvatars: ['MS', 'MK', 'AR']
  }
];

export const mockUserProfile: UserProfileData = {
  name: 'Mira Shah',
  handle: '@mirashah',
  city: 'Mumbai',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
  initials: 'MS',
  stats: {
    visited: 27,
    favorites: 8,
    avgRating: 4.3
  },
  topCafes: ['Subko Coffee', 'The Garden Room', 'Maison Pastry Room'],
  recentReviewsCount: 14
};

export const mockJournalData: JournalData = {
  year: 2026,
  totalSpots: 27,
  neighbourhoodsCount: 4,
  timeline: [
    {
      month: 'August',
      cafes: ['Subko Coffee', 'Kala Ghoda Café', 'Maison Pastry Room']
    },
    {
      month: 'July',
      cafes: ['The Garden Room', 'Blue Tokai', 'Araku Coffee']
    }
  ]
};
