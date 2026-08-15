export interface Cafe {
  id: string;
  name: string;
  location: string;
  neighborhood: string;
  city: string;
  rating: number;
  reviewCount: number;
  followersCount?: string;
  tags: string[];
  image: string;
  isOfficial?: boolean;
  menuItems?: MenuItem[];
  description?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  price: string;
  category?: string;
}

export interface User {
  name: string;
  handle: string;
  avatar: string;
  initials: string;
}

export interface Review {
  id: string;
  user: User;
  cafeName: string;
  location: string;
  timeAgo: string;
  content: string;
  rating: number;
  tags: string[];
  likes: number;
  comments: number;
  images?: string[];
  interactingAvatars?: string[];
}

export interface UserProfileData {
  name: string;
  handle: string;
  city: string;
  avatar: string;
  initials: string;
  stats: {
    visited: number;
    favorites: number;
    avgRating: number;
  };
  topCafes: string[];
  recentReviewsCount: number;
}

export interface JournalMonth {
  month: string;
  cafes: string[];
}

export interface JournalData {
  year: number;
  totalSpots: number;
  neighbourhoodsCount: number;
  timeline: JournalMonth[];
}
