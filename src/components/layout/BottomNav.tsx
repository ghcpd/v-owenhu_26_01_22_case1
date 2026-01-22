/**
 * BottomNav component - Mobile bottom navigation bar
 * Visible only on screens smaller than 768px
 */

import { Link, useLocation } from 'react-router-dom';
import { Home, Database, Search, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  icon: React.ReactNode;
  path: string;
  matchPaths?: string[];
}

const navItems: NavItem[] = [
  {
    label: 'Home',
    icon: <Home size={20} />,
    path: '/',
    matchPaths: ['/'],
  },
  {
    label: 'Database',
    icon: <Database size={20} />,
    path: '/search',
    matchPaths: ['/search', '/equipment'],
  },
  {
    label: 'Search',
    icon: <Search size={20} />,
    path: '/search?focus=true',
  },
  {
    label: 'Profile',
    icon: <User size={20} />,
    path: '/profile/dragonslayer99',
    matchPaths: ['/profile'],
  },
];

export function BottomNav() {
  const location = useLocation();

  // Check if current path matches nav item
  const isActive = (item: NavItem): boolean => {
    if (item.matchPaths) {
      return item.matchPaths.some((path) => {
        if (path === '/') {
          return location.pathname === '/';
        }
        return location.pathname.startsWith(path);
      });
    }
    return location.pathname === item.path;
  };

  return (
    <nav className="mobile-bottom-nav md:hidden bg-background/95 backdrop-blur border-t border-border">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const active = isActive(item);
          return (
            <Link
              key={item.label}
              to={item.path}
              className={cn(
                'flex flex-col items-center justify-center gap-1 px-4 py-2 transition-colors',
                active
                  ? 'text-gaming-accent'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              <div
                className={cn(
                  'p-1 rounded-lg transition-colors',
                  active && 'bg-gaming-accent/20'
                )}
              >
                {item.icon}
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
