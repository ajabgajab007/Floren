import React from 'react';
import { Link } from 'react-router-dom';
import {
  Layers,
  Package,
  Clock,
  CheckCircle2,
  PlusCircle,
  Pencil,
  ArrowRight,
  ClipboardList,
} from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { ListingStatusBadge, OrderStatusBadge } from '../../components/StatusBadge';
import { useStore } from '../../context/StoreContext';
import {
  formatDate,
  formatINR,
  formatUnitQuantity,
  formatUnitShort,
  isListingLowStock,
} from '../../utils/format';

export const SellerDashboardPage: React.FC = () => {
  const { currentUser, listings, orders } = useStore();
  if (!currentUser) return null;

  const myListings = listings
    .filter((l) => l.sellerId === currentUser.id)
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

  const myOrders = orders
    .filter((o) => o.sellerId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const activeListings = myListings.filter((l) => l.status === 'active');
  const totalAvailableQty = activeListings.reduce((sum, l) => sum + l.availableQuantity, 0);
  const pendingOrders = myOrders.filter((o) => o.status === 'pending').length;
  const completedOrders = myOrders.filter((o) => o.status === 'completed').length;

  const displayName = currentUser.businessName || currentUser.name;

  const statCards = [
    { label: 'Active Listings', value: activeListings.length, icon: Layers, sub: `${myListings.length} total` },
    { label: 'Total Available Qty', value: totalAvailableQty, icon: Package, sub: 'across units' },
    { label: 'Pending Orders', value: pendingOrders, icon: Clock, sub: 'awaiting reply' },
    { label: 'Completed Orders', value: completedOrders, icon: CheckCircle2, sub: 'fulfilled' },
  ];

  return (
    <AppShell
      pageTitle={`Welcome back, ${displayName}!`}
      pageSubtitle="Manage your flower inventory, update daily pricing, and respond to buyer orders."
      headerAction={
        <Link to="/seller/listings/new" className="btn-primary py-2 px-4 text-xs sm:text-sm">
          <PlusCircle className="h-4 w-4" />
          <span className="hidden sm:inline">+ Add New Flowers</span>
          <span className="sm:hidden">Add Flowers</span>
        </Link>
      }
    >
      <div className="space-y-8 animate-fade-in">
        {/* Statistics */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {statCards.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="surface-card p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] sm:text-xs font-medium text-charcoal-500 leading-tight">{s.label}</span>
                  <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg bg-sage-100 text-forest-800">
                    <Icon className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                  </span>
                </div>
                <p className="mt-2.5 sm:mt-3 font-serif text-2xl sm:text-3xl font-semibold text-charcoal-900 tabular">
                  {s.value}
                </p>
                <p className="mt-0.5 text-[11px] text-charcoal-400">{s.sub}</p>
              </div>
            );
          })}
        </section>

        {/* My Recent Listings */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                My Recent Listings
              </h2>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Keep quantities and prices fresh — changes sync immediately to the marketplace.
              </p>
            </div>
            <Link
              to="/seller/listings"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:underline shrink-0"
            >
              Manage All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {myListings.length === 0 ? (
            <div className="surface-card py-14 px-6 text-center">
              <Layers className="mx-auto h-9 w-9 text-sage-400" />
              <h3 className="mt-3 font-serif text-xl font-semibold text-charcoal-900">
                No flower listings yet
              </h3>
              <p className="mt-1.5 text-sm text-charcoal-500">
                Publish your first harvest lot so buyers across FLORÉN can discover it.
              </p>
              <Link to="/seller/listings/new" className="btn-primary mt-5">
                <PlusCircle className="h-4 w-4" />
                + Add New Flowers
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {myListings.slice(0, 4).map((listing) => (
                <article key={listing.id} className="surface-card overflow-hidden flex flex-col">
                  <div className="relative aspect-[4/3] bg-sage-50">
                    <img
                      src={listing.images[0]}
                      alt={listing.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute left-3 top-3">
                      <ListingStatusBadge
                        status={listing.status}
                        lowStock={isListingLowStock(listing)}
                      />
                    </div>
                  </div>
                  <div className="p-4 flex-1 flex flex-col">
                    <h3 className="font-serif text-lg font-semibold text-charcoal-900">
                      {listing.name}
                    </h3>
                    <p className="text-xs text-charcoal-400">{listing.variety}</p>
                    <div className="mt-3 flex items-baseline justify-between gap-2 text-sm">
                      <span className="font-semibold text-forest-800 tabular">
                        {formatINR(listing.price)}{' '}
                        <span className="text-xs font-normal text-charcoal-400">
                          / {formatUnitShort(listing.unit)}
                        </span>
                      </span>
                      <span className="text-xs text-charcoal-600 tabular">
                        {formatUnitQuantity(listing.availableQuantity, listing.unit)}
                      </span>
                    </div>
                    <div className="mt-4 pt-3 border-t border-ivory-200 mt-auto">
                      <Link
                        to={`/seller/listings/${listing.id}/edit`}
                        className="btn-subtle w-full py-2 text-xs"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit Listing
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Recent Incoming Orders */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                Recent Incoming Orders
              </h2>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Review buyer requests and keep fulfillment status updated.
              </p>
            </div>
            <Link
              to="/seller/orders"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:underline shrink-0"
            >
              Manage Orders
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {myOrders.length === 0 ? (
            <div className="surface-card py-12 px-6 text-center">
              <ClipboardList className="mx-auto h-9 w-9 text-sage-400" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal-900">
                No incoming orders yet
              </h3>
              <p className="mt-1 text-sm text-charcoal-500">
                Orders requested by buyers for your active flower listings will appear here.
              </p>
            </div>
          ) : (
            <>
              {/* Mobile Cards */}
              <div className="md:hidden space-y-3">
                {myOrders.slice(0, 5).map((order) => (
                  <article key={order.id} className="surface-card p-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-serif text-base font-semibold text-charcoal-900 truncate">
                          {order.flowerName}
                        </p>
                        <p className="text-xs text-charcoal-600 truncate">
                          Buyer: {order.buyerName}
                        </p>
                        <p className="text-[11px] text-charcoal-400 truncate">
                          {order.buyerLocation}
                        </p>
                      </div>
                      <OrderStatusBadge status={order.status} />
                    </div>
                    <div className="flex items-center justify-between pt-2.5 border-t border-ivory-200 text-xs">
                      <span className="text-charcoal-500 tabular">
                        {formatUnitQuantity(order.quantity, order.unit)} · {formatDate(order.createdAt)}
                      </span>
                      <span className="font-semibold text-forest-800 text-sm tabular">
                        {formatINR(order.totalAmount)}
                      </span>
                    </div>
                  </article>
                ))}
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block surface-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-ivory-50 border-b border-ivory-200 text-[11px] font-semibold uppercase tracking-wider text-charcoal-500">
                      <tr>
                        <th className="px-5 py-3.5">Buyer</th>
                        <th className="px-5 py-3.5">Flower</th>
                        <th className="px-5 py-3.5">Quantity</th>
                        <th className="px-5 py-3.5">Order Value</th>
                        <th className="px-5 py-3.5">Date</th>
                        <th className="px-5 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ivory-200">
                      {myOrders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="hover:bg-ivory-50/60 transition-colors">
                          <td className="px-5 py-3.5">
                            <p className="font-medium text-charcoal-900">{order.buyerName}</p>
                            <p className="text-[11px] text-charcoal-400">{order.buyerLocation}</p>
                          </td>
                          <td className="px-5 py-3.5 font-medium text-charcoal-800">
                            {order.flowerName}
                          </td>
                          <td className="px-5 py-3.5 tabular text-charcoal-700">
                            {formatUnitQuantity(order.quantity, order.unit)}
                          </td>
                          <td className="px-5 py-3.5 tabular font-semibold text-forest-800">
                            {formatINR(order.totalAmount)}
                          </td>
                          <td className="px-5 py-3.5 text-charcoal-500 whitespace-nowrap">
                            {formatDate(order.createdAt)}
                          </td>
                          <td className="px-5 py-3.5">
                            <OrderStatusBadge status={order.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </AppShell>
  );
};
