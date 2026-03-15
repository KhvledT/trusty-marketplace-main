import { Category } from './types';

export const categories: Category[] = [
  { id: 'c1', name: 'Home Décor', slug: 'home-decor', icon: '🏠', productCount: 156 },
  { id: 'c2', name: 'Electronics', slug: 'electronics', icon: '💻', productCount: 243 },
  { id: 'c3', name: 'Kitchen', slug: 'kitchen', icon: '🍳', productCount: 89 },
  { id: 'c4', name: 'Clothing', slug: 'clothing', icon: '👕', productCount: 312 },
  { id: 'c5', name: 'Accessories', slug: 'accessories', icon: '👜', productCount: 178 },
  { id: 'c6', name: 'Wellness', slug: 'wellness', icon: '🧘', productCount: 95 },
  { id: 'c7', name: 'Skincare', slug: 'skincare', icon: '✨', productCount: 124 },
  { id: 'c8', name: 'Fitness', slug: 'fitness', icon: '💪', productCount: 67 },
  { id: 'c9', name: 'Sustainable', slug: 'sustainable', icon: '🌱', productCount: 203 },
];

export const getCategoryBySlug = (slug: string): Category | undefined => {
  return categories.find(c => c.slug === slug);
};
