import { FlowerListing, Order, OrderStatus, ListingStatus, SellingUnit } from '../types';

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function formatDate(isoDate: string): string {
  if (!isoDate) return '—';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatUnitShort(unit: SellingUnit): string {
  switch (unit) {
    case 'kg':
      return 'kg';
    case 'bunch':
      return 'bunch';
    case 'stem':
      return 'stem';
    case 'box':
      return 'box';
  }
}

export function formatUnitQuantity(qty: number, unit: SellingUnit): string {
  if (unit === 'kg') return `${qty} kg`;
  if (qty === 1) return `1 ${unit}`;
  if (unit === 'bunch') return `${qty} bunches`;
  if (unit === 'box') return `${qty} boxes`;
  return `${qty} stems`;
}

export const ORDER_STATUS_META: Record<
  OrderStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  pending: {
    label: 'Pending',
    badgeClass: 'bg-[#F7EFE2] text-[#8A5A19] border-[#E8D5B5]',
    dotClass: 'bg-[#B37827]',
  },
  accepted: {
    label: 'Accepted',
    badgeClass: 'bg-forest-50 text-forest-800 border-forest-200',
    dotClass: 'bg-forest-600',
  },
  rejected: {
    label: 'Rejected',
    badgeClass: 'bg-petal-50 text-petal-500 border-petal-200',
    dotClass: 'bg-petal-400',
  },
  ready_for_dispatch: {
    label: 'Ready for Dispatch',
    badgeClass: 'bg-[#E5EEF0] text-[#285360] border-[#C4D7DC]',
    dotClass: 'bg-[#367080]',
  },
  completed: {
    label: 'Completed',
    badgeClass: 'bg-sage-100 text-forest-800 border-sage-300',
    dotClass: 'bg-forest-800',
  },
  cancelled: {
    label: 'Cancelled',
    badgeClass: 'bg-ivory-200 text-charcoal-500 border-ivory-300',
    dotClass: 'bg-charcoal-400',
  },
};

export const LISTING_STATUS_META: Record<
  ListingStatus,
  { label: string; badgeClass: string; dotClass: string }
> = {
  active: {
    label: 'Available',
    badgeClass: 'bg-forest-50 text-forest-800 border-forest-200',
    dotClass: 'bg-forest-600',
  },
  draft: {
    label: 'Draft',
    badgeClass: 'bg-ivory-200 text-charcoal-700 border-ivory-300',
    dotClass: 'bg-charcoal-400',
  },
  sold_out: {
    label: 'Sold Out',
    badgeClass: 'bg-petal-50 text-petal-500 border-petal-200',
    dotClass: 'bg-petal-400',
  },
};

export function isListingLowStock(listing: FlowerListing): boolean {
  return (
    listing.status === 'active' &&
    listing.availableQuantity > 0 &&
    listing.availableQuantity <= Math.max(listing.minOrderQuantity * 2, 10)
  );
}

export function computeOrderStats(orders: Order[]) {
  return {
    total: orders.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    accepted: orders.filter((o) => o.status === 'accepted' || o.status === 'ready_for_dispatch')
      .length,
    completed: orders.filter((o) => o.status === 'completed').length,
  };
}

export function generateId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  const ts = Date.now().toString(36).slice(-4).toUpperCase();
  return `${prefix}-${ts}${rand}`;
}

export function toRelativeDateOffset(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
}
