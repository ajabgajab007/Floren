import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Store,
  Truck,
  Award,
  Phone,
  AlertCircle,
  CheckCircle2,
  Package,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  formatDate,
  formatINR,
  formatUnitQuantity,
  formatUnitShort,
  isListingLowStock,
} from '../utils/format';
import { ListingStatusBadge } from './StatusBadge';

interface FlowerDetailViewProps {
  backPath: string;
  backLabel: string;
}

export const FlowerDetailView: React.FC<FlowerDetailViewProps> = ({ backPath, backLabel }) => {
  const { id } = useParams<{ id: string }>();
  const { listings, currentUser, createOrder } = useStore();
  const navigate = useNavigate();

  const listing = listings.find((l) => l.id === id);

  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedOrderId, setSubmittedOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (listing) {
      setQuantity(String(listing.minOrderQuantity));
      setActiveImage(0);
      setError('');
      setSubmittedOrderId(null);
    }
  }, [listing?.id]);

  if (!listing) {
    return (
      <div className="surface-card py-16 px-6 text-center">
        <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
          Listing not found
        </h2>
        <p className="mt-2 text-sm text-charcoal-500">
          This flower listing may have been removed by the seller.
        </p>
        <Link to={backPath} className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          {backLabel}
        </Link>
      </div>
    );
  }

  const isAvailable = listing.status === 'active' && listing.availableQuantity > 0;
  const lowStock = isListingLowStock(listing);
  const numericQty = Number(quantity);
  const validQty =
    Number.isFinite(numericQty) &&
    numericQty >= listing.minOrderQuantity &&
    numericQty <= listing.availableQuantity;
  const estimatedTotal = Number.isFinite(numericQty) && numericQty > 0 ? numericQty * listing.price : 0;

  const isOwnerSeller = currentUser?.id === listing.sellerId;
  const isSellerOther = currentUser?.role === 'seller' && !isOwnerSeller;

  const handleOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!currentUser) {
      navigate('/login');
      return;
    }

    if (!Number.isFinite(numericQty) || numericQty <= 0) {
      setError('Please enter a valid quantity.');
      return;
    }
    if (numericQty < listing.minOrderQuantity) {
      setError(
        `Minimum order quantity is ${formatUnitQuantity(listing.minOrderQuantity, listing.unit)}.`
      );
      return;
    }
    if (numericQty > listing.availableQuantity) {
      setError(
        `Requested quantity exceeds available stock (${formatUnitQuantity(listing.availableQuantity, listing.unit)}).`
      );
      return;
    }

    const res = createOrder({
      listingId: listing.id,
      quantity: numericQty,
      notes,
    });

    if (!res.ok || !res.order) {
      setError(res.error || 'Could not submit order request.');
      return;
    }
    setSubmittedOrderId(res.order.id);
    setNotes('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <Link
        to={backPath}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-500 hover:text-forest-800 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        {backLabel}
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Photos & Specifications */}
        <div className="lg:col-span-7 space-y-6">
          <div className="surface-card overflow-hidden">
            <div className="relative aspect-[4/3] bg-sage-50">
              <img
                src={listing.images[activeImage] || listing.images[0]}
                alt={`${listing.name} — ${listing.variety}`}
                className="h-full w-full object-cover"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2">
                <ListingStatusBadge status={listing.status} lowStock={lowStock} />
                <span className="rounded-full bg-white/92 px-3 py-0.5 text-xs font-medium text-forest-800 backdrop-blur-sm">
                  {listing.category}
                </span>
              </div>
            </div>

            {listing.images.length > 1 && (
              <div className="flex gap-2.5 p-3 border-t border-ivory-200 overflow-x-auto">
                {listing.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                      activeImage === idx
                        ? 'border-forest-800'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="surface-card p-5 sm:p-7 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage-600">
                Variety: {listing.variety}
              </p>
              <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-charcoal-900">
                {listing.name}
              </h1>
            </div>

            <p className="text-sm leading-relaxed text-charcoal-700">{listing.description}</p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 pt-4 border-t border-ivory-200">
              <div className="flex items-start gap-2.5">
                <Package className="h-4.5 w-4.5 text-sage-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-charcoal-400">
                    Available Qty
                  </p>
                  <p className="text-sm font-semibold text-charcoal-900 tabular">
                    {formatUnitQuantity(listing.availableQuantity, listing.unit)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Package className="h-4.5 w-4.5 text-sage-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-charcoal-400">
                    Minimum Order
                  </p>
                  <p className="text-sm font-semibold text-charcoal-900 tabular">
                    {formatUnitQuantity(listing.minOrderQuantity, listing.unit)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Award className="h-4.5 w-4.5 text-sage-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-charcoal-400">
                    Quality Grade
                  </p>
                  <p className="text-sm font-semibold text-charcoal-900">{listing.grade}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar className="h-4.5 w-4.5 text-sage-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-charcoal-400">
                    Harvest Date
                  </p>
                  <p className="text-sm font-semibold text-charcoal-900">
                    {formatDate(listing.harvestDate)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Calendar className="h-4.5 w-4.5 text-sage-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-charcoal-400">
                    Available Until
                  </p>
                  <p className="text-sm font-semibold text-charcoal-900">
                    {formatDate(listing.availableUntil)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Truck className="h-4.5 w-4.5 text-sage-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-charcoal-400">
                    Fulfillment
                  </p>
                  <p className="text-sm font-semibold text-charcoal-900">
                    {listing.deliveryOption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Order Panel & Seller Information */}
        <div className="lg:col-span-5 space-y-6">
          {/* Pricing & Order Box */}
          <div className="surface-card p-5 sm:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-ivory-200">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-400">
                  Price per {formatUnitShort(listing.unit)}
                </p>
                <p className="mt-1 font-serif text-3xl font-semibold text-forest-800 tabular">
                  {formatINR(listing.price)}
                  <span className="font-sans text-sm font-normal text-charcoal-500">
                    {' '}
                    / {formatUnitShort(listing.unit)}
                  </span>
                </p>
              </div>
              <span className="text-xs font-medium text-charcoal-500 tabular">
                ID: {listing.id}
              </span>
            </div>

            {submittedOrderId ? (
              <div className="mt-6 rounded-xl border border-forest-200 bg-forest-50 p-5 text-center space-y-3">
                <CheckCircle2 className="mx-auto h-9 w-9 text-forest-700" />
                <h3 className="font-serif text-xl font-semibold text-forest-900">
                  Order Request Sent
                </h3>
                <p className="text-sm text-charcoal-700 leading-relaxed">
                  Your order request <strong className="tabular">{submittedOrderId}</strong> has
                  been sent to <strong>{listing.sellerName}</strong> with status{' '}
                  <strong>Pending</strong>.
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5 pt-2 justify-center">
                  <Link to="/buyer/orders" className="btn-primary">
                    View My Orders
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSubmittedOrderId(null)}
                    className="btn-secondary"
                  >
                    Place Another
                  </button>
                </div>
              </div>
            ) : !isAvailable ? (
              <div className="mt-6 rounded-xl border border-petal-200 bg-petal-50 p-5 text-center">
                <p className="font-serif text-lg font-semibold text-petal-500">
                  Currently Sold Out
                </p>
                <p className="mt-1 text-xs text-charcoal-500">
                  This lot is no longer accepting new order requests. Check other active listings in
                  the marketplace.
                </p>
              </div>
            ) : isOwnerSeller ? (
              <div className="mt-6 space-y-3">
                <div className="rounded-xl border border-sage-200 bg-sage-50 p-4 text-sm text-forest-800">
                  You are viewing your own published listing. Update price or quantity from Seller
                  Management.
                </div>
                <Link to={`/seller/listings/${listing.id}/edit`} className="btn-primary w-full">
                  Edit This Listing
                </Link>
              </div>
            ) : isSellerOther ? (
              <div className="mt-6 rounded-xl border border-ivory-300 bg-ivory-50 p-4 text-sm text-charcoal-600">
                You are signed in as a <strong>Seller</strong>. To request orders from other farms,
                please sign in with a <strong>Buyer</strong> account.
              </div>
            ) : (
              <form onSubmit={handleOrderSubmit} className="mt-6 space-y-4" noValidate>
                {error && (
                  <div className="flex items-start gap-2 rounded-lg border border-petal-200 bg-petal-50 px-3.5 py-2.5 text-xs text-petal-500">
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="order-qty" className="label-text">
                    Required Quantity ({formatUnitShort(listing.unit)})
                  </label>
                  <input
                    id="order-qty"
                    type="number"
                    min={listing.minOrderQuantity}
                    max={listing.availableQuantity}
                    step="1"
                    value={quantity}
                    onChange={(e) => {
                      setQuantity(e.target.value);
                      setError('');
                    }}
                    className="input-field tabular text-base font-medium"
                  />
                  <p className="mt-1.5 text-xs text-charcoal-400 tabular">
                    Min: {formatUnitQuantity(listing.minOrderQuantity, listing.unit)} · Available:{' '}
                    {formatUnitQuantity(listing.availableQuantity, listing.unit)}
                  </p>
                </div>

                <div>
                  <label htmlFor="order-notes" className="label-text">
                    Order Notes (Optional)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Packaging preference, harvest timing, pickup details..."
                    className="input-field resize-none text-sm"
                  />
                </div>

                <div className="rounded-xl bg-ivory-100 border border-ivory-300/80 p-4 space-y-2 text-sm">
                  <div className="flex justify-between text-charcoal-600">
                    <span>Unit Price</span>
                    <span className="tabular font-medium">
                      {formatINR(listing.price)} / {formatUnitShort(listing.unit)}
                    </span>
                  </div>
                  <div className="flex justify-between text-charcoal-600">
                    <span>Quantity</span>
                    <span className="tabular font-medium">
                      {numericQty > 0 ? formatUnitQuantity(numericQty, listing.unit) : '—'}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-ivory-300 flex justify-between items-baseline">
                    <span className="font-semibold text-charcoal-900">Estimated Total</span>
                    <span className="font-serif text-2xl font-semibold text-forest-800 tabular">
                      {formatINR(estimatedTotal)}
                    </span>
                  </div>
                </div>

                {currentUser ? (
                  <button
                    type="submit"
                    disabled={!validQty && quantity !== ''}
                    className="btn-primary w-full py-3"
                  >
                    Place Order Request
                  </button>
                ) : (
                  <div className="space-y-2">
                    <Link to="/login" className="btn-primary w-full py-3">
                      Login as Buyer to Order
                    </Link>
                    <p className="text-center text-xs text-charcoal-400">
                      No account yet?{' '}
                      <Link
                        to="/register?role=buyer"
                        className="font-semibold text-forest-800 hover:underline"
                      >
                        Register as Buyer
                      </Link>
                    </p>
                  </div>
                )}

                <p className="text-[11px] leading-relaxed text-charcoal-400 text-center">
                  No online payment is taken in this prototype. Order confirmation and payment
                  terms are coordinated directly with the seller.
                </p>
              </form>
            )}
          </div>

          {/* Seller Information Card */}
          <div className="surface-card p-6 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-sage-100 text-forest-800 shrink-0">
                <Store className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-sage-600">
                  Seller / Grower
                </p>
                <h2 className="truncate font-serif text-xl font-semibold text-charcoal-900">
                  {listing.sellerName}
                </h2>
              </div>
            </div>

            {listing.sellerDescription && (
              <p className="text-sm leading-relaxed text-charcoal-600">
                {listing.sellerDescription}
              </p>
            )}

            <div className="space-y-2 pt-3 border-t border-ivory-200 text-sm text-charcoal-700">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-sage-500 shrink-0" />
                <span>{listing.sellerLocation}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-sage-500 shrink-0" />
                <span className="tabular">{listing.sellerPhone}</span>
              </div>
              <div className="text-xs text-charcoal-400 pt-1">
                Contact person: <span className="text-charcoal-700 font-medium">{listing.sellerContact}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
