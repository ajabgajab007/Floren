import React from 'react';
import { PublicNavbar } from '../components/PublicNavbar';
import { Footer } from '../components/Footer';
import { FlowerDetailView } from '../components/FlowerDetailView';

export const PublicFlowerDetailPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-ivory-100">
      <PublicNavbar />
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <FlowerDetailView backPath="/marketplace" backLabel="Back to Marketplace" />
      </main>
      <Footer />
    </div>
  );
};
