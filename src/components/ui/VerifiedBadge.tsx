import React from 'react';
import { CheckCircle, Shield } from 'lucide-react';

interface VerifiedBadgeProps {
  type?: 'vendor' | 'purchase';
  size?: 'sm' | 'md';
}

const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({
  type = 'vendor',
  size = 'md',
}) => {
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
  };

  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-3.5 h-3.5';

  if (type === 'vendor') {
    return (
      <span className={`badge-verified ${sizeClasses[size]}`}>
        <CheckCircle className={iconSize} />
        <span>Verified Seller</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-1 ${sizeClasses[size]} rounded-full bg-success/10 text-success font-medium`}>
      <Shield className={iconSize} />
      <span>Verified Purchase</span>
    </span>
  );
};

export default VerifiedBadge;
