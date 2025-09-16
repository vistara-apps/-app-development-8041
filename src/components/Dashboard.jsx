import { useState } from 'react';
import { TrendingUp, Calendar, DollarSign, Award, MapPin, Package } from 'lucide-react';
import Card from './Card';
import Button from './Button';

export default function Dashboard({ user, onNavigate }) {
  const [recentActivity] = useState([
    { id: 1, type: 'pickup', description: 'Plastic bottles pickup completed', points: 25, date: '2024-01-15' },
    { id: 2, type: 'sale', description: 'Aluminum cans sold', amount: 12.50, date: '2024-01-14' },
    { id: 3, type: 'reward', description: 'Weekly challenge completed', points: 100, date: '2024-01-13' }
  ]);

  return (
    <div className="py-6 space-y-6">
      {/* Welcome Section */}
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-textPrimary mb-2">
          Welcome back! 👋
        </h2>
        <p className="text-textSecondary">
          Turn your waste into rewards today
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-primary" />
          </div>
          <div className="text-2xl font-bold text-primary">{user.points}</div>
          <div className="text-sm text-textSecondary">Total Points</div>
        </Card>

        <Card className="text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <DollarSign className="w-6 h-6 text-yellow-600" />
          </div>
          <div className="text-2xl font-bold text-yellow-600">${user.earnings}</div>
          <div className="text-sm text-textSecondary">Total Earned</div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 gap-3">
          <Button
            onClick={() => onNavigate('pickup')}
            className="w-full flex items-center justify-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Schedule Pickup
          </Button>
          <Button
            variant="secondary"
            onClick={() => onNavigate('marketplace')}
            className="w-full flex items-center justify-center gap-2"
          >
            <Package className="w-5 h-5" />
            Browse Marketplace
          </Button>
        </div>
      </Card>

      {/* Recent Activity */}
      <Card>
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  activity.type === 'pickup' ? 'bg-blue-100' :
                  activity.type === 'sale' ? 'bg-green-100' : 'bg-purple-100'
                }`}>
                  {activity.type === 'pickup' && <MapPin className="w-4 h-4 text-blue-600" />}
                  {activity.type === 'sale' && <DollarSign className="w-4 h-4 text-green-600" />}
                  {activity.type === 'reward' && <Award className="w-4 h-4 text-purple-600" />}
                </div>
                <div>
                  <div className="text-sm font-medium text-textPrimary">{activity.description}</div>
                  <div className="text-xs text-textSecondary">{activity.date}</div>
                </div>
              </div>
              <div className="text-right">
                {activity.points && (
                  <div className="text-sm font-semibold text-primary">+{activity.points} pts</div>
                )}
                {activity.amount && (
                  <div className="text-sm font-semibold text-green-600">${activity.amount}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Environmental Impact */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <div className="text-center">
          <h3 className="text-lg font-semibold text-green-800 mb-2">Environmental Impact</h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-green-700">15.2kg</div>
              <div className="text-sm text-green-600">CO₂ Saved</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-700">47</div>
              <div className="text-sm text-blue-600">Items Recycled</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}