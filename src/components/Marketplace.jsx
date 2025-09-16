import { useState } from 'react';
import { Package, DollarSign, Plus, Eye, ShoppingCart, Star } from 'lucide-react';
import Card from './Card';
import Button from './Button';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function Marketplace({ user, onCreateListing, onPurchaseItem }) {
  const [activeTab, setActiveTab] = useState('buy');
  const [showCreateListing, setShowCreateListing] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const [listings] = useState([
    {
      id: 1,
      sellerId: 'user123',
      sellerName: 'EcoCollector',
      itemType: 'aluminum',
      quantity: '50 cans',
      price: 25.00,
      description: 'Clean aluminum cans, sorted and ready for pickup',
      rating: 4.8,
      location: 'Downtown Area',
      image: '🥫'
    },
    {
      id: 2,
      sellerId: 'user456',
      sellerName: 'GreenGatherer',
      itemType: 'plastic',
      quantity: '100 bottles',
      price: 15.00,
      description: 'PET plastic bottles, labels removed',
      rating: 4.9,
      location: 'Westside',
      image: '🍼'
    },
    {
      id: 3,
      sellerId: 'user789',
      sellerName: 'RecycleRanger',
      itemType: 'paper',
      quantity: '20 lbs',
      price: 8.00,
      description: 'Mixed paper and cardboard, clean condition',
      rating: 4.7,
      location: 'East Bay',
      image: '📦'
    }
  ]);

  const [newListing, setNewListing] = useState({
    itemType: '',
    quantity: '',
    price: '',
    description: ''
  });

  const handleCreateListing = () => {
    if (newListing.itemType && newListing.quantity && newListing.price && newListing.description) {
      const listing = {
        ...newListing,
        id: Date.now(),
        sellerId: user.userId,
        sellerName: user.name || 'You',
        rating: user.rating || 4.5,
        location: 'Your Area'
      };
      onCreateListing(listing);
      setNewListing({ itemType: '', quantity: '', price: '', description: '' });
      setShowCreateListing(false);
    }
  };

  const handlePurchase = async (listing) => {
    try {
      await createSession(`$${listing.price.toFixed(2)}`);
      setPaid(true);
      onPurchaseItem(listing);
      setTimeout(() => setPaid(false), 3000);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const itemTypes = [
    { id: 'plastic', name: 'Plastic Bottles', icon: '🍼' },
    { id: 'aluminum', name: 'Aluminum Cans', icon: '🥫' },
    { id: 'paper', name: 'Paper/Cardboard', icon: '📦' },
    { id: 'glass', name: 'Glass Bottles', icon: '🍾' },
    { id: 'electronics', name: 'Electronics', icon: '📱' }
  ];

  return (
    <div className="py-6 space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-textPrimary mb-2">Marketplace</h2>
        <p className="text-textSecondary">Buy and sell recyclable materials</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex bg-gray-100 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('buy')}
          className={`flex-1 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
            activeTab === 'buy'
              ? 'bg-surface text-primary shadow-sm'
              : 'text-textSecondary hover:text-textPrimary'
          }`}
        >
          <ShoppingCart className="w-4 h-4 inline mr-2" />
          Buy
        </button>
        <button
          onClick={() => setActiveTab('sell')}
          className={`flex-1 py-3 px-4 rounded-md font-medium transition-all duration-200 ${
            activeTab === 'sell'
              ? 'bg-surface text-primary shadow-sm'
              : 'text-textSecondary hover:text-textPrimary'
          }`}
        >
          <DollarSign className="w-4 h-4 inline mr-2" />
          Sell
        </button>
      </div>

      {activeTab === 'buy' && (
        <div className="space-y-4">
          {listings.map((listing) => (
            <Card key={listing.id} className="hover:shadow-md transition-all duration-200">
              <div className="flex items-start gap-4">
                <div className="text-4xl">{listing.image}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-textPrimary">{listing.quantity}</h3>
                      <p className="text-sm text-textSecondary">{listing.itemType}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-primary">${listing.price}</div>
                      <div className="text-xs text-textSecondary">{listing.location}</div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-textSecondary mb-3">{listing.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="text-sm font-medium text-textPrimary">{listing.sellerName}</div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500 fill-current" />
                        <span className="text-xs text-textSecondary">{listing.rating}</span>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      onClick={() => handlePurchase(listing)}
                      className="flex items-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      Buy Now
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'sell' && (
        <div className="space-y-6">
          {!showCreateListing ? (
            <Card className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-textPrimary mb-2">Sell Your Recyclables</h3>
              <p className="text-textSecondary mb-6">
                Turn your collected materials into cash by selling to local buyers
              </p>
              <Button
                onClick={() => setShowCreateListing(true)}
                className="flex items-center gap-2 mx-auto"
              >
                <Plus className="w-5 h-5" />
                Create Listing
              </Button>
            </Card>
          ) : (
            <Card>
              <h3 className="text-lg font-semibold mb-4">Create New Listing</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Item Type
                  </label>
                  <select
                    value={newListing.itemType}
                    onChange={(e) => setNewListing({...newListing, itemType: e.target.value})}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="">Select item type</option>
                    {itemTypes.map((type) => (
                      <option key={type.id} value={type.id}>
                        {type.icon} {type.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Quantity
                  </label>
                  <input
                    type="text"
                    value={newListing.quantity}
                    onChange={(e) => setNewListing({...newListing, quantity: e.target.value})}
                    placeholder="e.g., 50 cans, 10 lbs, 25 bottles"
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    value={newListing.price}
                    onChange={(e) => setNewListing({...newListing, price: e.target.value})}
                    placeholder="0.00"
                    step="0.01"
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Description
                  </label>
                  <textarea
                    value={newListing.description}
                    onChange={(e) => setNewListing({...newListing, description: e.target.value})}
                    placeholder="Describe the condition and any special notes"
                    rows={3}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  />
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="secondary"
                    onClick={() => setShowCreateListing(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateListing}
                    disabled={!newListing.itemType || !newListing.quantity || !newListing.price || !newListing.description}
                    className="flex-1"
                  >
                    Create Listing
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Your Listings */}
          <Card>
            <h3 className="text-lg font-semibold mb-4">Your Active Listings</h3>
            <div className="text-center text-textSecondary py-8">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No active listings yet</p>
              <p className="text-sm">Create your first listing to start selling!</p>
            </div>
          </Card>
        </div>
      )}

      {paid && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="text-center max-w-sm">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <DollarSign className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-green-800 mb-2">Payment Successful!</h3>
            <p className="text-textSecondary">Your purchase has been completed.</p>
          </Card>
        </div>
      )}
    </div>
  );
}