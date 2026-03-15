export interface Vendor {
  id: string;
  slug: string;
  name: string;
  logo: string;
  coverImage: string;
  description: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  joinedDate: string;
  location: string;
  shippingSpeed: 'Fast' | 'Standard' | 'Economy';
  responseTime: string;
  policies: {
    shipping: string;
    returns: string;
  };
  topCategories: string[];
  totalSales: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  images: string[];
  price: number;
  originalPrice?: number;
  description: string;
  vendorId: string;
  category: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  tags: string[];
  specifications: Record<string, string>;
}

export interface Review {
  id: string;
  productId: string;
  vendorId: string;
  authorName: string;
  authorAvatar: string;
  rating: number;
  title: string;
  content: string;
  date: string;
  isVerifiedPurchase: boolean;
  helpfulCount: number;
  images?: string[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  productCount: number;
}
