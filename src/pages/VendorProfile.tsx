import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getVendorBySlug } from '@/data/vendors';
import { getProductsByVendor } from '@/data/products';
import { getReviewsByVendor } from '@/data/reviews';
import ProductCard from '@/components/ProductCard';
import RatingStars from '@/components/ui/RatingStars';
import VerifiedBadge from '@/components/ui/VerifiedBadge';
import { MapPin, Clock, Package, Calendar, Truck, RefreshCw, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const VendorProfile: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const vendor = getVendorBySlug(slug || '');

  if (!vendor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Vendor not found</h1>
          <Link to="/" className="text-primary hover:underline">Back to marketplace</Link>
        </div>
      </div>
    );
  }

  const vendorProducts = getProductsByVendor(vendor.id);
  const vendorReviews = getReviewsByVendor(vendor.id);

  return (
    <div className="min-h-screen bg-background">
      {/* Cover Image */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={vendor.coverImage}
          alt={`${vendor.name} cover`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Vendor Info */}
      <div className="marketplace-container relative -mt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row gap-6 items-start"
        >
          {/* Avatar & Basic Info */}
          <div className="flex-shrink-0">
            <img
              src={vendor.logo}
              alt={vendor.name}
              className="w-28 h-28 md:w-36 md:h-36 rounded-2xl object-cover border-4 border-card shadow-lg"
            />
          </div>

          <div className="flex-1 pt-4 md:pt-8">
            <div className="flex flex-wrap items-start gap-3 mb-3">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">{vendor.name}</h1>
              {vendor.isVerified && <VerifiedBadge size="md" />}
            </div>

            <div className="mb-4">
              <RatingStars rating={vendor.rating} size="lg" showValue reviewCount={vendor.reviewCount} />
            </div>

            <p className="text-muted-foreground max-w-2xl mb-6">{vendor.description}</p>

            {/* Meta Info */}
            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                {vendor.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                Responds {vendor.responseTime}
              </span>
              <span className="flex items-center gap-1.5">
                <Package className="w-4 h-4" />
                {vendor.totalSales.toLocaleString()} sales
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                Joined {new Date(vendor.joinedDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
              </span>
            </div>
          </div>

          {/* Contact Button */}
          <div className="flex-shrink-0">
            <button className="btn-primary flex items-center gap-2">
              <MessageCircle className="w-4 h-4" />
              Contact Seller
            </button>
          </div>
        </motion.div>

        {/* Policies */}
        <div className="grid md:grid-cols-2 gap-4 mt-8">
          <div className="card-marketplace p-4">
            <div className="flex items-center gap-2 mb-2">
              <Truck className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Shipping Policy</h3>
            </div>
            <p className="text-sm text-muted-foreground">{vendor.policies.shipping}</p>
          </div>
          <div className="card-marketplace p-4">
            <div className="flex items-center gap-2 mb-2">
              <RefreshCw className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Return Policy</h3>
            </div>
            <p className="text-sm text-muted-foreground">{vendor.policies.returns}</p>
          </div>
        </div>

        {/* Products */}
        <section className="py-12">
          <h2 className="section-title mb-6">Products by {vendor.name}</h2>
          {vendorProducts.length === 0 ? (
            <p className="text-muted-foreground">No products available.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {vendorProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </section>

        {/* Reviews */}
        <section className="py-12 border-t border-border">
          <h2 className="section-title mb-6">Customer Reviews</h2>
          {vendorReviews.length === 0 ? (
            <p className="text-muted-foreground">No reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {vendorReviews.map(review => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card-marketplace p-4"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={review.authorAvatar}
                      alt={review.authorName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-foreground">{review.authorName}</span>
                        {review.isVerifiedPurchase && (
                          <VerifiedBadge type="purchase" size="sm" />
                        )}
                      </div>
                      <RatingStars rating={review.rating} size="sm" />
                      <h4 className="font-medium text-foreground mt-2">{review.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{review.content}</p>
                      <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                        <span>{new Date(review.date).toLocaleDateString()}</span>
                        <span>{review.helpfulCount} found this helpful</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default VendorProfile;
