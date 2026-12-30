import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  Eye,
  Pencil,
  Trash2,
  Ban,
  RotateCcw,
  Layers,
} from 'lucide-react';
import { AppShell } from '../../components/AppShell';
import { ListingStatusBadge } from '../../components/StatusBadge';
import { ConfirmModal } from '../../components/ConfirmModal';
import { useStore } from '../../context/StoreContext';
import { ListingStatus } from '../../types';
import {
  formatDate,
  formatINR,
  formatUnitQuantity,
  formatUnitShort,
  isListingLowStock,
} from '../../utils/format';

type FilterTab = 'all' | ListingStatus;

export const SellerListingsPage: React.FC = () => {
  const { currentUser, listings, deleteListing, markListingSoldOut, reactivateListing } =
    useStore();
  const [tab, setTab] = useState<FilterTab>('all');
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; name: string } | null>(null);

  if (!currentUser) return null;

  const myListings = useMemo(
    () =>
      listings
        .filter((l) => l.sellerId === currentUser.id)
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
    [listings, currentUser.id]
  );

  const filtered = useMemo(
    () => (tab === 'all' ? myListings : myListings.filter((l) => l.status === tab)),
    [myListings, tab]
  );

  const tabs: { key: FilterTab; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'draft', label: 'Draft' },
    { key: 'sold_out', label: 'Sold Out' },
  ];

  const handleDeleteConfirm = () => {
    if (deleteTarget) {
      deleteListing(deleteTarget.id);
      setDeleteTarget(null);
    }
  };

  return (
    <AppShell
      pageTitle="My Listings"
      pageSubtitle="View, edit, pause, or remove your flower harvests from the marketplace."
      headerAction={
        <Link to="/seller/listings/new" className="btn-primary py-2 px-4 text-xs sm:text-sm">
          <PlusCircle className="h-4 w-4" />
          <span className="hidden sm:inline">+ Add New Flowers</span>
          <span className="sm:hidden">Add</span>
        </Link>
      }
    >
      <div className="space-y-6 animate-fade-in">
        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap -mx-1 px-1">
          {tabs.map((t) => {
            const count =
              t.key === 'all'
                ? myListings.length
                : myListings.filter((l) => l.status === t.key).length;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setTab(t.key)}
                className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 sm:py-1.5 text-xs font-medium transition-colors ${
                  tab === t.key
                    ? 'bg-forest-800 text-ivory-50'
                    : 'bg-white border border-ivory-300 text-charcoal-700 hover:bg-sage-50'
                }`}
              >
                {t.label}
                <span
                  className={`tabular text-[11px] ${
                    tab === t.key ? 'text-sage-200' : 'text-charcoal-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Listings Content */}
        {filtered.length === 0 ? (
          <div className="surface-card py-16 px-6 text-center">
            <Layers className="mx-auto h-10 w-10 text-sage-400" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal-900">
              {tab === 'all' ? 'No listings created yet' : `No ${tab.replace('_', ' ')} listings`}
            </h3>
            <p className="mt-1.5 text-sm text-charcoal-500">
              {tab === 'all'
                ? 'Start showcasing your available flowers with transparent wholesale pricing.'
                : 'Switch tabs or publish a new flower lot to see it listed here.'}
            </p>
            <Link to="/seller/listings/new" className="btn-primary mt-5">
              <PlusCircle className="h-4 w-4" />
              Add Flowers
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((listing) => (
              <article key={listing.id} className="surface-card p-4 sm:p-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4 min-w-0">
                    <img
                      src={listing.images[0]}
                      alt={listing.name}
                      className="h-20 w-24 sm:h-24 sm:w-28 rounded-xl object-cover bg-sage-50 border border-ivory-200 shrink-0"
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-serif text-xl font-semibold text-charcoal-900">
                          {listing.name}
                        </h3>
                        <ListingStatusBadge
                          status={listing.status}
                          lowStock={isListingLowStock(listing)}
                        />
                      </div>
                      <p className="text-xs text-charcoal-500">
                        {listing.category} · {listing.variety}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-sm">
                        <span className="font-semibold text-forest-800 tabular">
                          {formatINR(listing.price)}{' '}
                          <span className="text-xs font-normal text-charcoal-400">
                            / {formatUnitShort(listing.unit)}
                          </span>
                        </span>
                        <span className="text-xs text-charcoal-600 tabular">
                          Qty: <strong>{formatUnitQuantity(listing.availableQuantity, listing.unit)}</strong>
                        </span>
                        <span className="text-xs text-charcoal-400">
                          Listed {formatDate(listing.createdAt)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-ivory-200 w-full md:w-auto shrink-0">
                    <Link
                      to={`/flowers/${listing.id}`}
                      className="btn-secondary py-2 px-3 text-xs"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      View
                    </Link>
                    <Link
                      to={`/seller/listings/${listing.id}/edit`}
                      className="btn-subtle py-2 px-3 text-xs"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </Link>
                    {listing.status === 'active' ? (
                      <button
                        type="button"
                        onClick={() => markListingSoldOut(listing.id)}
                        className="btn-secondary py-2 px-3 text-xs"
                      >
                        <Ban className="h-3.5 w-3.5" />
                        Mark Sold Out
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => reactivateListing(listing.id)}
                        className="btn-secondary py-2 px-3 text-xs"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        Publish
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setDeleteTarget({ id: listing.id, name: listing.name })}
                      className="btn-danger-outline py-2 px-3 text-xs"
                      aria-label={`Delete ${listing.name}`}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <ConfirmModal
        open={deleteTarget !== null}
        title={`Delete "${deleteTarget?.name}"?`}
        description="This listing will be permanently removed from your inventory and will no longer appear in the buyer marketplace."
        confirmLabel="Yes, Delete Listing"
        cancelLabel="Cancel"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </AppShell>
  );
};
