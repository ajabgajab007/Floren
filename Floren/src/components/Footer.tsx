import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-forest-900 text-ivory-100">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Logo variant="light" to="/" size="md" />
            <p className="max-w-sm text-sm leading-relaxed text-sage-200/90">
              A digital floriculture marketplace connecting flower growers, farms, and nurseries
              directly with wholesale buyers for transparent pricing and live availability.
            </p>
            <p className="text-xs text-sage-300/80 border-l-2 border-sage-500/60 pl-3">
              Prototype notice: Flower listings, quantities, and INR prices shown here are
              demonstration data, not live market quotations.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-sage-300">
              Platform
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory-100/85">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/marketplace" className="hover:text-white transition-colors">
                  Explore Flowers
                </Link>
              </li>
              <li>
                <Link to="/register?role=seller" className="hover:text-white transition-colors">
                  Sell Your Flowers
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Account Login
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-sage-300">
              About & Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-ivory-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-sage-300 shrink-0 mt-0.5" />
                <span>Floriculture Innovation Initiative, Karnataka & Tamil Nadu, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-sage-300 shrink-0" />
                <a href="mailto:hello@florenmarket.in" className="hover:text-white transition-colors">
                  hello@florenmarket.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-forest-700/70 pt-6 text-xs text-sage-300/80 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} FLORÉN Floriculture Marketplace. College Innovation Project Prototype.</p>
          <p>Direct trade across growers, nurseries & buyers.</p>
        </div>
      </div>
    </footer>
  );
};
