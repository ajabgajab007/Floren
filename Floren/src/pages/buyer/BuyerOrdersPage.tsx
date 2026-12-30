import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, MapPin, Calendar, XCircle } from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { OrderStatusBadge } from '../../components/StatusBadge';
import { ConfirmModal } from '../../components/ConfirmModal';
import { useStore } from '../../context/StoreContext';
import { OrderStatus } from '../../types';
import { formatDate, formatINR, formatUnitQuantity, formatUnitShort } from '../../utils/format';

type TabKey = 'all' | OrderStatus;

export const BuyerOrdersPage: React.FC = () => {
  const { currentUser, orders, updateOrderStatus } = useStore();
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [cancelOrderId, setCancelOrderId] = useState<string | null>(null);

  if (!currentUser) return null;

  const myOrders = useMemo(
    () =>
      orders
        .filter((o) => o.buyerId === currentUser.id)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [orders, currentUser.id]
  );

  const filtered = useMemo(
    () => (activeTab === 'all' ? myOrders : myOrders.filter((o) => o.status === activeTab)),
    [myOrders, activeTab]
  );

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'pending', label: 'Pending' },
    { key: 'accepted', label: 'Accepted' },
    { key: 'ready_for_dispatch', label: 'Ready for Dispatch' },
    { key: 'completed', label: 'Completed' },
    { key: 'rejected', label: 'Rejected' },
    { key: 'cancelled', label: 'Cancelled' },
  ];

  const handleConfirmCancel = () => {
    if (cancelOrderId) {
      updateOrderStatus(cancelOrderId, 'cancelled');
      setCancelOrderId(null);
    }
  };

  return (
    <AppShell
      pageTitle="My Orders"
      pageSubtitle="Track every order request and its latest status from the grower."
      headerAction={
        <Link to="/buyer/marketplace" className="btn-primary py-2 px-4 text-xs sm:text-sm">
          Explore Flowers
        </Link>
      }
    >
      <div className="space-y-6 animate-fade-in">
        {/* Status Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap -mx-1 px-1">
          {tabs.map((tab) => {
            const count =
              tab.key === 'all'
                ? myOrders.length
                : myOrders.filter((o) => o.status === tab.key).length;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 sm:py-1.5 text-xs font-medium transition-colors ${
                  activeTab === tab.key
                    ? 'bg-forest-800 text-ivory-50'
                    : 'bg-white border border-ivory-300 text-charcoal-700 hover:bg-sage-50'
                }`}
              >
                {tab.label}
                <span
                  className={`tabular text-[11px] ${
                    activeTab === tab.key ? 'text-sage-200' : 'text-charcoal-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Orders List */}
        {filtered.length === 0 ? (
          <div className="surface-card py-16 px-6 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-sage-400" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal-900">
              {activeTab === 'all' ? 'You have no orders yet' : 'No orders with this status'}
            </h3>
            <p className="mt-1.5 text-sm text-charcoal-500">
              {activeTab === 'all'
                ? 'Explore available flower harvests and send your first order request.'
                : 'Switch to another tab to view your other order requests.'}
            </p>
            {activeTab === 'all' && (
              <Link to="/buyer/marketplace" className="btn-primary mt-5">
                Explore Marketplace
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => (
              <article key={order.id} className="surface-card p-5 sm:p-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <Link to={`/buyer/flowers/${order.listingId}`} className="shrink-0">
                      <img
                        src={order.flowerImage}
                        alt={order.flowerName}
                        className="h-20 w-24 rounded-xl object-cover bg-sage-50 border border-ivory-200"
                      />
                    </Link>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          to={`/buyer/flowers/${order.listingId}`}
                          className="font-serif text-xl font-semibold text-charcoal-900 hover:text-forest-800 transition-colors"
                        >
                          {order.flowerName}
                        </Link>
                        <OrderStatusBadge status={order.status} />
                      </div>
                      <p className="text-sm font-medium text-charcoal-700">{order.sellerName}</p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-charcoal-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-sage-500" />
                          {order.sellerLocation}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-sage-500" />
                          Ordered {formatDate(order.createdAt)}
                        </span>
                        <span className="tabular text-charcoal-400">Ref: {order.id}</span>
                      </div>
                      {order.notes && (
                        <p className="pt-1 text-xs text-charcoal-500 italic">
                          Note: “{order.notes}”
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-ivory-200 w-full md:w-auto shrink-0">
                    <div className="text-left md:text-right">
                      <p className="text-xs text-charcoal-500 tabular">
                        {formatUnitQuantity(order.quantity, order.unit)} × {formatINR(order.pricePerUnit)}/{formatUnitShort(order.unit)}
                      </p>
                      <p className="mt-0.5 font-serif text-2xl font-semibold text-forest-800 tabular">
                        {formatINR(order.totalAmount)}
                      </p>
                    </div>

                    {order.status === 'pending' && (
                      <button
                        type="button"
                        onClick={() => setCancelOrderId(order.id)}
                        className="btn-danger-outline py-1.5 px-3 text-xs"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        Cancel Order
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <ConfirmModal
        open={cancelOrderId !== null}
        title="Cancel order request?"
        description="This will cancel your pending order request and notify the seller. You can place a new request anytime if the lot remains available."
        confirmLabel="Yes, Cancel Order"
        cancelLabel="Keep Order"
        onConfirm={handleConfirmCancel}
        onCancel={() => setCancelOrderId(null)}
      />
    </AppShell>
  );
};
