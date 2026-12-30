import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Sprout,
  Search,
  Handshake,
  ShieldCheck,
  TrendingUp,
  Eye,
  Compass,
  Users,
} from 'lucide-react';
import { PublicNavbar } from '../components/PublicNavbar';
import { Footer } from '../components/Footer';
import { FlowerCard } from '../components/FlowerCard';
import { useStore } from '../context/StoreContext';

export const HomePage: React.FC = () => {
  const { listings, currentUser } = useStore();
  const activeListings = listings.filter((l) => l.status === 'active');
  const featured = activeListings.slice(0, 8);

  const uniqueSellers = new Set(activeListings.map((l) => l.sellerId)).size;
  const uniqueLocations = new Set(activeListings.map((l) => l.sellerLocation)).size;

  const sellLink =
    currentUser?.role === 'seller'
      ? '/seller/dashboard'
      : '/register?role=seller';

  const exploreLink =
    currentUser?.role === 'buyer' ? '/buyer/marketplace' : '/marketplace';

  const detailBasePath =
    currentUser?.role === 'buyer' ? '/buyer/flowers' : '/flowers';

  return (
    <div className="min-h-screen flex flex-col bg-ivory-100">
      <PublicNavbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-forest-950">
          <div className="absolute inset-0">
            <img
              src="/images/hero-flowers.jpg"
              alt="Freshly harvested wholesale flowers arranged in wooden crates inside a sunlit nursery"
              className="h-full w-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950/92 via-forest-950/75 to-forest-950/35" />
          </div>

          <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
            <div className="max-w-2xl animate-fade-in">
              <p className="inline-flex items-center gap-2 rounded-full border border-sage-200/30 bg-forest-900/60 px-3.5 py-1 text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] sm:tracking-[0.16em] text-sage-100 backdrop-blur-sm">
                Digital Floriculture Marketplace
              </p>

              <h1 className="mt-5 sm:mt-6 font-serif text-3xl sm:text-5xl lg:text-[56px] font-semibold tracking-tight text-ivory-50 leading-[1.12]">
                Connecting Flowers to Opportunities.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-sage-100/90 sm:text-lg">
                Discover fresh flowers, transparent prices and reliable connections between
                growers and buyers.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-3.5">
                <Link
                  to={exploreLink}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-ivory-50 px-6 py-3.5 text-sm font-semibold text-forest-900 transition-colors hover:bg-white focus:outline-none focus:ring-2 focus:ring-ivory-50/60"
                >
                  Explore Flowers
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to={sellLink}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-ivory-50/40 bg-forest-900/40 px-6 py-3.5 text-sm font-semibold text-ivory-50 backdrop-blur-sm transition-colors hover:bg-forest-800/70 hover:border-ivory-50/70"
                >
                  Sell Your Flowers
                </Link>
              </div>
            </div>

            {/* Subtle market snapshot strip */}
            <div className="mt-10 sm:mt-14 max-w-2xl grid grid-cols-3 gap-3 sm:gap-6 border-t border-ivory-50/20 pt-6 sm:pt-7 text-ivory-50">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold tabular">
                  {activeListings.length}
                </p>
                <p className="mt-0.5 text-[10px] sm:text-xs uppercase tracking-wider text-sage-200/85">
                  Active Listings
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold tabular">
                  {uniqueSellers}
                </p>
                <p className="mt-0.5 text-[10px] sm:text-xs uppercase tracking-wider text-sage-200/85">
                  Verified Farms
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold tabular">
                  {uniqueLocations}
                </p>
                <p className="mt-0.5 text-[10px] sm:text-xs uppercase tracking-wider text-sage-200/85">
                  Growing Regions
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Flowers */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
                Live Availability
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
                Featured Flowers
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-charcoal-500">
                Wholesale lots sold directly by farms and nurseries in kilograms, bunches, stems,
                and export boxes. Demonstration data shown for prototype review.
              </p>
            </div>
            <Link to={exploreLink} className="btn-secondary shrink-0 self-start sm:self-auto">
              View All Flowers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((listing) => (
              <FlowerCard
                key={listing.id}
                listing={listing}
                detailBasePath={detailBasePath}
              />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to={exploreLink} className="btn-primary px-7 py-3">
              View All Flowers
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* How FLORÉN Works */}
        <section className="border-y border-ivory-300/80 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
                Simple Process
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl">
                How FLORÉN Works
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-500">
                A straightforward digital workflow designed to bring clarity and speed to everyday
                flower trading.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  step: '01',
                  icon: Sprout,
                  title: 'Sellers list their available flowers',
                  description:
                    'Growers and nurseries publish current harvests with photographs, transparent INR prices, units, and available quantities.',
                },
                {
                  step: '02',
                  icon: Search,
                  title: 'Buyers discover flowers and compare prices',
                  description:
                    'Wholesalers, florists, and event buyers search across categories, regions, and grades to evaluate supply side by side.',
                },
                {
                  step: '03',
                  icon: Handshake,
                  title: 'Buyers connect with sellers and place orders',
                  description:
                    'Buyers submit quantity-validated order requests directly to the farm and track status updates from acceptance to completion.',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="relative rounded-2xl border border-ivory-300 bg-ivory-50 p-7 transition-colors hover:border-sage-300"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest-800 text-ivory-50">
                        <Icon className="h-5.5 w-5.5" />
                      </span>
                      <span className="font-serif text-3xl font-medium text-sage-300 tabular">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-6 font-serif text-xl font-semibold text-charcoal-900 leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal-500">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits / About Us */}
        <section id="about-us" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-600">
                Why Choose FLORÉN
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal-900 sm:text-4xl leading-tight">
                Built for transparency across the floriculture trade.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-500">
                Traditional flower trading often relies on fragmented phone calls and unclear
                daily rates. FLORÉN gives growers a dignified digital storefront and gives buyers
                a structured view of fresh inventory before committing to an order.
              </p>
              <div className="mt-7 flex items-center gap-3 rounded-xl border border-sage-200 bg-sage-50 p-4 text-xs leading-relaxed text-forest-800">
                <ShieldCheck className="h-5 w-5 shrink-0 text-forest-700" />
                <span>
                  Trade-first unit structure: all listings focus on bulk floriculture quantities —
                  kilograms, bunches, stems, and boxes.
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: 'Better price transparency',
                  text: 'Clear INR per-unit rates and minimum order quantities shown upfront on every lot.',
                },
                {
                  icon: Users,
                  title: 'Direct buyer–seller connections',
                  text: 'Connect directly with growers, farms, and nurseries without unnecessary intermediaries.',
                },
                {
                  icon: Compass,
                  title: 'Improved market accessibility',
                  text: 'Discover regional harvests from Mangalore, Hosur, Ooty, Chickmagalur, and beyond.',
                },
                {
                  icon: Eye,
                  title: 'Greater visibility for growers',
                  text: 'Give small and mid-sized flower producers a clean, trustworthy online showcase.',
                },
                {
                  icon: TrendingUp,
                  title: 'Easier discovery of available flowers',
                  text: 'Search and filter by category, location, price range, seller, and stock status.',
                },
              ].map((benefit, idx) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className={`surface-card p-5 transition-colors hover:border-sage-300 ${
                      idx === 4 ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sage-100 text-forest-800">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-sans text-sm font-semibold text-charcoal-900">
                          {benefit.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-charcoal-500">
                          {benefit.text}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Bottom CTA Band */}
        <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-forest-800 px-6 py-14 text-center sm:px-12 lg:py-16 relative overflow-hidden">
            <div className="relative mx-auto max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sage-200">
                Join the Marketplace
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory-50 sm:text-4xl">
                Ready to trade with clarity?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-sage-100/90 sm:text-base">
                Create a buyer or seller account in moments and experience how connected
                floriculture trading works on FLORÉN.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3.5">
                <Link
                  to="/register?role=buyer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-ivory-50 px-6 py-3 text-sm font-semibold text-forest-900 transition-colors hover:bg-white"
                >
                  Register as Buyer
                </Link>
                <Link
                  to="/register?role=seller"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-ivory-50/35 px-6 py-3 text-sm font-semibold text-ivory-50 transition-colors hover:bg-forest-700"
                >
                  Register as Seller
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
