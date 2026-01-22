/**
 * Navbar component - Sticky top navigation with search and category menu
 * Responsive: full on desktop, simplified on mobile
 */

import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Menu,
  X,
  Sword,
  Shield,
  Sparkles,
  Package,
  User,
  Plus,
  ChevronDown,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { useSearchStore, useBuildCreatorStore } from '@/stores/useInventoryStore';
import { mockEquipment } from '@/data/mockData';

export function Navbar() {
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  
  const { query, setQuery, isSearchFocused, setSearchFocused, setSuggestions } = useSearchStore();
  const { open: openBuildCreator } = useBuildCreatorStore();

  // Handle search input changes
  const handleSearchChange = (value: string) => {
    setQuery(value);
    
    // Generate suggestions based on input
    if (value.trim()) {
      const filtered = mockEquipment
        .filter(
          (eq) =>
            eq.name.toLowerCase().includes(value.toLowerCase()) ||
            eq.type.toLowerCase().includes(value.toLowerCase()) ||
            eq.rarity.toLowerCase().includes(value.toLowerCase())
        )
        .slice(0, 5);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  // Handle search submission
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setSearchFocused(false);
    }
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setSearchFocused(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [setSearchFocused]);

  // Get current suggestions from store
  const { suggestions } = useSearchStore();

  const categories = [
    { label: 'Weapons', icon: <Sword size={16} />, path: '/search?type=Weapon' },
    { label: 'Armor', icon: <Shield size={16} />, path: '/search?type=Armor' },
    { label: 'Accessories', icon: <Sparkles size={16} />, path: '/search?type=Accessory' },
    { label: 'Consumables', icon: <Package size={16} />, path: '/search?type=Consumable' },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 rounded-lg bg-gaming-gradient flex items-center justify-center">
              <Sword size={18} className="text-white" />
            </div>
            <span className="font-bold text-lg hidden sm:block">
              Game<span className="text-gaming-accent">Vault</span>
            </span>
          </Link>

          {/* Category Menu - Desktop */}
          <div className="hidden md:block relative">
            <Button
              variant="ghost"
              className="flex items-center gap-2"
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            >
              <Menu size={16} />
              Categories
              <ChevronDown size={14} className={cn('transition-transform', isCategoryOpen && 'rotate-180')} />
            </Button>

            {isCategoryOpen && (
              <div className="absolute top-full left-0 mt-2 w-48 rounded-lg border bg-popover p-2 shadow-lg">
                {categories.map((cat) => (
                  <Link
                    key={cat.label}
                    to={cat.path}
                    className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-accent transition-colors"
                    onClick={() => setIsCategoryOpen(false)}
                  >
                    {cat.icon}
                    {cat.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Search Bar */}
          <div ref={searchRef} className="flex-1 max-w-md relative">
            <form onSubmit={handleSearchSubmit}>
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <Input
                  type="search"
                  placeholder="Search equipment, builds..."
                  value={query}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  className={cn(
                    'pl-10 pr-4 transition-all duration-200',
                    isSearchFocused && 'ring-2 ring-gaming-accent'
                  )}
                />
              </div>
            </form>

            {/* Search Suggestions Dropdown */}
            {isSearchFocused && suggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 rounded-lg border bg-popover shadow-lg overflow-hidden z-50">
                {suggestions.map((item) => (
                  <Link
                    key={item.id}
                    to={`/equipment/${item.id}`}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-accent transition-colors"
                    onClick={() => {
                      setSearchFocused(false);
                      setQuery('');
                      setSuggestions([]);
                    }}
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.name}
                      className="w-10 h-10 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{item.name}</p>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant={item.rarity.toLowerCase() as 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'}
                          className="text-[10px]"
                        >
                          {item.rarity}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{item.type}</span>
                      </div>
                    </div>
                  </Link>
                ))}
                <Link
                  to={`/search?q=${encodeURIComponent(query)}`}
                  className="block px-4 py-2 text-sm text-gaming-accent hover:bg-accent text-center border-t"
                  onClick={() => setSearchFocused(false)}
                >
                  See all results for "{query}"
                </Link>
              </div>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Create Build Button */}
            <Button
              variant="gaming"
              size="sm"
              className="hidden sm:flex items-center gap-2"
              onClick={openBuildCreator}
            >
              <Plus size={16} />
              <span className="hidden lg:inline">Create Build</span>
            </Button>

            {/* Profile Link */}
            <Link to="/profile/dragonslayer99">
              <Button variant="ghost" size="icon" className="hidden md:flex">
                <User size={20} />
              </Button>
            </Link>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-2">
            {categories.map((cat) => (
              <Link
                key={cat.label}
                to={cat.path}
                className="flex items-center gap-3 px-2 py-3 rounded-lg hover:bg-accent transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {cat.icon}
                {cat.label}
              </Link>
            ))}
            <div className="border-t pt-2 mt-2">
              <Button
                variant="gaming"
                className="w-full"
                onClick={() => {
                  setIsMenuOpen(false);
                  openBuildCreator();
                }}
              >
                <Plus size={16} className="mr-2" />
                Create Build
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
