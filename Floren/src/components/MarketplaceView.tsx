import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, Sprout } from 'lucide-react';
import { FLOWER_CATEGORIES, FlowerCategory } from '../types';
import { useStore } from '../context/StoreContext';
import { FlowerCard } from '../components/FlowerCard';

interface MarketplaceViewProps {
  detailBasePath: string;
  showHeading?: boolean;
}

type SortOption = 'recent' | 'price_asc' | 'price_desc';
type AvailabilityFilter = 'available' | 'all' | 'low_stock';

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  detailBasePath,
  showHeading = false,
}) => {
  const { listings } = useStore();

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'All' | FlowerCategory>('All');
  const [location, setLocation] = useState('All');
  const [seller, setSeller] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [availability, setAvailability] = useState<AvailabilityFilter>('available');
  const [sortBy, setSortBy] = useState<SortOption>('recent');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Exclude drafts from marketplace completely
  const visibleListings = useMemo(
    () => listings.filter((l) => l.status !== 'draft'),
    [listings]
  );

  const uniqueLocations = useMemo(
    () => Array.from(new Set(visibleListings.map((l) => l.sellerLocation))).sort(),
    [visibleListings]
  );

  const uniqueSellers = useMemo(
    () => Array.from(new Set(visibleListings.map((l) => l.sellerName))).sort(),
    [visibleListings]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const minP = minPrice !== '' ? Number(minPrice) : null;
    const maxP = maxPrice !== '' ? Number(maxPrice) : null;

    const result = visibleListings.filter((item) => {
      if (availability === 'available' && item.status !== 'active') return false;
      if (
        availability === 'low_stock' &&
        !(
          item.status === 'active' &&
          item.availableQuantity > 0 &&
          item.availableQuantity <= Math.max(item.minOrderQuantity * 2, 10)
        )
      ) {
        return false;
      }

      if (category !== 'All' && item.category !== category) return false;
      if (location !== 'All' && item.sellerLocation !== location) return false;
      if (seller !== 'All' && item.sellerName !== seller) return false;

      if (minP !== null && !Number.isNaN(minP) && item.price < minP) return false;
      if (maxP !== null && !Number.isNaN(maxP) && item.price > maxP) return false;

      if (q) {
        const haystack =
          `${item.name} ${item.variety} ${item.category} ${item.sellerName} ${item.sellerLocation}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...result];
    if (sortBy === 'price_asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    return sorted;
  }, [visibleListings, search, category, location, seller, minPrice, maxPrice, availability, sortBy]);

  const activeFilterCount = [
    category !== 'All',
    location !== 'All',
    seller !== 'All',
    minPrice !== '',
    maxPrice !== '',
    availability !== 'available',
    search.trim() !== '',
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    setSearch('');
    setCategory('All');
    setLocation('All');
    setSeller('All');
    setMinPrice('');
    setMaxPrice('');
    setAvailability('available');
    setSortBy('recent');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {showHeading && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
            Wholesale Floriculture Trade
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-semibold text-charcoal-900">
            Explore Flowers
          </h1>
          <p className="mt-1.5 text-sm text-charcoal-500">
            Compare live flower availability and per-unit INR pricing directly from growers and
            nurseries. Demonstration data shown for prototype purposes.
          </p>
        </div>
      )}

      {/* Search + Sort Bar */}
      <div className="surface-card p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-charcoal-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search flowers, sellers or locations..."
              className="input-field pl-10 pr-9"
              aria-label="Search flowers, sellers or locations"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-700"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 md:flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="btn-secondary md:hidden justify-center px-3"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-forest-800 px-1.5 py-0.5 text-[10px] font-semibold text-ivory-50">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2 md:flex-initial">
              <label htmlFor="sort-select" className="hidden lg:block text-xs font-medium text-charcoal-500 whitespace-nowrap">
                Sort by
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="input-field py-2.5 md:min-w-[170px]"
              >
                <option value="recent">Recently Added</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div
          className={`${
            mobileFiltersOpen ? 'grid' : 'hidden'
          } md:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 pt-3 border-t border-ivory-200`}
        >
          <div>
            <label htmlFor="filter-category" className="label-text text-[10px]">
              Category
            </label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as 'All' | FlowerCategory)}
              className="input-field py-2 text-xs"
            >
              <option value="All">All Categories</option>
              {FLOWER_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-location" className="label-text text-[10px]">
              Location
            </label>
            <select
              id="filter-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="input-field py-2 text-xs"
            >
              <option value="All">All Locations</option>
              {uniqueLocations.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-seller" className="label-text text-[10px]">
              Seller
            </label>
            <select
              id="filter-seller"
              value={seller}
              onChange={(e) => setSeller(e.target.value)}
              className="input-field py-2 text-xs"
            >
              <option value="All">All Sellers</option>
              {uniqueSellers.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-min-price" className="label-text text-[10px]">
              Min Price (₹)
            </label>
            <input
              id="filter-min-price"
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="0"
              className="input-field py-2 text-xs tabular"
            />
          </div>

          <div>
            <label htmlFor="filter-max-price" className="label-text text-[10px]">
              Max Price (₹)
            </label>
            <input
              id="filter-max-price"
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="Any"
              className="input-field py-2 text-xs tabular"
            />
          </div>

          <div>
            <label htmlFor="filter-availability" className="label-text text-[10px]">
              Availability
            </label>
            <select
              id="filter-availability"
              value={availability}
              onChange={(e) => setAvailability(e.target.value as AvailabilityFilter)}
              className="input-field py-2 text-xs"
            >
              <option value="available">Available Only</option>
              <option value="low_stock">Low Stock</option>
              <option value="all">Include Sold Out</option>
            </select>
          </div>
        </div>

        {/* Category Quick Pills + Result Count */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:flex-wrap -mx-1 px-1">
            {(['All', ...FLOWER_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  category === cat
                    ? 'bg-forest-800 text-ivory-50'
                    : 'bg-sage-50 text-charcoal-700 hover:bg-sage-100 border border-ivory-300/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 text-xs text-charcoal-500 shrink-0">
            <span className="tabular font-medium">
              {filtered.length} {filtered.length === 1 ? 'listing' : 'listings'} found
            </span>
            {activeFilterCount > 0 && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="font-semibold text-forest-800 hover:underline"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="surface-card py-16 px-6 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-sage-100 text-forest-800">
            <Sprout className="h-6 w-6" />
          </span>
          <h3 className="mt-4 font-serif text-xl font-semibold text-charcoal-900">
            No matching flowers found
          </h3>
          <p className="mt-1.5 max-w-md mx-auto text-sm text-charcoal-500">
            Try adjusting your search keywords, expanding the price range, or switching the
            availability filter.
          </p>
          <button type="button" onClick={clearAllFilters} className="btn-secondary mt-5">
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((listing) => (
            <FlowerCard
              key={listing.id}
              listing={listing}
              detailBasePath={detailBasePath}
            />
          ))}
        </div>
      )}
    </div>
  );
};
