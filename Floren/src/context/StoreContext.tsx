import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DeliveryOption,
  FlowerCategory,
  FlowerListing,
  ListingStatus,
  Order,
  OrderStatus,
  QualityGrade,
  SellingUnit,
  User,
  UserRole,
} from '../types';
import { SEED_LISTINGS, SEED_ORDERS, SEED_USERS } from '../data/seedData';
import { generateId } from '../utils/format';

const STORAGE_KEYS = {
  users: 'floren_users_v1',
  listings: 'floren_listings_v1',
  orders: 'floren_orders_v1',
  currentUserId: 'floren_session_user_id_v1',
};

interface RegisterPayload {
  role: UserRole;
  name: string;
  businessName?: string;
  email: string;
  phone: string;
  password: string;
  location: string;
  businessDescription?: string;
}

interface ListingInput {
  name: string;
  category: FlowerCategory;
  variety: string;
  description: string;
  images: string[];
  price: number;
  unit: SellingUnit;
  availableQuantity: number;
  minOrderQuantity: number;
  harvestDate: string;
  availableUntil: string;
  grade: QualityGrade;
  state: string;
  city: string;
  deliveryOption: DeliveryOption;
  status: ListingStatus;
}

interface CreateOrderInput {
  listingId: string;
  quantity: number;
  notes?: string;
}

interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

interface StoreContextValue {
  users: User[];
  currentUser: User | null;
  listings: FlowerListing[];
  orders: Order[];
  toasts: ToastMessage[];
  dismissToast: (id: string) => void;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  // Auth
  login: (email: string, password: string) => { ok: boolean; error?: string; user?: User };
  register: (payload: RegisterPayload) => { ok: boolean; error?: string; user?: User };
  logout: () => void;
  updateProfile: (updates: Partial<Omit<User, 'id' | 'role' | 'password'>>) => {
    ok: boolean;
    error?: string;
  };
  // Listings
  createListing: (input: ListingInput) => { ok: boolean; listing?: FlowerListing; error?: string };
  updateListing: (id: string, input: Partial<ListingInput>) => { ok: boolean; error?: string };
  deleteListing: (id: string) => void;
  markListingSoldOut: (id: string) => void;
  reactivateListing: (id: string) => void;
  // Orders
  createOrder: (input: CreateOrderInput) => { ok: boolean; order?: Order; error?: string };
  updateOrderStatus: (orderId: string, status: OrderStatus) => { ok: boolean; error?: string };
  // Helpers
  getSellerById: (sellerId: string) => User | undefined;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed as T;
  } catch {
    return fallback;
  }
}

function writeStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Handle quota exceeded gracefully (e.g., very large uploaded images)
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const stored = readStorage<User[] | null>(STORAGE_KEYS.users, null);
    return stored && stored.length > 0 ? stored : SEED_USERS;
  });

  const [listings, setListings] = useState<FlowerListing[]>(() => {
    const stored = readStorage<FlowerListing[] | null>(STORAGE_KEYS.listings, null);
    return stored !== null ? stored : SEED_LISTINGS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const stored = readStorage<Order[] | null>(STORAGE_KEYS.orders, null);
    return stored !== null ? stored : SEED_ORDERS;
  });

  const [currentUserId, setCurrentUserId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.currentUserId);
    } catch {
      return null;
    }
  });

  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const currentUser = users.find((u) => u.id === currentUserId) ?? null;

  useEffect(() => {
    writeStorage(STORAGE_KEYS.users, users);
  }, [users]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.listings, listings);
  }, [listings]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    try {
      if (currentUserId) {
        localStorage.setItem(STORAGE_KEYS.currentUserId, currentUserId);
      } else {
        localStorage.removeItem(STORAGE_KEYS.currentUserId);
      }
    } catch {
      // ignore storage failure
    }
  }, [currentUserId]);

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const showToast = (message: string, type: ToastMessage['type'] = 'success') => {
    const id = generateId('TST');
    setToasts((prev) => [...prev.slice(-3), { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const login: StoreContextValue['login'] = (email, password) => {
    const normalized = email.trim().toLowerCase();
    const user = users.find((u) => u.email.toLowerCase() === normalized);
    if (!user) {
      return { ok: false, error: 'No account found with this email address.' };
    }
    if (user.password !== password) {
      return { ok: false, error: 'Incorrect password. Please try again.' };
    }
    setCurrentUserId(user.id);
    showToast(`Welcome back, ${user.role === 'seller' && user.businessName ? user.businessName : user.name}.`);
    return { ok: true, user };
  };

  const register: StoreContextValue['register'] = (payload) => {
    const normalizedEmail = payload.email.trim().toLowerCase();
    if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
      return { ok: false, error: 'An account with this email address already exists.' };
    }
    const newUser: User = {
      id: generateId(payload.role === 'seller' ? 'SLR' : 'BYR'),
      role: payload.role,
      name: payload.name.trim(),
      businessName: payload.role === 'seller' ? payload.businessName?.trim() : undefined,
      email: normalizedEmail,
      phone: payload.phone.trim(),
      password: payload.password,
      location: payload.location.trim(),
      businessDescription: payload.businessDescription?.trim(),
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUserId(newUser.id);
    showToast(
      payload.role === 'seller'
        ? 'Seller account created. Start by listing your flowers.'
        : 'Buyer account created. Explore fresh flowers in the marketplace.'
    );
    return { ok: true, user: newUser };
  };

  const logout = () => {
    setCurrentUserId(null);
    showToast('You have been logged out.', 'info');
  };

  const updateProfile: StoreContextValue['updateProfile'] = (updates) => {
    if (!currentUser) return { ok: false, error: 'Not authenticated.' };
    const nextEmail = updates.email?.trim().toLowerCase();
    if (
      nextEmail &&
      nextEmail !== currentUser.email.toLowerCase() &&
      users.some((u) => u.id !== currentUser.id && u.email.toLowerCase() === nextEmail)
    ) {
      return { ok: false, error: 'That email address is already in use by another account.' };
    }

    const updatedUser: User = {
      ...currentUser,
      ...updates,
      email: nextEmail ?? currentUser.email,
    };

    setUsers((prev) => prev.map((u) => (u.id === currentUser.id ? updatedUser : u)));

    // Keep seller metadata synchronized across listings
    if (currentUser.role === 'seller') {
      const displayBusiness = updatedUser.businessName || updatedUser.name;
      setListings((prev) =>
        prev.map((l) =>
          l.sellerId === currentUser.id
            ? {
                ...l,
                sellerName: displayBusiness,
                sellerContact: updatedUser.name,
                sellerPhone: updatedUser.phone,
                sellerLocation: updatedUser.location,
                sellerDescription: updatedUser.businessDescription,
              }
            : l
        )
      );
      setOrders((prev) =>
        prev.map((o) =>
          o.sellerId === currentUser.id
            ? { ...o, sellerName: displayBusiness, sellerLocation: updatedUser.location }
            : o
        )
      );
    } else {
      setOrders((prev) =>
        prev.map((o) =>
          o.buyerId === currentUser.id
            ? {
                ...o,
                buyerName: updatedUser.name,
                buyerPhone: updatedUser.phone,
                buyerLocation: updatedUser.location,
              }
            : o
        )
      );
    }

    showToast('Profile updated successfully.');
    return { ok: true };
  };

  const createListing: StoreContextValue['createListing'] = (input) => {
    if (!currentUser || currentUser.role !== 'seller') {
      return { ok: false, error: 'Only seller accounts can create flower listings.' };
    }
    const now = new Date().toISOString();
    const newListing: FlowerListing = {
      id: generateId('FLR'),
      sellerId: currentUser.id,
      sellerName: currentUser.businessName || currentUser.name,
      sellerContact: currentUser.name,
      sellerPhone: currentUser.phone,
      sellerLocation: `${input.city.trim()}, ${input.state.trim()}`,
      sellerDescription: currentUser.businessDescription,
      name: input.name.trim(),
      category: input.category,
      variety: input.variety.trim(),
      description: input.description.trim(),
      images: input.images.length > 0 ? input.images : ['/images/hero-flowers.jpg'],
      price: Number(input.price),
      currency: 'INR',
      unit: input.unit,
      availableQuantity: Number(input.availableQuantity),
      minOrderQuantity: Number(input.minOrderQuantity),
      harvestDate: input.harvestDate,
      availableUntil: input.availableUntil,
      grade: input.grade,
      state: input.state.trim(),
      city: input.city.trim(),
      deliveryOption: input.deliveryOption,
      status: input.status,
      createdAt: now,
      updatedAt: now,
    };
    setListings((prev) => [newListing, ...prev]);
    showToast(
      input.status === 'active'
        ? `${newListing.name} published and now live in the marketplace.`
        : `${newListing.name} saved as a draft.`
    );
    return { ok: true, listing: newListing };
  };

  const updateListing: StoreContextValue['updateListing'] = (id, input) => {
    if (!currentUser || currentUser.role !== 'seller') {
      return { ok: false, error: 'Only sellers can edit listings.' };
    }
    const existing = listings.find((l) => l.id === id);
    if (!existing) return { ok: false, error: 'Listing not found.' };
    if (existing.sellerId !== currentUser.id) {
      return { ok: false, error: 'You can only edit your own listings.' };
    }
    const nextCity = input.city?.trim() ?? existing.city;
    const nextState = input.state?.trim() ?? existing.state;
    setListings((prev) =>
      prev.map((l) =>
        l.id === id
          ? {
              ...l,
              ...input,
              city: nextCity,
              state: nextState,
              sellerLocation: `${nextCity}, ${nextState}`,
              updatedAt: new Date().toISOString(),
            }
          : l
      )
    );
    showToast('Listing updated across the marketplace.');
    return { ok: true };
  };

  const deleteListing = (id: string) => {
    if (!currentUser || currentUser.role !== 'seller') return;
    setListings((prev) => prev.filter((l) => !(l.id === id && l.sellerId === currentUser.id)));
    showToast('Listing removed.', 'info');
  };

  const markListingSoldOut = (id: string) => {
    if (!currentUser || currentUser.role !== 'seller') return;
    setListings((prev) =>
      prev.map((l) =>
        l.id === id && l.sellerId === currentUser.id
          ? { ...l, status: 'sold_out', updatedAt: new Date().toISOString() }
          : l
      )
    );
    showToast('Listing marked as sold out and removed from active marketplace.');
  };

  const reactivateListing = (id: string) => {
    if (!currentUser || currentUser.role !== 'seller') return;
    const target = listings.find((l) => l.id === id && l.sellerId === currentUser.id);
    if (!target) return;
    if (target.availableQuantity <= 0) {
      showToast('Edit the listing to add available quantity before republishing.', 'error');
      return;
    }
    setListings((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, status: 'active', updatedAt: new Date().toISOString() } : l
      )
    );
    showToast('Listing is now active in the marketplace.');
  };

  const createOrder: StoreContextValue['createOrder'] = (input) => {
    if (!currentUser || currentUser.role !== 'buyer') {
      return { ok: false, error: 'Please log in with a buyer account to request an order.' };
    }
    const listing = listings.find((l) => l.id === input.listingId);
    if (!listing) {
      return { ok: false, error: 'This flower listing is no longer available.' };
    }
    if (listing.status !== 'active' || listing.availableQuantity <= 0) {
      return { ok: false, error: 'This listing is currently sold out or unavailable.' };
    }
    if (!Number.isFinite(input.quantity) || input.quantity < listing.minOrderQuantity) {
      return {
        ok: false,
        error: `Minimum order quantity is ${listing.minOrderQuantity} ${listing.unit}.`,
      };
    }
    if (input.quantity > listing.availableQuantity) {
      return {
        ok: false,
        error: `Only ${listing.availableQuantity} ${listing.unit} currently available.`,
      };
    }
    const now = new Date().toISOString();
    const order: Order = {
      id: generateId('ORD'),
      listingId: listing.id,
      flowerName: listing.name,
      flowerImage: listing.images[0] || '/images/hero-flowers.jpg',
      category: listing.category,
      unit: listing.unit,
      pricePerUnit: listing.price,
      quantity: input.quantity,
      totalAmount: input.quantity * listing.price,
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      buyerPhone: currentUser.phone,
      buyerLocation: currentUser.location,
      sellerId: listing.sellerId,
      sellerName: listing.sellerName,
      sellerLocation: listing.sellerLocation,
      status: 'pending',
      notes: input.notes?.trim() || undefined,
      createdAt: now,
      updatedAt: now,
    };
    setOrders((prev) => [order, ...prev]);
    showToast(`Order request ${order.id} sent to ${listing.sellerName}.`);
    return { ok: true, order };
  };

  const updateOrderStatus: StoreContextValue['updateOrderStatus'] = (orderId, status) => {
    if (!currentUser) return { ok: false, error: 'Not authenticated.' };
    const order = orders.find((o) => o.id === orderId);
    if (!order) return { ok: false, error: 'Order not found.' };

    if (currentUser.role === 'buyer') {
      if (order.buyerId !== currentUser.id) return { ok: false, error: 'Unauthorized.' };
      if (status !== 'cancelled' || order.status !== 'pending') {
        return { ok: false, error: 'Only pending orders can be cancelled.' };
      }
    } else if (currentUser.role === 'seller') {
      if (order.sellerId !== currentUser.id) return { ok: false, error: 'Unauthorized.' };
    }

    // If seller accepts a pending order, deduct ordered quantity from the listing automatically
    if (status === 'accepted' && order.status === 'pending') {
      setListings((prev) =>
        prev.map((l) => {
          if (l.id !== order.listingId) return l;
          const remaining = Math.max(0, l.availableQuantity - order.quantity);
          return {
            ...l,
            availableQuantity: remaining,
            status: remaining === 0 ? 'sold_out' : l.status,
            updatedAt: new Date().toISOString(),
          };
        })
      );
    }

    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
      )
    );

    const statusLabelMap: Record<OrderStatus, string> = {
      pending: 'marked pending',
      accepted: 'accepted',
      rejected: 'rejected',
      ready_for_dispatch: 'marked ready for dispatch',
      completed: 'marked completed',
      cancelled: 'cancelled',
    };
    showToast(`Order ${orderId} ${statusLabelMap[status]}.`);
    return { ok: true };
  };

  const getSellerById = (sellerId: string) => users.find((u) => u.id === sellerId);

  const resetDemoData = () => {
    setUsers(SEED_USERS);
    setListings(SEED_LISTINGS);
    setOrders(SEED_ORDERS);
    setCurrentUserId(null);
    showToast('Demonstration data restored.', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        users,
        currentUser,
        listings,
        orders,
        toasts,
        dismissToast,
        showToast,
        login,
        register,
        logout,
        updateProfile,
        createListing,
        updateListing,
        deleteListing,
        markListingSoldOut,
        reactivateListing,
        createOrder,
        updateOrderStatus,
        getSellerById,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
