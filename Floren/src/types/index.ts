export type UserRole = 'buyer' | 'seller';

export type FlowerCategory =
  | 'Roses'
  | 'Jasmine'
  | 'Marigold'
  | 'Orchids'
  | 'Chrysanthemums'
  | 'Gerbera'
  | 'Tuberose'
  | 'Other Flowers';

export type SellingUnit = 'kg' | 'bunch' | 'stem' | 'box';

export type ListingStatus = 'active' | 'draft' | 'sold_out';

export type DeliveryOption = 'Delivery & Pickup' | 'Delivery Available' | 'Pickup Only';

export type QualityGrade = 'Grade A (Export)' | 'Grade A' | 'Grade B (Standard)' | 'Farm Fresh Mixed';

export type OrderStatus =
  | 'pending'
  | 'accepted'
  | 'rejected'
  | 'ready_for_dispatch'
  | 'completed'
  | 'cancelled';

export interface User {
  id: string;
  role: UserRole;
  name: string; // Full name for buyer; Contact person name for seller
  businessName?: string; // Seller farm / nursery name
  email: string;
  phone: string;
  password: string; // Prototype local auth only
  location: string; // e.g., "Mangalore, Karnataka"
  businessDescription?: string;
  createdAt: string;
}

export interface FlowerListing {
  id: string;
  sellerId: string;
  sellerName: string;
  sellerContact: string;
  sellerPhone: string;
  sellerLocation: string;
  sellerDescription?: string;
  name: string;
  category: FlowerCategory;
  variety: string;
  description: string;
  images: string[];
  price: number;
  currency: 'INR';
  unit: SellingUnit;
  availableQuantity: number;
  minOrderQuantity: number;
  harvestDate: string; // YYYY-MM-DD
  availableUntil: string; // YYYY-MM-DD
  grade: QualityGrade;
  state: string;
  city: string;
  deliveryOption: DeliveryOption;
  status: ListingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  listingId: string;
  flowerName: string;
  flowerImage: string;
  category: FlowerCategory;
  unit: SellingUnit;
  pricePerUnit: number;
  quantity: number;
  totalAmount: number;
  buyerId: string;
  buyerName: string;
  buyerPhone: string;
  buyerLocation: string;
  sellerId: string;
  sellerName: string;
  sellerLocation: string;
  status: OrderStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export const FLOWER_CATEGORIES: FlowerCategory[] = [
  'Roses',
  'Jasmine',
  'Marigold',
  'Orchids',
  'Chrysanthemums',
  'Gerbera',
  'Tuberose',
  'Other Flowers',
];

export const SELLING_UNITS: { value: SellingUnit; label: string }[] = [
  { value: 'kg', label: 'Kilogram (kg)' },
  { value: 'bunch', label: 'Bunch' },
  { value: 'stem', label: 'Stem' },
  { value: 'box', label: 'Box' },
];

export const QUALITY_GRADES: QualityGrade[] = [
  'Grade A (Export)',
  'Grade A',
  'Grade B (Standard)',
  'Farm Fresh Mixed',
];

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  'Delivery & Pickup',
  'Delivery Available',
  'Pickup Only',
];
