import { Search, Bell, User, ChevronDown } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-surface border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-2xl font-bold text-text">Dashboard Overview</h2>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary w-4 h-4" />
            <input
              data-name="header-search-input"
              data-description="Search across the ERP system"
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64"
            />
          </div>
          
          <button
            data-name="notifications-button"
            data-description="View notifications"
            className="relative p-2 text-textSecondary hover:text-text hover:bg-background rounded-lg transition-colors"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full"></span>
          </button>
          
          <div className="flex items-center space-x-3 pl-4 border-l border-border">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <div className="hidden md:block">
              <p className="text-sm font-medium text-text">John Doe</p>
              <p className="text-xs text-textSecondary">Administrator</p>
            </div>
            <ChevronDown className="w-4 h-4 text-textSecondary" />
          </div>
        </div>
      </div>
    </header>
  );
}
