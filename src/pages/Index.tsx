import React, { useState, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { products } from "@/data/products";
import { vendors } from "@/data/vendors";
import ProductCard from "@/components/ProductCard";
import VendorCard from "@/components/VendorCard";
import VendorCompare from "@/components/VendorCompare";
import CategoryNav from "@/components/CategoryNav";
import Filters, { FilterState } from "@/components/Filters";
import TrustBadge from "@/components/ui/TrustBadge";
import { Shield, ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Index: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("q")?.toLowerCase() || "";
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 200],
    minRating: 0,
    vendorIds: [],
    inStockOnly: false,
  });

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Search filter
      if (
        searchQuery &&
        !product.name.toLowerCase().includes(searchQuery) &&
        !product.description.toLowerCase().includes(searchQuery)
      ) {
        return false;
      }

      // Category filter
      if (
        selectedCategory &&
        product.category.toLowerCase().replace(/\s+/g, "-") !== selectedCategory
      ) {
        return false;
      }
      if (
        product.price < filters.priceRange[0] ||
        product.price > filters.priceRange[1]
      ) {
        return false;
      }
      if (filters.minRating > 0 && product.rating < filters.minRating) {
        return false;
      }
      if (
        filters.vendorIds.length > 0 &&
        !filters.vendorIds.includes(product.vendorId)
      ) {
        return false;
      }
      if (filters.inStockOnly && !product.inStock) {
        return false;
      }
      return true;
    });
  }, [selectedCategory, filters, searchQuery]);

  const featuredProducts = products
    .filter((p) => p.originalPrice && p.originalPrice > p.price)
    .slice(0, 4);
  const featuredVendors = vendors.filter((v) => v.isVerified).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/30">
        <div className="marketplace-container py-12 md:py-20">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <Shield className="w-4 h-4" />
                Trusted by 50,000+ buyers
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
                Discover Quality Products from
                <span className="text-primary"> Verified Sellers</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl">
                Shop with confidence. Every vendor is vetted, every purchase
                protected. Find unique products from trusted sellers worldwide.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#products"
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Start Shopping
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  to="/vendor-dashboard"
                  className="px-6 py-3 rounded-lg border border-border bg-card text-foreground font-semibold hover:bg-secondary transition-colors"
                >
                  Become a Seller
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-4 mt-12"
          >
            <TrustBadge type="protection" />
            <TrustBadge type="shipping" />
            <TrustBadge type="returns" />
            <TrustBadge type="quality" />
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      {/* <section className="py-6 border-b border-border bg-card/50">
        <div className="marketplace-container">
          <CategoryNav
            selectedCategory={selectedCategory ?? undefined}
            onSelectCategory={setSelectedCategory}
          />
        </div>
      </section> */}

      {/* Featured Deals */}
      <section className="py-12">
        <div className="marketplace-container">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h2 className="section-title">Featured Deals</h2>
            </div>
            <Link
              to="#products"
              className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
            >
              View all
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {featuredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vendors */}
      <section className="py-12 bg-secondary/30">
        <div className="marketplace-container">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              <h2 className="section-title">Top Vendors</h2>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredVendors.map((vendor, index) => (
              <VendorCard key={vendor.id} vendor={vendor} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Compare Vendors */}
      <section className="py-12">
        <div className="marketplace-container">
          <h2 className="section-title mb-6">Compare Vendors</h2>
          <VendorCompare initialVendors={["v1", "v2"]} />
        </div>
      </section>

      {/* All Products */}
      <section id="products" className="py-12 bg-secondary/30">
        <div className="marketplace-container">
          <h2 className="section-title mb-6">All Products</h2>
          <div className="flex flex-col md:flex-row gap-6">
            {/* Filters Sidebar */}
            <aside className="w-full md:w-64 flex-shrink-0">
              <Filters filters={filters} onFiltersChange={setFilters} />
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              {filteredProducts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">
                    No products match your filters.
                  </p>
                </div>
              ) : (
                <motion.div
                  layout
                  className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
                >
                  <AnimatePresence>
                    {filteredProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ProductCard product={product} index={index} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
