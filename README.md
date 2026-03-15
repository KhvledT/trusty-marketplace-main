# Trusty Marketplace

A modern e-commerce marketplace platform built with React, TypeScript, and Tailwind CSS, featuring vendor management, product catalog, shopping cart, and secure checkout functionality.

## Site Description

Trusty Marketplace is a comprehensive e-commerce platform designed to connect vendors with customers through a trusted, user-friendly interface. The platform features:

- **Multi-vendor marketplace** with verified vendor profiles
- **Product catalog** with advanced filtering and search capabilities
- **Shopping cart and checkout** system with secure payment processing
- **Review and rating system** for products and vendors
- **Responsive design** optimized for all devices
- **Category-based navigation** across 9 main product categories

## Technical Stack

### Frontend Framework
- **React 18.3.1** - Component-based UI framework
- **TypeScript 5.8.3** - Type-safe JavaScript development
- **Vite 7.3.1** - Fast development server and build tool

### UI Components & Styling
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **shadcn/ui** - Modern component library built on Radix UI
- **Framer Motion 11.18.2** - Animation library for smooth transitions
- **Lucide React 0.462.0** - Icon library

### State Management & Data
- **@tanstack/react-query 5.83.0** - Server state management
- **React Router DOM 6.30.1** - Client-side routing
- **Context API** - Cart state management

### Development Tools
- **ESLint 9.32.0** - Code linting and formatting
- **PostCSS 8.5.6** - CSS processing
- **Autoprefixer 10.4.21** - CSS vendor prefixing

## Project Structure

```
src/
├── components/
│   ├── layout/          # Header, footer, navigation
│   ├── ui/              # Reusable UI components
│   ├── CategoryNav.tsx  # Category navigation
│   ├── Filters.tsx      # Product filtering
│   └── ProductCard.tsx  # Product display component
├── context/
│   └── CartContext.tsx  # Shopping cart state management
├── data/
│   ├── products.ts      # Product data and utilities
│   ├── categories.ts    # Category definitions
│   ├── vendors.ts       # Vendor information
│   └── types.ts         # TypeScript type definitions
├── hooks/
│   ├── use-mobile.tsx   # Mobile detection
│   └── use-toast.ts     # Toast notifications
├── pages/
│   ├── Index.tsx        # Homepage
│   ├── ProductDetail.tsx # Product details
│   ├── VendorProfile.tsx # Vendor pages
│   ├── Cart.tsx         # Shopping cart
│   ├── Checkout.tsx     # Checkout process
│   └── VendorDashboard.tsx # Vendor management
└── App.tsx              # Main application component
```

## Key Features

### Product Management
- 12 sample products across multiple categories
- Product specifications and detailed descriptions
- Stock tracking and availability status
- Rating and review system
- Image galleries with multiple views

### Vendor System
- Verified vendor profiles with ratings
- Vendor-specific product collections
- Shipping and return policies
- Response time and sales metrics

### Shopping Experience
- Advanced filtering by price, rating, and vendor
- Category-based navigation
- Wishlist functionality
- Secure checkout process
- Order tracking capabilities

### Data Models

#### Product Interface
```typescript
interface Product {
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
```

#### Vendor Interface
```typescript
interface Vendor {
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
```

## Development Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or package manager

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd trusty-marketplace-main

# Install dependencies
npm install

# Start development server
npm run dev
```

### Available Scripts
- `npm run dev` - Start development server (http://localhost:8080)
- `npm run build` - Build for production
- `npm run build:dev` - Build for development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Configuration

### Vite Configuration
- Development server: `localhost:8080`
- Path alias: `@` maps to `./src`
- React SWC plugin for fast refresh
- Component tagger for development mode

### Tailwind CSS
- Configured with custom theme
- Typography plugin for rich text styling
- Responsive breakpoints for mobile-first design

## Browser Support
- Modern browsers with ES6+ support
- Responsive design for mobile, tablet, and desktop
- Progressive enhancement for older browsers

## Performance Features
- Code splitting with React Router
- Lazy loading for optimal performance
- Optimized images and assets
- Efficient state management with React Query
