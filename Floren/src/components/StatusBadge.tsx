import React from 'react';
import { ListingStatus, OrderStatus } from '../types';
import { LISTING_STATUS_META, ORDER_STATUS_META } from '../utils/format';

export const OrderStatusBadge: React.FC<{ status: OrderStatus }> = ({ status }) => {
  const meta = ORDER_STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${meta.badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
      {meta.label}
    </span>
  );
};

export const ListingStatusBadge: React.FC<{
  status: ListingStatus;
  lowStock?: boolean;
}> = ({ status, lowStock = false }) => {
  if (status === 'active' && lowStock) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E8D5B5] bg-[#F7EFE2] px-2.5 py-0.5 text-xs font-medium text-[#8A5A19] whitespace-nowrap">
        <span className="h-1.5 w-1.5 rounded-full bg-[#B37827]" />
        Low Stock
      </span>
    );
  }
  const meta = LISTING_STATUS_META[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${meta.badgeClass}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} />
      {meta.label}
    </span>
  );
};
