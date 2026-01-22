import { Link, useNavigate } from 'react-router-dom';
import { Search, Sword, Menu } from 'lucide-react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function Navbar() {
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setSearchExpanded(false);
    }
  };

  return (
    <nav className="sticky top-0 z-40 w-full border-b bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <Sword className="h-6 w-6 text-orange-400 group-hover:text-orange-300 transition-colors" />
            <span className="text-xl font-bold bg-gradient-to-r from-orange-400 to-purple-400 bg-clip-text text-transparent">
              GameVault
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Home
            </Link>
            <Link
              to="/search"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Database
            </Link>
            <Link
              to="/profile/DragonSlayer_Pro"
              className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
            >
              Profile
            </Link>
          </div>

          {/* Search Bar */}
          <div className="flex items-center space-x-2">
            <form
              onSubmit={handleSearch}
              className={`transition-all duration-300 ${
                searchExpanded ? 'w-64' : 'w-10'
              }`}
            >
              <div className="relative">
                <Input
                  type="search"
                  placeholder="Search equipment..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchExpanded(true)}
                  onBlur={() => {
                    if (!searchQuery) setSearchExpanded(false);
                  }}
                  className={`transition-all duration-300 bg-slate-800 border-slate-700 text-white placeholder:text-gray-400 ${
                    searchExpanded ? 'opacity-100 pr-10' : 'opacity-0 w-0'
                  }`}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => setSearchExpanded(!searchExpanded)}
                  className="absolute right-0 top-0 text-gray-400 hover:text-white"
                >
                  <Search className="h-5 w-5" />
                </Button>
              </div>
            </form>

            {/* Mobile Menu Button */}
            <Button variant="ghost" size="icon" className="md:hidden text-gray-300">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
