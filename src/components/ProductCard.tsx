import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/data/types';
import { getVendorById } from '@/data/vendors';
import RatingStars from '@/components/ui/RatingStars';
import VerifiedBadge from '@/components/ui/VerifiedBadge';
import { ShoppingCart, Eye } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import ProductQuickView from '@/components/ProductQuickView';

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index = 0 }) => {
  const vendor = getVendorById(product.vendorId);
  const { addToCart } = useCart();
  const [isQuickViewOpen, setIsQuickViewOpen] = React.useState(false);

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product.id, 1);
    toast.success(`${product.name} added to your cart.`);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickViewOpen(true);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        whileHover={{ y: -5 }}
      >
        <Link to={`/product/${product.slug}`} className="block group">
        <div className="card-marketplace overflow-hidden">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {hasDiscount && (
              <span className="absolute top-3 left-3 px-2 py-1 bg-destructive text-destructive-foreground text-xs font-bold rounded-md">
                -{discountPercent}%
              </span>
            )}
            {!product.inStock && (
              <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                <span className="text-muted-foreground font-semibold">Out of Stock</span>
              </div>
            )}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              <div className="flex gap-2 pointer-events-auto mt-20 group-hover:mt-0 transition-all duration-300">
                <button
                  onClick={handleQuickView}
                  className="p-2.5 bg-card/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                  aria-label="Quick view"
                >
                  <Eye className="w-5 h-5 text-foreground hover:text-primary-foreground" />
                </button>
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="p-2.5 bg-card/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                  aria-label="Add to cart"
                >
                  <ShoppingCart className="w-5 h-5 text-foreground hover:text-primary-foreground" />
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Vendor Info */}
            {vendor && (
              <div className="flex items-center gap-2 mb-2">
                <img
                  src={vendor.logo}
                  alt={vendor.name}
                  className="w-5 h-5 rounded-full object-cover"
                />
                <span className="text-xs text-muted-foreground truncate">{vendor.name}</span>
                {vendor.isVerified && (
                  <VerifiedBadge size="sm" />
                )}
              </div>
            )}

            {/* Product Name */}
            <h3 className="font-semibold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="mb-2">
              <RatingStars rating={product.rating} size="sm" reviewCount={product.reviewCount} />
            </div>

            {/* Price */}
            <div className="flex items-center gap-2">
              <span className="price-tag">${product.price.toFixed(2)}</span>
              {hasDiscount && (
                <span className="price-original">${product.originalPrice?.toFixed(2)}</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
      <ProductQuickView 
        product={product} 
        isOpen={isQuickViewOpen} 
        onClose={() => setIsQuickViewOpen(false)} 
      />
    </>
  );
};

export default ProductCard;
