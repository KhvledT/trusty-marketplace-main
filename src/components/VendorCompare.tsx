import React, { useState } from 'react';
import { Vendor } from '@/data/types';
import { vendors } from '@/data/vendors';
import RatingStars from '@/components/ui/RatingStars';
import VerifiedBadge from '@/components/ui/VerifiedBadge';
import { X, Check, Minus, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

interface VendorCompareProps {
  initialVendors?: string[];
}

const VendorCompare: React.FC<VendorCompareProps> = ({ initialVendors = [] }) => {
  const [selectedVendorIds, setSelectedVendorIds] = useState<string[]>(initialVendors.slice(0, 3));
  const [isOpen, setIsOpen] = useState(false);

  const selectedVendors = vendors.filter(v => selectedVendorIds.includes(v.id));

  const addVendor = (vendorId: string) => {
    if (selectedVendorIds.length < 3 && !selectedVendorIds.includes(vendorId)) {
      setSelectedVendorIds([...selectedVendorIds, vendorId]);
    }
    setIsOpen(false);
  };

  const removeVendor = (vendorId: string) => {
    setSelectedVendorIds(selectedVendorIds.filter(id => id !== vendorId));
  };

  const availableVendors = vendors.filter(v => !selectedVendorIds.includes(v.id));

  const shippingSpeedOrder = { 'Fast': 3, 'Standard': 2, 'Economy': 1 };

  return (
    <div className="card-marketplace p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-foreground">Compare Vendors</h3>
        {selectedVendorIds.length < 3 && (
          <div className="relative">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/80 transition-colors"
            >
              Add Vendor
              <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-full mt-2 w-56 bg-card rounded-lg border border-border shadow-lg z-10 overflow-hidden"
                >
                  {availableVendors.map(vendor => (
                    <button
                      key={vendor.id}
                      onClick={() => addVendor(vendor.id)}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-secondary transition-colors"
                    >
                      <img
                        src={vendor.logo}
                        alt={vendor.name}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                      <span className="text-sm font-medium text-foreground">{vendor.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {selectedVendors.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">
          Select up to 3 vendors to compare
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left py-3 px-2 text-sm font-semibold text-muted-foreground w-28"></th>
                {selectedVendors.map(vendor => (
                  <th key={vendor.id} className="text-center py-3 px-4 min-w-[160px]">
                    <div className="flex flex-col items-center">
                      <div className="relative mb-2">
                        <img
                          src={vendor.logo}
                          alt={vendor.name}
                          className="w-14 h-14 rounded-xl object-cover"
                        />
                        <button
                          onClick={() => removeVendor(vendor.id)}
                          className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                          aria-label={`Remove ${vendor.name}`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                      <Link
                        to={`/vendor/${vendor.slug}`}
                        className="font-semibold text-foreground hover:text-primary transition-colors text-sm"
                      >
                        {vendor.name}
                      </Link>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border">
                <td className="py-3 px-2 text-sm font-medium text-muted-foreground">Rating</td>
                {selectedVendors.map(vendor => (
                  <td key={vendor.id} className="py-3 px-4 text-center">
                    <div className="flex justify-center">
                      <RatingStars rating={vendor.rating} size="sm" showValue />
                    </div>
                  </td>
                ))}
              </tr>
              <tr className="border-t border-border">
                <td className="py-3 px-2 text-sm font-medium text-muted-foreground">Verified</td>
                {selectedVendors.map(vendor => (
                  <td key={vendor.id} className="py-3 px-4 text-center">
                    {vendor.isVerified ? (
                      <Check className="w-5 h-5 text-success mx-auto" />
                    ) : (
                      <Minus className="w-5 h-5 text-muted-foreground mx-auto" />
                    )}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-border">
                <td className="py-3 px-2 text-sm font-medium text-muted-foreground">Shipping</td>
                {selectedVendors.map(vendor => (
                  <td key={vendor.id} className="py-3 px-4 text-center">
                    <span className={`text-sm font-medium ${
                      vendor.shippingSpeed === 'Fast' ? 'text-success' :
                      vendor.shippingSpeed === 'Standard' ? 'text-warning' : 'text-muted-foreground'
                    }`}>
                      {vendor.shippingSpeed}
                    </span>
                  </td>
                ))}
              </tr>
              <tr className="border-t border-border">
                <td className="py-3 px-2 text-sm font-medium text-muted-foreground">Response</td>
                {selectedVendors.map(vendor => (
                  <td key={vendor.id} className="py-3 px-4 text-center text-sm text-foreground">
                    {vendor.responseTime}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-border">
                <td className="py-3 px-2 text-sm font-medium text-muted-foreground">Total Sales</td>
                {selectedVendors.map(vendor => (
                  <td key={vendor.id} className="py-3 px-4 text-center text-sm font-semibold text-foreground">
                    {vendor.totalSales.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr className="border-t border-border">
                <td className="py-3 px-2 text-sm font-medium text-muted-foreground">Reviews</td>
                {selectedVendors.map(vendor => (
                  <td key={vendor.id} className="py-3 px-4 text-center text-sm text-foreground">
                    {vendor.reviewCount.toLocaleString()}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default VendorCompare;
