import React, { useState } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Store,
  ShoppingBag,
  User as UserIcon,
  LogOut,
  PlusCircle,
  ClipboardList,
  Layers,
  Menu,
  X,
  ArrowUpRight,
} from 'lucide-react';
import { Logo } from './Logo';
import { useStore } from '../context/StoreContext';

interface AppShellProps {
  children: React.ReactNode;
  pageTitle?: string;
  pageSubtitle?: string;
  headerAction?: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  children,
  pageTitle,
  pageSubtitle,
  headerAction,
}) => {
  const { currentUser, logout, orders } = useStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  if (!currentUser) return null;

  const isSeller = currentUser.role === 'seller';

  const pendingBadgeCount = isSeller
    ? orders.filter((o) => o.sellerId === currentUser.id && o.status === 'pending').length
    : orders.filter((o) => o.buyerId === currentUser.id && o.status === 'pending').length;

  const navItems = isSeller
    ? [
        { to: '/seller/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/seller/listings', label: 'My Listings', icon: Layers },
        { to: '/seller/listings/new', label: 'Add Flowers', icon: PlusCircle },
        {
          to: '/seller/orders',
          label: 'Orders',
          icon: ClipboardList,
          badge: pendingBadgeCount > 0 ? pendingBadgeCount : undefined,
        },
        { to: '/seller/profile', label: 'Profile', icon: UserIcon },
      ]
    : [
        { to: '/buyer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { to: '/buyer/marketplace', label: 'Explore Flowers', icon: Store },
        {
          to: '/buyer/orders',
          label: 'My Orders',
          icon: ShoppingBag,
          badge: pendingBadgeCount > 0 ? pendingBadgeCount : undefined,
        },
        { to: '/buyer/profile', label: 'Profile', icon: UserIcon },
      ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const displayName =
    isSeller && currentUser.businessName ? currentUser.businessName : currentUser.name;

  const sidebarContent = (
    <div className="flex h-full flex-col bg-forest-900 text-ivory-100">
      <div className="flex h-[72px] items-center justify-between border-b border-forest-700/70 px-5">
        <Logo variant="light" to="/" size="sm" />
        <button
          type="button"
          onClick={() => setSidebarOpen(false)}
          className="rounded-lg p-1.5 text-sage-200 hover:bg-forest-800 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-4 pt-5 pb-3">
        <div className="rounded-xl border border-forest-700/80 bg-forest-800/70 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full bg-sage-200/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sage-200">
              {isSeller ? 'Seller Account' : 'Buyer Account'}
            </span>
          </div>
          <p className="mt-2 truncate font-serif text-base font-medium text-ivory-50">
            {displayName}
          </p>
          <p className="truncate text-xs text-sage-300">{currentUser.location}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-2" aria-label="Workspace navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/seller/listings'}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-ivory-50 text-forest-900 shadow-sm'
                    : 'text-sage-100/90 hover:bg-forest-800 hover:text-white'
                }`
              }
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4.5 w-4.5 shrink-0" />
                {item.label}
              </span>
              {item.badge !== undefined && (
                <span className="inline-flex min-w-[20px] items-center justify-center rounded-full bg-petal-400 px-1.5 py-0.5 text-[11px] font-semibold text-white tabular">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-forest-700/70 p-3 space-y-1">
        {isSeller && (
          <Link
            to="/marketplace"
            onClick={() => setSidebarOpen(false)}
            className="flex items-center justify-between rounded-lg px-3.5 py-2 text-xs font-medium text-sage-200 hover:bg-forest-800 hover:text-white transition-colors"
          >
            <span>Public Marketplace</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        )}
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium text-sage-200 hover:bg-forest-800 hover:text-white transition-colors"
        >
          <LogOut className="h-4.5 w-4.5" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ivory-100 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:fixed lg:inset-y-0 lg:left-0 lg:z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-forest-950/50 backdrop-blur-[1px]"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] h-full shadow-elevated">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0 pb-20 lg:pb-0">
        <header className="sticky top-0 z-20 flex h-16 lg:h-[72px] items-center justify-between gap-3 border-b border-ivory-300/80 bg-ivory-50/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg text-forest-800 hover:bg-sage-100 shrink-0"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              {pageTitle && (
                <h1 className="truncate font-serif text-lg sm:text-2xl font-semibold text-charcoal-900 leading-tight">
                  {pageTitle}
                </h1>
              )}
              {pageSubtitle && (
                <p className="hidden sm:block truncate text-xs text-charcoal-500 mt-0.5">
                  {pageSubtitle}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">{headerAction}</div>
        </header>

        <main className="flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-8 max-w-7xl w-full mx-auto">
          {children}
        </main>

        <footer className="border-t border-ivory-300/70 px-4 py-4 text-xs text-charcoal-400 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-1">
            <span>FLORÉN Floriculture Marketplace · Prototype</span>
            <span>Demonstration listings and prices — not real market quotations.</span>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile quick navigation"
        className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t border-ivory-300/90 bg-white/95 backdrop-blur-md pb-safe"
      >
        <div
          className={`grid ${isSeller ? 'grid-cols-5' : 'grid-cols-4'} h-16 max-w-lg mx-auto`}
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const shortLabel =
              item.label === 'Explore Flowers'
                ? 'Explore'
                : item.label === 'My Listings'
                ? 'Listings'
                : item.label === 'Add Flowers'
                ? 'Add'
                : item.label === 'My Orders'
                ? 'Orders'
                : item.label;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/seller/listings'}
                className={({ isActive }) =>
                  `relative flex flex-col items-center justify-center gap-1 px-1 text-[10px] font-medium transition-colors ${
                    isActive
                      ? 'text-forest-800'
                      : 'text-charcoal-400 hover:text-forest-700'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative">
                      <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.25]' : 'stroke-[1.75]'}`} />
                      {item.badge !== undefined && (
                        <span className="absolute -right-2 -top-1.5 inline-flex min-w-[16px] items-center justify-center rounded-full bg-petal-500 px-1 text-[9px] font-semibold leading-4 text-white tabular">
                          {item.badge}
                        </span>
                      )}
                    </span>
                    <span className="truncate max-w-full">{shortLabel}</span>
                    {isActive && (
                      <span className="absolute top-0 inset-x-4 h-0.5 rounded-full bg-forest-800" />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
