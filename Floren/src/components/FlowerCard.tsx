import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Store, ArrowRight } from 'lucide-react';
import { FlowerListing } from '../types';
import { formatINR, formatUnitQuantity, formatUnitShort, isListingLowStock } from '../utils/format';
import { ListingStatusBadge } from './StatusBadge';

interface FlowerCardProps {
  listing: FlowerListing;
  detailBasePath?: string;
}

export const FlowerCard: React.FC<FlowerCardProps> = ({
  listing,
  detailBasePath = '/flowers',
}) => {
  const lowStock = isListingLowStock(listing);

  return (
    <article className="group surface-card flex flex-col overflow-hidden transition-all duration-300 hover:shadow-card-hover hover:border-sage-300">
      <Link
        to={`${detailBasePath}/${listing.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-sage-50"
      >
        <img
          src={listing.images[0]}
          alt={`${listing.name} — ${listing.variety}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute left-3 top-3">
          <ListingStatusBadge status={listing.status} lowStock={lowStock} />
        </div>
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-medium text-forest-800 backdrop-blur-sm border border-white/60">
          {listing.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link to={`${detailBasePath}/${listing.id}`}>
              <h3 className="font-serif text-lg font-semibold text-charcoal-900 group-hover:text-forest-800 transition-colors leading-snug">
                {listing.name}
              </h3>
            </Link>
            <p className="mt-0.5 text-xs text-charcoal-400">{listing.variety}</p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-base font-semibold text-forest-800 tabular leading-tight">
              {formatINR(listing.price)}
            </p>
            <p className="text-[11px] text-charcoal-400">/ {formatUnitShort(listing.unit)}</p>
          </div>
        </div>

        <div className="mt-3.5 space-y-1.5 text-xs text-charcoal-500">
          <div className="flex items-center gap-1.5">
            <Store className="h-3.5 w-3.5 text-sage-500 shrink-0" />
            <span className="truncate font-medium text-charcoal-700">{listing.sellerName}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-sage-500 shrink-0" />
            <span className="truncate">{listing.sellerLocation}</span>
          </div>
        </div>

        <div className="mt-4 pt-3.5 border-t border-ivory-200 flex items-center justify-between gap-3 mt-auto">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-charcoal-400">
              Available
            </p>
            <p className="text-sm font-semibold text-charcoal-900 tabular">
              {formatUnitQuantity(listing.availableQuantity, listing.unit)}
            </p>
          </div>
          <Link
            to={`${detailBasePath}/${listing.id}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-sage-100 px-3.5 py-2 text-xs font-semibold text-forest-800 transition-colors hover:bg-forest-800 hover:text-ivory-50"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
};
