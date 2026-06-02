import { Home, Search, TrendingUp, User, Layers } from 'lucide-react';

type UserRole = 'normal' | 'developer';

interface BottomNavProps {
  userRole: UserRole;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function BottomNav({ userRole, currentPage, onNavigate }: BottomNavProps) {
  const normalUserNav = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'growth', label: 'Growth', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const developerNav = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'studio', label: 'Studio', icon: Layers },
    { id: 'growth', label: 'Growth', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const navItems = userRole === 'developer' ? developerNav : normalUserNav;

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-[#E5E5E0] bg-white pb-safe">
      <div className="flex items-center justify-around h-16 max-w-md mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center justify-center gap-1 min-w-0 flex-1 px-1"
              data-permission={item.id === 'studio' ? 'developer-only' : 'all'}
            >
              <Icon
                className={`w-5 h-5 transition-colors ${
                  isActive ? 'stroke-[#111111]' : 'stroke-[#A1A1AA]'
                }`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span
                className={`text-[10px] transition-colors truncate ${
                  isActive ? 'text-[#111111] font-medium' : 'text-[#A1A1AA]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
