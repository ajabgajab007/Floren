import React from 'react';
import { AppShell } from '../../components/AppShell';
import { MarketplaceView } from '../../components/MarketplaceView';

export const BuyerMarketplacePage: React.FC = () => {
  return (
    <AppShell
      pageTitle="Explore Flowers"
      pageSubtitle="Compare live wholesale availability and INR pricing across verified farms."
    >
      <MarketplaceView detailBasePath="/buyer/flowers" />
    </AppShell>
  );
};
