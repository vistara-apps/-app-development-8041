import { useState } from 'react';
import { Award, Trophy, Target, Gift, Star, Zap } from 'lucide-react';
import Card from './Card';
import Button from './Button';

export default function Rewards({ user, onClaimReward }) {
  const [activeTab, setActiveTab] = useState('overview');

  const achievements = [
    { id: 1, name: 'First Pickup', description: 'Complete your first pickup', points: 50, completed: true, icon: '🎯' },
    { id: 2, name: 'Eco Warrior', description: 'Recycle 100 items', points: 200, completed: true, icon: '♻️' },
    { id: 3, name: 'Market Seller', description: 'Make your first sale', points: 100, completed: false, icon: '💰' },
    { id: 4, name: 'Community Champion', description: 'Refer 5 friends', points: 300, completed: false, icon: '👥' },
    { id: 5, name: 'Streak Master', description: '30-day recycling streak', points: 500, completed: false, icon: '🔥' }
  ];

  const challenges = [
    { 
      id: 1, 
      name: 'Weekly Challenge', 
      description: 'Recycle 20 items this week', 
      progress: 12, 
      target: 20, 
      reward: 150, 
      timeLeft: '3 days',
      icon: '📅'
    },
    { 
      id: 2, 
      name: 'Monthly Goal', 
      description: 'Earn $50 from marketplace sales', 
      progress: 32, 
      target: 50, 
      reward: 300, 
      timeLeft: '12 days',
      icon: '🎯'
    },
    { 
      id: 3, 
      name: 'Community Challenge', 
      description: 'Help reach 1000 community pickups', 
      progress: 847, 
      target: 1000, 
      reward: 500, 
      timeLeft: '7 days',
      icon: '🌍'
    }
  ];

  const rewards = [
    { id: 1, name: 'Coffee Shop Voucher', cost: 500, description: '$5 off at local coffee shops', icon: '☕' },
    { id: 2, name: 'Eco-Friendly Water Bottle', cost: 800, description: 'Sustainable steel water bottle', icon: '🍼' },
    { id: 3, name: 'Plant Starter Kit', cost: 1200, description: 'Everything you need to start a garden', icon: '🌱' },
    { id: 4, name: 'Grocery Store Credit', cost: 1000, description: '$10 credit at participating stores', icon: '🛒' },
    { id: 5, name: 'Bike Tune-Up Service', cost: 1500, description: 'Free bike maintenance service', icon: '🚲' }
  ];

  const leaderboard = [
    { rank: 1, name: 'EcoChampion', points: 2847, avatar: '🏆' },
    { rank: 2, name: 'GreenGuru', points: 2156, avatar: '🥈' },
    { rank: 3, name: 'RecycleRanger', points: 1943, avatar: '🥉' },
    { rank: 4, name: 'You', points: user.points, avatar: '👤', isUser: true },
    { rank: 5, name: 'EcoWarrior', points: 1654, avatar: '💚' }
  ];

  const handleClaimReward = (reward) => {
    if (user.points >= reward.cost) {
      onClaimReward(reward);
    }
  };

  return (
    <div className="py-6 space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-textPrimary mb-2">Rewards & Achievements</h2>
        <p className="text-textSecondary">Track your progress and claim rewards</p>
      </div>

      {/* Points Balance */}
      <Card className="text-center bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Star className="w-8 h-8 text-primary" />
          <div className="text-3xl font-bold text-primary">{user.points}</div>
        </div>
        <div className="text-textSecondary">Available Points</div>
      </Card>

      {/* Tab Navigation */}
      <div className="flex bg-gray-100 rounded-lg p-1 overflow-x-auto">
        {[
          { id: 'overview', label: 'Overview', icon: Award },
          { id: 'challenges', label: 'Challenges', icon: Target },
          { id: 'rewards', label: 'Shop', icon: Gift },
          { id: 'leaderboard', label: 'Leaderboard', icon: Trophy }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-0 py-3 px-2 rounded-md font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-surface text-primary shadow-sm'
                  : 'text-textSecondary hover:text-textPrimary'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <Card>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-primary" />
              Recent Achievements
            </h3>
            <div className="space-y-3">
              {achievements.slice(0, 3).map((achievement) => (
                <div
                  key={achievement.id}
                  className={`p-4 rounded-lg border-2 ${
                    achievement.completed
                      ? 'border-green-200 bg-green-50'
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{achievement.icon}</span>
                    <div className="flex-1">
                      <div className={`font-medium ${
                        achievement.completed ? 'text-green-800' : 'text-textPrimary'
                      }`}>
                        {achievement.name}
                      </div>
                      <div className="text-sm text-textSecondary">{achievement.description}</div>
                    </div>
                    <div className={`text-sm font-semibold ${
                      achievement.completed ? 'text-green-600' : 'text-primary'
                    }`}>
                      +{achievement.points} pts
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              Active Challenges
            </h3>
            <div className="space-y-4">
              {challenges.slice(0, 2).map((challenge) => (
                <div key={challenge.id} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{challenge.icon}</span>
                      <div className="font-medium text-textPrimary">{challenge.name}</div>
                    </div>
                    <div className="text-sm text-textSecondary">{challenge.timeLeft}</div>
                  </div>
                  
                  <div className="mb-2">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-textSecondary">{challenge.description}</span>
                      <span className="text-textPrimary font-medium">
                        {challenge.progress}/{challenge.target}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="text-sm text-primary font-semibold">
                    Reward: {challenge.reward} points
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Challenges Tab */}
      {activeTab === 'challenges' && (
        <div className="space-y-4">
          {challenges.map((challenge) => (
            <Card key={challenge.id}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{challenge.icon}</span>
                  <div>
                    <div className="font-semibold text-textPrimary">{challenge.name}</div>
                    <div className="text-sm text-textSecondary">{challenge.description}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-textSecondary">{challenge.timeLeft} left</div>
                  <div className="text-sm font-semibold text-primary">{challenge.reward} pts</div>
                </div>
              </div>
              
              <div className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-textSecondary">Progress</span>
                  <span className="text-textPrimary font-medium">
                    {challenge.progress}/{challenge.target}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-primary h-3 rounded-full transition-all duration-300"
                    style={{ width: `${(challenge.progress / challenge.target) * 100}%` }}
                  />
                </div>
              </div>
              
              <div className="text-center">
                <span className="text-lg font-bold text-primary">
                  {Math.round((challenge.progress / challenge.target) * 100)}% Complete
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Rewards Shop Tab */}
      {activeTab === 'rewards' && (
        <div className="space-y-4">
          {rewards.map((reward) => (
            <Card key={reward.id}>
              <div className="flex items-center gap-4">
                <span className="text-3xl">{reward.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-textPrimary">{reward.name}</h3>
                  <p className="text-sm text-textSecondary mb-2">{reward.description}</p>
                  <div className="text-lg font-bold text-primary">{reward.cost} points</div>
                </div>
                <Button
                  size="sm"
                  disabled={user.points < reward.cost}
                  onClick={() => handleClaimReward(reward)}
                  variant={user.points >= reward.cost ? 'primary' : 'secondary'}
                >
                  {user.points >= reward.cost ? 'Claim' : 'Need More'}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Leaderboard Tab */}
      {activeTab === 'leaderboard' && (
        <div className="space-y-4">
          <Card>
            <h3 className="text-lg font-semibold mb-4 text-center">Community Leaderboard</h3>
            <div className="space-y-3">
              {leaderboard.map((player) => (
                <div
                  key={player.rank}
                  className={`flex items-center gap-4 p-3 rounded-lg ${
                    player.isUser ? 'bg-primary/5 border border-primary/20' : 'bg-gray-50'
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-bold text-primary">#{player.rank}</span>
                  </div>
                  <span className="text-xl">{player.avatar}</span>
                  <div className="flex-1">
                    <div className={`font-medium ${
                      player.isUser ? 'text-primary' : 'text-textPrimary'
                    }`}>
                      {player.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary">{player.points.toLocaleString()}</div>
                    <div className="text-xs text-textSecondary">points</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}