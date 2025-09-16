import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Recycle, Menu, User, Award } from 'lucide-react';

export default function AppShell({ children, activeTab, onTabChange }) {
  const tabs = [
    { id: 'dashboard', label: 'Home', icon: Recycle },
    { id: 'pickup', label: 'Pickup', icon: Menu },
    { id: 'marketplace', label: 'Market', icon: User },
    { id: 'rewards', label: 'Rewards', icon: Award },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Recycle className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-textPrimary">Trash2Cash</h1>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-100 px-4 py-2">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-around">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-all duration-200 ${
                    isActive 
                      ? 'bg-primary/10 text-primary' 
                      : 'text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}