import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  Clock,
  CheckCircle2,
  PackageCheck,
  ArrowRight,
  Store,
} from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { FlowerCard } from '../../components/FlowerCard';
import { OrderStatusBadge } from '../../components/StatusBadge';
import { useStore } from '../../context/StoreContext';
import { computeOrderStats, formatDate, formatINR, formatUnitQuantity } from '../../utils/format';

export const BuyerDashboardPage: React.FC = () => {
  const { currentUser, listings, orders } = useStore();
  if (!currentUser) return null;

  const myOrders = orders
    .filter((o) => o.buyerId === currentUser.id)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const stats = computeOrderStats(myOrders);
  const recentOrders = myOrders.slice(0, 5);

  const recentFlowers = listings
    .filter((l) => l.status === 'active')
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  const statCards = [
    { label: 'Total Orders', value: stats.total, icon: ShoppingBag },
    { label: 'Pending Orders', value: stats.pending, icon: Clock },
    { label: 'Accepted Orders', value: stats.accepted, icon: CheckCircle2 },
    { label: 'Completed Orders', value: stats.completed, icon: PackageCheck },
  ];

  return (
    <AppShell
      pageTitle={`Welcome back, ${currentUser.name}!`}
      pageSubtitle="Track your flower requests and discover newly harvested lots from verified growers."
      headerAction={
        <Link to="/buyer/marketplace" className="btn-primary py-2 px-4 text-xs sm:text-sm">
          <Store className="h-4 w-4" />
          <span className="hidden sm:inline">Explore Marketplace</span>
          <span className="sm:hidden">Explore</span>
        </Link>
      }
    >
      <div className="space-y-8 animate-fade-in">
        {/* Stat Cards */}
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
              </div>
            );
          })}
        </section>

        {/* Recently Added Flowers */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                Recently Added Flowers
              </h2>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Fresh wholesale lots currently open for order requests.
              </p>
            </div>
            <Link
              to="/buyer/marketplace"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:underline shrink-0"
            >
              Explore Marketplace
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {recentFlowers.map((listing) => (
              <FlowerCard
                key={listing.id}
                listing={listing}
                detailBasePath="/buyer/flowers"
              />
            ))}
          </div>
        </section>

        {/* Your Recent Orders */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-4">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal-900">
                Your Recent Orders
              </h2>
              <p className="text-xs text-charcoal-500 mt-0.5">
                Status updates appear here automatically as sellers respond.
              </p>
            </div>
            <Link
              to="/buyer/orders"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:underline shrink-0"
            >
              View All Orders
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="surface-card py-12 px-6 text-center">
              <ShoppingBag className="mx-auto h-9 w-9 text-sage-400" />
              <h3 className="mt-3 font-serif text-lg font-semibold text-charcoal-900">
                No orders yet
              </h3>
              <p className="mt-1 text-sm text-charcoal-500">
                Browse the marketplace to request your first flower order.
              </p>
              <Link to="/buyer/marketplace" className="btn-primary mt-5">
                Explore Marketplace
              </Link>
            </div>
          ) : (
            <>
              {/* Mobile Cards */}
              <div className="md:hidden space-y-3">
                {recentOrders.map((order) => (
                  <article key={order.id} className="surface-card p-4 space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={order.flowerImage}
                          alt={order.flowerName}
                          className="h-12 w-12 rounded-lg object-cover bg-sage-50 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-serif text-base font-semibold text-charcoal-900 truncate">
                            {order.flowerName}
                          </p>
                          <p className="text-xs text-charcoal-500 truncate">{order.sellerName}</p>
                        </div>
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
                        <th className="px-5 py-3.5">Flower</th>
                        <th className="px-5 py-3.5">Seller</th>
                        <th className="px-5 py-3.5">Quantity</th>
                        <th className="px-5 py-3.5">Total</th>
                        <th className="px-5 py-3.5">Order Date</th>
                        <th className="px-5 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ivory-200">
                      {recentOrders.map((order) => (
                        <tr key={order.id} className="hover:bg-ivory-50/60 transition-colors">
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <img
                                src={order.flowerImage}
                                alt={order.flowerName}
                                className="h-10 w-10 rounded-lg object-cover bg-sage-50 shrink-0"
                              />
                              <div>
                                <p className="font-medium text-charcoal-900">{order.flowerName}</p>
                                <p className="text-[11px] text-charcoal-400 tabular">{order.id}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-5 py-3.5 text-charcoal-700">{order.sellerName}</td>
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
