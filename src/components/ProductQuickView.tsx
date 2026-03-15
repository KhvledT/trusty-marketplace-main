import React from 'react';
import { Product } from '@/data/types';
import { getVendorById } from '@/data/vendors';
import RatingStars from '@/components/ui/RatingStars';
import VerifiedBadge from '@/components/ui/VerifiedBadge';
import { ShoppingCart, X, Check } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

interface ProductQuickViewProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

const ProductQuickView: React.FC<ProductQuickViewProps> = ({ product, isOpen, onClose }) => {
  const vendor = getVendorById(product.vendorId);
  const { addToCart } = useCart();
  const [added, setAdded] = React.useState(false);

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;

  const handleAddToCart = () => {
    addToCart(product.id, 1);
    setAdded(true);
    toast.success(`${product.name} added to cart`);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-card text-card-foreground w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl z-10 grid md:grid-cols-2 gap-6 p-6"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-secondary/50 rounded-full hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="aspect-square rounded-xl overflow-hidden bg-secondary w-full">
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
          </div>

          <div className="flex flex-col justify-center">
            {vendor && (
              <div className="flex items-center gap-2 mb-3">
                <img src={vendor.logo} alt={vendor.name} className="w-6 h-6 rounded-full object-cover" />
                <span className="text-sm font-medium text-muted-foreground">{vendor.name}</span>
                {vendor.isVerified && <VerifiedBadge size="sm" />}
              </div>
            )}
            <h2 className="text-2xl md:text-3xl font-bold mb-3">{product.name}</h2>
            <div className="mb-4">
              <RatingStars rating={product.rating} size="sm" showValue reviewCount={product.reviewCount} />
            </div>
            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
              {hasDiscount && (
                <span className="text-lg text-muted-foreground line-through">${product.originalPrice?.toFixed(2)}</span>
              )}
            </div>
            <p className="text-muted-foreground mb-6 line-clamp-3">{product.description}</p>
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock || added}
              className="w-full btn-primary flex items-center justify-center gap-2 py-4 text-lg"
            >
              {added ? (
                <>
                  <Check className="w-5 h-5" /> Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" /> Add to Cart
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default ProductQuickView;
