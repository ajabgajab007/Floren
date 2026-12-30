import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { Logo } from './Logo';
import { useStore } from '../context/StoreContext';

export const PublicNavbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentUser, logout } = useStore();
  const navigate = useNavigate();

  const dashboardPath =
    currentUser?.role === 'seller' ? '/seller/dashboard' : '/buyer/dashboard';

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-forest-800' : 'text-charcoal-500 hover:text-forest-800'
    }`;

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ivory-300/80 bg-ivory-50/92 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo to="/" />

        <nav className="hidden md:flex items-center gap-8" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/marketplace" className={navLinkClass}>
            Explore Flowers
          </NavLink>
          <a
            href="#/#about-us"
            onClick={(e) => {
              e.preventDefault();
              if (window.location.hash !== '#/' && window.location.hash !== '') {
                navigate('/');
                setTimeout(() => {
                  document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' });
                }, 120);
              } else {
                document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="text-sm font-medium text-charcoal-500 hover:text-forest-800 transition-colors"
          >
            About Us
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {currentUser ? (
            <>
              <Link to={dashboardPath} className="btn-secondary py-2 px-4">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-charcoal-500 hover:bg-ivory-200 hover:text-charcoal-900 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-forest-800 hover:text-forest-600 transition-colors"
              >
                Login
              </Link>
              <Link to="/register" className="btn-primary py-2.5 px-5">
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg text-forest-800 hover:bg-sage-100 transition-colors"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-ivory-300 bg-ivory-50 md:hidden animate-fade-in">
          <div className="flex flex-col space-y-1 px-4 py-4">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal-900 hover:bg-sage-100"
            >
              Home
            </Link>
            <Link
              to="/marketplace"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal-900 hover:bg-sage-100"
            >
              Explore Flowers
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate('/');
                setTimeout(() => {
                  document.getElementById('about-us')?.scrollIntoView({ behavior: 'smooth' });
                }, 120);
              }}
              className="text-left rounded-lg px-3 py-2.5 text-sm font-medium text-charcoal-900 hover:bg-sage-100"
            >
              About Us
            </button>
            <div className="pt-3 mt-2 border-t border-ivory-300 flex flex-col gap-2">
              {currentUser ? (
                <>
                  <Link
                    to={dashboardPath}
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary w-full"
                  >
                    <LayoutDashboard className="h-4 w-4" />
                    Go to Dashboard
                  </Link>
                  <button type="button" onClick={handleLogout} className="btn-secondary w-full">
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn-secondary w-full"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary w-full"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
