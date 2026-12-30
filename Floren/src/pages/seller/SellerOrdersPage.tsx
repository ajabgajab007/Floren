import React, { useMemo, useState } from 'react';
import {
  ClipboardList,
  Check,
  X,
  Truck,
  PackageCheck,
  MapPin,
  Phone,
  Calendar,
} from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { OrderStatusBadge } from '../../components/StatusBadge';
import { useStore } from '../../context/StoreContext';
import { OrderStatus } from '../../types';
import { formatDate, formatINR, formatUnitQuantity, formatUnitShort } from '../../utils/format';

type TabKey = 'all' | OrderStatus;

export const SellerOrdersPage: React.FC = () => {
  const { currentUser, orders, updateOrderStatus } = useStore();
  const [activeTab, setActiveTab] = useState<TabKey>('all');

  if (!currentUser) return null;

  const myOrders = useMemo(
    () =>
      orders
        .filter((o) => o.sellerId === currentUser.id)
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

  return (
    <AppShell
      pageTitle="Incoming Orders"
      pageSubtitle="Accept or reject requests and update buyers as orders move toward dispatch."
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
            <ClipboardList className="mx-auto h-10 w-10 text-sage-400" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal-900">
              {activeTab === 'all' ? 'No incoming orders yet' : 'No orders with this status'}
            </h3>
            <p className="mt-1.5 text-sm text-charcoal-500">
              When buyers request your published flowers, their orders appear right here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((order) => (
              <article key={order.id} className="surface-card p-5 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                  <div className="flex items-start gap-4 min-w-0">
                    <img
                      src={order.flowerImage}
                      alt={order.flowerName}
                      className="h-20 w-24 rounded-xl object-cover bg-sage-50 border border-ivory-200 shrink-0"
                    />
                    <div className="min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                          {order.flowerName}
                        </h3>
                        <OrderStatusBadge status={order.status} />
                      </div>
                      <p className="text-sm font-medium text-charcoal-800">
                        Buyer: {order.buyerName}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-charcoal-500">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-sage-500" />
                          {order.buyerLocation}
                        </span>
                        <span className="inline-flex items-center gap-1 tabular">
                          <Phone className="h-3.5 w-3.5 text-sage-500" />
                          {order.buyerPhone}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-sage-500" />
                          {formatDate(order.createdAt)}
                        </span>
                        <span className="tabular text-charcoal-400">Ref: {order.id}</span>
                      </div>
                      {order.notes && (
                        <p className="text-xs text-charcoal-500 italic">
                          Buyer note: “{order.notes}”
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-ivory-200 shrink-0">
                    <div className="text-left lg:text-right">
                      <p className="text-xs text-charcoal-500 tabular">
                        {formatUnitQuantity(order.quantity, order.unit)} × {formatINR(order.pricePerUnit)}/{formatUnitShort(order.unit)}
                      </p>
                      <p className="mt-0.5 font-serif text-2xl font-semibold text-forest-800 tabular">
                        {formatINR(order.totalAmount)}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full sm:w-auto">
                      {order.status === 'pending' && (
                        <>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(order.id, 'accepted')}
                            className="btn-primary py-2 px-3.5 text-xs w-full sm:w-auto"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Accept Order
                          </button>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(order.id, 'rejected')}
                            className="btn-danger-outline py-2 px-3.5 text-xs w-full sm:w-auto"
                          >
                            <X className="h-3.5 w-3.5" />
                            Reject Order
                          </button>
                        </>
                      )}

                      {order.status === 'accepted' && (
                        <>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(order.id, 'ready_for_dispatch')}
                            className="btn-primary py-2 px-3.5 text-xs col-span-2 sm:col-span-1 w-full sm:w-auto"
                          >
                            <Truck className="h-3.5 w-3.5" />
                            Mark Ready for Dispatch
                          </button>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(order.id, 'completed')}
                            className="btn-secondary py-2 px-3.5 text-xs col-span-2 sm:col-span-1 w-full sm:w-auto"
                          >
                            <PackageCheck className="h-3.5 w-3.5" />
                            Complete
                          </button>
                        </>
                      )}

                      {order.status === 'ready_for_dispatch' && (
                        <button
                          type="button"
                          onClick={() => updateOrderStatus(order.id, 'completed')}
                          className="btn-primary py-2 px-3.5 text-xs col-span-2 sm:col-span-1 w-full sm:w-auto"
                        >
                          <PackageCheck className="h-3.5 w-3.5" />
                          Mark as Completed
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
};
