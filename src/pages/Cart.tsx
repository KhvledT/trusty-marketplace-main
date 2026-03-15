import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { getProductById } from '@/data/products';
import { getVendorById } from '@/data/vendors';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Cart: React.FC = () => {
  const { items, updateQuantity, removeFromCart, getSubtotal, getItemsByVendor } = useCart();
  const itemsByVendor = getItemsByVendor();
  const subtotal = getSubtotal();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <div className="marketplace-container py-16">
          <div className="text-center max-w-md mx-auto">
            <div className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h1>
            <p className="text-muted-foreground mb-6">
              Looks like you haven't added any items to your cart yet.
            </p>
            <Link to="/" className="btn-primary inline-flex items-center gap-2">
              Continue Shopping
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="marketplace-container py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <AnimatePresence>
              {Array.from(itemsByVendor.entries()).map(([vendorId, vendorItems]) => {
                const vendor = getVendorById(vendorId);
                const vendorSubtotal = vendorItems.reduce((sum, item) => {
                  const product = getProductById(item.productId);
                  return sum + (product?.price || 0) * item.quantity;
                }, 0);

                return (
                  <motion.div
                    key={vendorId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="card-marketplace overflow-hidden"
                  >
                    {/* Vendor Header */}
                    {vendor && (
                      <div className="flex items-center gap-3 p-4 bg-secondary/50 border-b border-border">
                        <img
                          src={vendor.logo}
                          alt={vendor.name}
                          className="w-8 h-8 rounded-full object-cover"
                        />
                        <Link
                          to={`/vendor/${vendor.slug}`}
                          className="font-semibold text-foreground hover:text-primary transition-colors"
                        >
                          {vendor.name}
                        </Link>
                      </div>
                    )}

                    {/* Items */}
                    <div className="divide-y divide-border">
                      {vendorItems.map(item => {
                        const product = getProductById(item.productId);
                        if (!product) return null;

                        return (
                          <div key={item.productId} className="p-4 flex gap-4">
                            <Link to={`/product/${product.slug}`} className="flex-shrink-0">
                              <img
                                src={product.images[0]}
                                alt={product.name}
                                className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg"
                              />
                            </Link>

                            <div className="flex-1 min-w-0">
                              <Link
                                to={`/product/${product.slug}`}
                                className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-2"
                              >
                                {product.name}
                              </Link>
                              <p className="text-lg font-bold text-foreground mt-1">
                                ${product.price.toFixed(2)}
                              </p>

                              <div className="flex items-center justify-between mt-3">
                                <div className="flex items-center border border-border rounded-lg">
                                  <button
                                    onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                    className="p-2 hover:bg-secondary transition-colors"
                                    aria-label="Decrease quantity"
                                  >
                                    <Minus className="w-4 h-4" />
                                  </button>
                                  <span className="w-10 text-center font-medium">{item.quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                    className="p-2 hover:bg-secondary transition-colors"
                                    aria-label="Increase quantity"
                                  >
                                    <Plus className="w-4 h-4" />
                                  </button>
                                </div>

                                <button
                                  onClick={() => removeFromCart(item.productId)}
                                  className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                                  aria-label="Remove item"
                                >
                                  <Trash2 className="w-5 h-5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Vendor Subtotal */}
                    <div className="p-4 bg-secondary/30 flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Subtotal from {vendor?.name}</span>
                      <span className="font-semibold text-foreground">${vendorSubtotal.toFixed(2)}</span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card-marketplace p-6 sticky top-24">
              <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>

              <div className="space-y-3 pb-4 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium text-foreground">Calculated at checkout</span>
                </div>
              </div>

              <div className="flex justify-between py-4">
                <span className="text-lg font-semibold text-foreground">Total</span>
                <span className="text-lg font-bold text-foreground">${subtotal.toFixed(2)}</span>
              </div>

              <Link
                to="/checkout"
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/"
                className="block text-center text-sm text-primary hover:underline mt-4"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
