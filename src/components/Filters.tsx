import React, { useState } from 'react';
import { vendors } from '@/data/vendors';
import { Slider } from '@/components/ui/slider';
import { ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface FilterState {
  priceRange: [number, number];
  minRating: number;
  vendorIds: string[];
  inStockOnly: boolean;
}

interface FiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  maxPrice?: number;
}

const Filters: React.FC<FiltersProps> = ({ filters, onFiltersChange, maxPrice = 200 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['price']));

  const toggleSection = (section: string) => {
    const newSections = new Set(expandedSections);
    if (newSections.has(section)) {
      newSections.delete(section);
    } else {
      newSections.add(section);
    }
    setExpandedSections(newSections);
  };

  const updateFilters = (updates: Partial<FilterState>) => {
    onFiltersChange({ ...filters, ...updates });
  };

  const clearFilters = () => {
    onFiltersChange({
      priceRange: [0, maxPrice],
      minRating: 0,
      vendorIds: [],
      inStockOnly: false,
    });
  };

  const activeFilterCount =
    (filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice ? 1 : 0) +
    (filters.minRating > 0 ? 1 : 0) +
    filters.vendorIds.length +
    (filters.inStockOnly ? 1 : 0);

  return (
    <>
      {/* Mobile Toggle */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-sm font-medium"
      >
        <SlidersHorizontal className="w-4 h-4" />
        Filters
        {activeFilterCount > 0 && (
          <span className="w-5 h-5 bg-primary text-primary-foreground text-xs rounded-full flex items-center justify-center">
            {activeFilterCount}
          </span>
        )}
      </button>

      {/* Filters Panel */}
      <AnimatePresence>
        {(isOpen || typeof window !== 'undefined' && window.innerWidth >= 768) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:block"
          >
            <div className="card-marketplace p-4 md:p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Filters</h3>
                {activeFilterCount > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-sm text-primary hover:underline"
                  >
                    Clear all
                  </button>
                )}
              </div>

              {/* Price Range */}
              <div className="border-t border-border pt-4">
                <button
                  onClick={() => toggleSection('price')}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="font-medium text-foreground text-sm">Price Range</span>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expandedSections.has('price') ? 'rotate-180' : ''}`} />
                </button>
                {expandedSections.has('price') && (
                  <div className="mt-4 space-y-3">
                    <Slider
                      value={filters.priceRange}
                      onValueChange={(value) => updateFilters({ priceRange: value as [number, number] })}
                      max={maxPrice}
                      step={5}
                      className="w-full"
                    />
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>${filters.priceRange[0]}</span>
                      <span>${filters.priceRange[1]}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Rating */}
              <div className="border-t border-border pt-4">
                <button
                  onClick={() => toggleSection('rating')}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="font-medium text-foreground text-sm">Minimum Rating</span>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expandedSections.has('rating') ? 'rotate-180' : ''}`} />
                </button>
                {expandedSections.has('rating') && (
                  <div className="mt-3 space-y-2">
                    {[4, 3, 2, 1].map(rating => (
                      <label key={rating} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="rating"
                          checked={filters.minRating === rating}
                          onChange={() => updateFilters({ minRating: rating })}
                          className="w-4 h-4 text-primary"
                        />
                        <span className="text-sm text-foreground">{rating}+ Stars</span>
                      </label>
                    ))}
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="rating"
                        checked={filters.minRating === 0}
                        onChange={() => updateFilters({ minRating: 0 })}
                        className="w-4 h-4 text-primary"
                      />
                      <span className="text-sm text-foreground">Any Rating</span>
                    </label>
                  </div>
                )}
              </div>

              {/* Vendors */}
              <div className="border-t border-border pt-4">
                <button
                  onClick={() => toggleSection('vendors')}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span className="font-medium text-foreground text-sm">Vendor</span>
                  <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expandedSections.has('vendors') ? 'rotate-180' : ''}`} />
                </button>
                {expandedSections.has('vendors') && (
                  <div className="mt-3 space-y-2 max-h-40 overflow-y-auto">
                    {vendors.map(vendor => (
                      <label key={vendor.id} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={filters.vendorIds.includes(vendor.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              updateFilters({ vendorIds: [...filters.vendorIds, vendor.id] });
                            } else {
                              updateFilters({ vendorIds: filters.vendorIds.filter(id => id !== vendor.id) });
                            }
                          }}
                          className="w-4 h-4 rounded text-primary"
                        />
                        <span className="text-sm text-foreground truncate">{vendor.name}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Availability */}
              <div className="border-t border-border pt-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStockOnly}
                    onChange={(e) => updateFilters({ inStockOnly: e.target.checked })}
                    className="w-4 h-4 rounded text-primary"
                  />
                  <span className="text-sm font-medium text-foreground">In Stock Only</span>
                </label>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Filters;
