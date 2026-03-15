import React from 'react';
import { Link } from 'react-router-dom';
import { Vendor } from '@/data/types';
import { getProductsByVendor } from '@/data/products';
import RatingStars from '@/components/ui/RatingStars';
import VerifiedBadge from '@/components/ui/VerifiedBadge';
import { MapPin, Clock, Package } from 'lucide-react';
import { motion } from 'framer-motion';

interface VendorCardProps {
  vendor: Vendor;
  showProducts?: boolean;
  index?: number;
}

const VendorCard: React.FC<VendorCardProps> = ({ vendor, showProducts = true, index = 0 }) => {
  const vendorProducts = getProductsByVendor(vendor.id).slice(0, 3);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
    >
      <Link to={`/vendor/${vendor.slug}`} className="block group">
        <div className="card-marketplace overflow-hidden">
          {/* Cover Image */}
          <div className="relative h-24 overflow-hidden">
            <img
              src={vendor.coverImage}
              alt={`${vendor.name} cover`}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
          </div>

          {/* Vendor Info */}
          <div className="relative px-4 pb-4">
            {/* Avatar */}
            <div className="absolute -top-8 left-4">
              <img
                src={vendor.logo}
                alt={vendor.name}
                className="w-16 h-16 rounded-xl object-cover border-4 border-card shadow-md"
              />
            </div>

            {/* Content */}
            <div className="pt-10">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">
                  {vendor.name}
                </h3>
                {vendor.isVerified && <VerifiedBadge size="sm" />}
              </div>

              {/* Rating */}
              <div className="mb-3">
                <RatingStars rating={vendor.rating} size="sm" showValue reviewCount={vendor.reviewCount} />
              </div>

              {/* Meta */}
              <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mb-3">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {vendor.location}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {vendor.responseTime}
                </span>
                <span className="flex items-center gap-1">
                  <Package className="w-3 h-3" />
                  {vendor.totalSales.toLocaleString()} sales
                </span>
              </div>

              {/* Top Products Preview */}
              {showProducts && vendorProducts.length > 0 && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-border">
                  {vendorProducts.map(product => (
                    <div key={product.id} className="w-12 h-12 rounded-lg overflow-hidden bg-secondary">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  {vendorProducts.length === 3 && (
                    <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                      <span className="text-xs text-muted-foreground font-medium">+more</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default VendorCard;
