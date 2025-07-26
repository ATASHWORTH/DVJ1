import { useState } from "react";

interface NavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export default function Navigation({ currentView, onViewChange }: NavigationProps) {
  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const navItems = [
    { id: 'today', label: 'Today', icon: 'fas fa-edit' },
    { id: 'calendar', label: 'Calendar', icon: 'fas fa-calendar' },
    { id: 'search', label: 'Search', icon: 'fas fa-search' },
    { id: 'settings', label: '', icon: 'fas fa-cog' }
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-ios-dark">Virtue Journal</h1>
            <span className="text-sm text-ios-gray bg-ios-light-gray px-2 py-1 rounded-full">
              Today, {getCurrentDate()}
            </span>
          </div>
          <nav className="flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-btn ${currentView === item.id ? 'active' : ''}`}
                onClick={() => onViewChange(item.id)}
                data-testid={`nav-${item.id}`}
              >
                <i className={`${item.icon} ${item.label ? 'mr-2' : ''}`}></i>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
