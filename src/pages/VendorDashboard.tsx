import React, { useState } from 'react';
import { vendors } from '@/data/vendors';
import { getProductsByVendor } from '@/data/products';
import RatingStars from '@/components/ui/RatingStars';
import VerifiedBadge from '@/components/ui/VerifiedBadge';
import { Package, DollarSign, ShoppingBag, TrendingUp, MoreHorizontal, Eye, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

const VendorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'earnings'>('products');
  
  // Mock: Using first vendor as "logged in" vendor
  const currentVendor = vendors[0];
  const vendorProducts = getProductsByVendor(currentVendor.id);

  // Mock data
  const mockOrders = [
    { id: 'ORD-001', product: 'Handwoven Cotton Throw Blanket', customer: 'John D.', status: 'Shipped', date: '2024-01-15', amount: 89.99 },
    { id: 'ORD-002', product: 'Organic Soy Candle Set', customer: 'Sarah M.', status: 'Processing', date: '2024-01-14', amount: 42.99 },
    { id: 'ORD-003', product: 'Ceramic Planter Set', customer: 'Mike R.', status: 'Delivered', date: '2024-01-12', amount: 54.99 },
  ];

  const stats = [
    { label: 'Total Products', value: vendorProducts.length, icon: Package, change: '+2 this month' },
    { label: 'Total Orders', value: 156, icon: ShoppingBag, change: '+12 this week' },
    { label: 'Revenue', value: '$12,459', icon: DollarSign, change: '+8.5% vs last month' },
    { label: 'Conversion Rate', value: '4.2%', icon: TrendingUp, change: '+0.3% vs last month' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="marketplace-container py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <img
              src={currentVendor.logo}
              alt={currentVendor.name}
              className="w-16 h-16 rounded-xl object-cover"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-foreground">{currentVendor.name}</h1>
                {currentVendor.isVerified && <VerifiedBadge size="sm" />}
              </div>
              <RatingStars rating={currentVendor.rating} size="sm" showValue reviewCount={currentVendor.reviewCount} />
            </div>
          </div>
          <button 
            className="btn-primary"
            onClick={() => toast.success("Opening product creator...")}
          >
            + Add New Product
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card-marketplace p-4"
            >
              <div className="flex items-start justify-between mb-2">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-xs text-success mt-1">{stat.change}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-6">
          <div className="flex gap-6">
            {(['products', 'orders', 'earnings'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 text-sm font-medium transition-colors relative ${
                  activeTab === tab
                    ? 'text-primary'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {activeTab === 'products' && (
          <div className="card-marketplace overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Product</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Price</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Stock</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Rating</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {vendorProducts.map(product => (
                    <tr key={product.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                          <span className="font-medium text-foreground">{product.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-medium text-foreground">${product.price.toFixed(2)}</td>
                      <td className="py-3 px-4">
                        <span className={`text-sm font-medium ${product.inStock ? 'text-success' : 'text-destructive'}`}>
                          {product.inStock ? `${product.stockCount} in stock` : 'Out of stock'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <RatingStars rating={product.rating} size="sm" />
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            className="p-2 hover:bg-secondary rounded-lg transition-colors" 
                            aria-label="View"
                            onClick={() => toast.info(`Viewing ${product.name}`)}
                          >
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button 
                            className="p-2 hover:bg-secondary rounded-lg transition-colors" 
                            aria-label="Edit"
                            onClick={() => toast.info(`Editing ${product.name}`)}
                          >
                            <Edit className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button 
                            className="p-2 hover:bg-secondary/50 hover:bg-destructive/20 text-destructive rounded-lg transition-colors" 
                            aria-label="Delete"
                            onClick={() => toast.error(`Deleted ${product.name}`)}
                          >
                            <Trash2 className="w-4 h-4 text-destructive" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="card-marketplace overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/50">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Order ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Product</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Customer</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Date</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-muted-foreground">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {mockOrders.map(order => (
                    <tr key={order.id} className="hover:bg-secondary/30 transition-colors">
                      <td className="py-3 px-4 font-medium text-foreground">{order.id}</td>
                      <td className="py-3 px-4 text-foreground">{order.product}</td>
                      <td className="py-3 px-4 text-muted-foreground">{order.customer}</td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                          order.status === 'Delivered' ? 'bg-success/10 text-success' :
                          order.status === 'Shipped' ? 'bg-verified/10 text-verified' :
                          'bg-warning/10 text-warning'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground">{order.date}</td>
                      <td className="py-3 px-4 text-right font-medium text-foreground">${order.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'earnings' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card-marketplace p-6">
              <h3 className="font-semibold text-foreground mb-4">Earnings Overview</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">This Month</span>
                  <span className="text-2xl font-bold text-foreground">$4,892</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Last Month</span>
                  <span className="text-lg font-medium text-foreground">$4,210</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Total Earnings</span>
                  <span className="text-lg font-medium text-foreground">$47,892</span>
                </div>
              </div>
            </div>
            <div className="card-marketplace p-6">
              <h3 className="font-semibold text-foreground mb-4">Payout Schedule</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Next Payout</span>
                  <span className="font-medium text-foreground">Jan 20, 2024</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Pending Balance</span>
                  <span className="text-lg font-bold text-foreground">$1,234</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-muted-foreground">Available Balance</span>
                  <span className="text-lg font-bold text-success">$3,658</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorDashboard;
