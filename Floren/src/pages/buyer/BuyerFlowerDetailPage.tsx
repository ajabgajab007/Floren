import React from 'react';
import { AppShell } from '../../components/AppShell';
import { FlowerDetailView } from '../../components/FlowerDetailView';

export const BuyerFlowerDetailPage: React.FC = () => {
  return (
    <AppShell
      pageTitle="Flower Details"
      pageSubtitle="Review lot specifications, seller details, and submit an order request."
    >
      <FlowerDetailView backPath="/buyer/marketplace" backLabel="Back to Explore Flowers" />
    </AppShell>
  );
};
