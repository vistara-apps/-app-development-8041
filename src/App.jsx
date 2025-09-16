import { useState } from 'react';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import PickupScheduler from './components/PickupScheduler';
import Marketplace from './components/Marketplace';
import Rewards from './components/Rewards';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState({
    userId: 'user123',
    name: 'EcoUser',
    points: 1847,
    earnings: 127.50,
    pickupHistory: [],
    marketplaceListings: []
  });

  const handleSchedulePickup = (pickup) => {
    // Add points for scheduling pickup
    const pointsEarned = pickup.items.length * 10;
    setUser(prev => ({
      ...prev,
      points: prev.points + pointsEarned,
      pickupHistory: [...prev.pickupHistory, pickup]
    }));
  };

  const handleCreateListing = (listing) => {
    setUser(prev => ({
      ...prev,
      marketplaceListings: [...prev.marketplaceListings, listing]
    }));
  };

  const handlePurchaseItem = (item) => {
    // Handle marketplace purchase
    console.log('Item purchased:', item);
  };

  const handleClaimReward = (reward) => {
    if (user.points >= reward.cost) {
      setUser(prev => ({
        ...prev,
        points: prev.points - reward.cost
      }));
      console.log('Reward claimed:', reward);
    }
  };

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            user={user} 
            onNavigate={setActiveTab}
          />
        );
      case 'pickup':
        return (
          <PickupScheduler 
            onSchedulePickup={handleSchedulePickup}
          />
        );
      case 'marketplace':
        return (
          <Marketplace 
            user={user}
            onCreateListing={handleCreateListing}
            onPurchaseItem={handlePurchaseItem}
          />
        );
      case 'rewards':
        return (
          <Rewards 
            user={user}
            onClaimReward={handleClaimReward}
          />
        );
      default:
        return (
          <Dashboard 
            user={user} 
            onNavigate={setActiveTab}
          />
        );
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderActiveTab()}
    </AppShell>
  );
}