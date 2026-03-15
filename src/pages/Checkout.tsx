import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { getProductById } from '@/data/products';
import { getVendorById } from '@/data/vendors';
import { CreditCard, Truck, Shield, Check, ArrowLeft, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Checkout: React.FC = () => {
  const { items, getSubtotal, getItemsByVendor, clearCart } = useCart();
  const [step, setStep] = useState<'shipping' | 'payment' | 'processing' | 'complete'>('shipping');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
  });

  const subtotal = getSubtotal();
  const shipping = 9.99;
  const total = subtotal + shipping;
  const itemsByVendor = getItemsByVendor();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitShipping = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('processing');
    setTimeout(() => {
      setStep('complete');
      clearCart();
    }, 2500);
  };

  if (items.length === 0 && step !== 'complete' && step !== 'processing') {
    return (
      <div className="min-h-screen bg-background">
        <div className="marketplace-container py-16 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Your cart is empty</h1>
          <Link to="/" className="text-primary hover:underline">Continue shopping</Link>
        </div>
      </div>
    );
  }

  if (step === 'complete') {
    return (
      <div className="min-h-screen bg-background">
        <div className="marketplace-container py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center"
          >
            <div className="w-20 h-20 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-success" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Order Confirmed!</h1>
            <p className="text-muted-foreground mb-6">
              Thank you for your purchase. You'll receive a confirmation email shortly.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Order #TM-{Math.random().toString(36).substr(2, 9).toUpperCase()}
            </p>
            <Link to="/" className="btn-primary inline-block">
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="min-h-screen bg-background">
        <div className="marketplace-container py-32 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center space-y-6"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full"></div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <Loader2 className="w-16 h-16 text-primary relative z-10" />
              </motion.div>
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-foreground">Processing Payment</h2>
              <p className="text-muted-foreground">Please do not close this window...</p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="marketplace-container py-8">
        <Link to="/cart" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to cart
        </Link>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Checkout Form */}
          <div>
            {/* Progress Steps */}
            <div className="flex items-center gap-4 mb-8">
              <div className={`flex items-center gap-2 ${step === 'shipping' ? 'text-primary' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'shipping' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                  <Truck className="w-4 h-4" />
                </div>
                <span className="font-medium">Shipping</span>
              </div>
              <div className="h-px flex-1 bg-border" />
              <div className={`flex items-center gap-2 ${step === 'payment' ? 'text-primary' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step === 'payment' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                  <CreditCard className="w-4 h-4" />
                </div>
                <span className="font-medium">Payment</span>
              </div>
            </div>

            {step === 'shipping' && (
              <motion.form
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                onSubmit={handleSubmitShipping}
                className="card-marketplace p-6"
              >
                <h2 className="text-xl font-bold text-foreground mb-6">Shipping Information</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="input-search"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="input-search"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="input-search"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Address</label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="input-search"
                      placeholder="123 Main Street"
                    />
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="input-search"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">State</label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                        className="input-search"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">ZIP</label>
                      <input
                        type="text"
                        name="zip"
                        value={formData.zip}
                        onChange={handleInputChange}
                        required
                        className="input-search"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="input-search"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <button type="submit" className="btn-primary w-full mt-6">
                  Continue to Payment
                </button>
              </motion.form>
            )}

            {step === 'payment' && (
              <motion.form
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                onSubmit={handleSubmitPayment}
                className="card-marketplace p-6"
              >
                <h2 className="text-xl font-bold text-foreground mb-6">Payment Information</h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Card Number</label>
                    <input
                      type="text"
                      className="input-search"
                      placeholder="4242 4242 4242 4242"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">Expiry</label>
                      <input
                        type="text"
                        className="input-search"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-1.5">CVC</label>
                      <input
                        type="text"
                        className="input-search"
                        placeholder="123"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 p-3 bg-accent rounded-lg">
                    <Shield className="w-5 h-5 text-accent-foreground" />
                    <span className="text-sm text-accent-foreground">Your payment is secure and encrypted</span>
                  </div>
                </div>

                <div className="flex gap-4 mt-6">
                  <button
                    type="button"
                    onClick={() => setStep('shipping')}
                    className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-secondary transition-colors"
                  >
                    Back
                  </button>
                  <button type="submit" className="btn-primary flex-1">
                    Place Order - ${total.toFixed(2)}
                  </button>
                </div>
              </motion.form>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="card-marketplace p-6 sticky top-24">
              <h2 className="text-xl font-bold text-foreground mb-6">Order Summary</h2>

              {/* Items by Vendor */}
              <div className="space-y-4 pb-4 border-b border-border">
                {Array.from(itemsByVendor.entries()).map(([vendorId, vendorItems]) => {
                  const vendor = getVendorById(vendorId);
                  return (
                    <div key={vendorId}>
                      <p className="text-sm font-medium text-muted-foreground mb-2">
                        From {vendor?.name}
                      </p>
                      {vendorItems.map(item => {
                        const product = getProductById(item.productId);
                        if (!product) return null;
                        return (
                          <div key={item.productId} className="flex gap-3 mb-3">
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-14 h-14 object-cover rounded-lg"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground line-clamp-1">{product.name}</p>
                              <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                            </div>
                            <span className="text-sm font-medium text-foreground">
                              ${(product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              <div className="space-y-3 py-4 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium text-foreground">${shipping.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between py-4">
                <span className="text-lg font-semibold text-foreground">Total</span>
                <span className="text-lg font-bold text-foreground">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
