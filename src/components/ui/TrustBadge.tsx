import React from 'react';
import { Shield, Truck, RefreshCw, Award } from 'lucide-react';

type BadgeType = 'protection' | 'shipping' | 'returns' | 'quality';

interface TrustBadgeProps {
  type: BadgeType;
  variant?: 'default' | 'compact';
}

const badgeConfig: Record<BadgeType, { icon: typeof Shield; label: string; sublabel: string }> = {
  protection: { icon: Shield, label: 'Buyer Protection', sublabel: 'Money-back guarantee' },
  shipping: { icon: Truck, label: 'Fast Shipping', sublabel: 'Tracked delivery' },
  returns: { icon: RefreshCw, label: 'Easy Returns', sublabel: '30-day policy' },
  quality: { icon: Award, label: 'Quality Assured', sublabel: 'Vetted products' },
};

const TrustBadge: React.FC<TrustBadgeProps> = ({ type, variant = 'default' }) => {
  const config = badgeConfig[type];
  const Icon = config.icon;

  if (variant === 'compact') {
    return (
      <div className="flex items-center gap-2 text-sm">
        <Icon className="w-4 h-4 text-primary" />
        <span className="font-medium text-foreground">{config.label}</span>
      </div>
    );
  }

  return (
    <div className="badge-trust">
      <Icon className="w-4 h-4" />
      <div className="flex flex-col">
        <span className="font-semibold leading-tight">{config.label}</span>
        <span className="text-xs opacity-80">{config.sublabel}</span>
      </div>
    </div>
  );
};

export default TrustBadge;
