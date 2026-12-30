import React from 'react';
import { PublicNavbar } from '../components/PublicNavbar';
import { Footer } from '../components/Footer';
import { MarketplaceView } from '../components/MarketplaceView';
import { useStore } from '../context/StoreContext';

export const PublicMarketplacePage: React.FC = () => {
  const { currentUser } = useStore();
  const detailBasePath =
    currentUser?.role === 'buyer' ? '/buyer/flowers' : '/flowers';

  return (
    <div className="min-h-screen flex flex-col bg-ivory-100">
      <PublicNavbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <MarketplaceView detailBasePath={detailBasePath} showHeading />
      </main>
      <Footer />
    </div>
  );
};
