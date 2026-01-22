import * as React from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Flame, Home, Menu, Search, Sword, User } from 'lucide-react';
import { equipmentItems } from '../data/items';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { cn } from '../lib/utils';

const categories = ['All', 'Weapon', 'Armor', 'Accessory', 'Consumable'];

export const AppLayout: React.FC = () => {
  const [search, setSearch] = React.useState('');
  const [focused, setFocused] = React.useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const suggestions = React.useMemo(
    () =>
      equipmentItems
        .filter((item) => item.name.toLowerCase().includes(search.toLowerCase()) || item.description.toLowerCase().includes(search.toLowerCase()))
        .slice(0, 5),
    [search],
  );

  const onSubmit = (event: React.FormEvent): void => {
    event.preventDefault();
    navigate(`/search?q=${encodeURIComponent(search)}`);
  };

  const [category, setCategory] = React.useState('All');
  const topRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen text-gray-100">
      <div ref={topRef} />
      <header className="sticky top-0 z-40 border-b border-white/5 bg-vault-bg/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1100px] items-center gap-3 px-4 py-3">
          <button
            type="button"
            className="flex items-center gap-2 font-display text-xl text-white hover:text-vault-neon transition"
            onClick={() => navigate('/')}
            aria-label="Go to home"
          >
            <Sword className="h-6 w-6 text-vault-neon" />
            GameVault
          </button>
          <nav className="hidden items-center gap-2 md:flex">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={cn(
                  'rounded-full px-3 py-2 text-sm font-semibold transition',
                  category === cat ? 'bg-white/10 text-white shadow-inner' : 'text-gray-400 hover:text-white',
                )}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </nav>
          <form onSubmit={onSubmit} className={cn('relative ml-auto flex-1 transition-all md:max-w-md', focused ? 'md:max-w-lg' : '')}>
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setTimeout(() => setFocused(false), 120)}
              placeholder="Search equipment, builds..."
              className="pl-10"
            />
            <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-500" />
            {focused && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 mt-2 rounded-xl bg-vault-panel/95 p-3 shadow-xl">
                {suggestions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm hover:bg-white/5"
                    onMouseDown={() => navigate(`/equipment/${item.id}`)}
                  >
                    <span>{item.name}</span>
                    <span className="text-xs text-gray-500">Lvl {item.levelRequirement}</span>
                  </button>
                ))}
              </div>
            )}
          </form>
          <Button variant="ghost" size="icon" className="hidden md:inline-flex" onClick={() => navigate('/search')}>
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden md:inline-flex" onClick={() => navigate('/profile/NovaSmith')}>
            <User className="h-5 w-5" />
          </Button>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1100px] flex-col gap-6 px-4 py-6 md:flex-row md:gap-10">
        <div className="w-full md:w-[70%]">
          <Outlet context={{ category }} />
        </div>
        <aside className="hidden md:block md:w-[30%] space-y-4">
          <div className="glass rounded-xl border border-white/10 p-4 shadow-glow">
            <div className="mb-2 flex items-center gap-2 text-sm text-gray-400">
              <Menu className="h-4 w-4" /> Trending Tags
            </div>
            <div className="flex flex-wrap gap-2">
              {['void', 'fire', 'tech', 'tank', 'assassin', 'support'].map((tag) => (
                <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-gray-200">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="glass rounded-xl border border-white/10 p-4">
            <div className="mb-3 flex items-center gap-2 text-sm text-gray-400">
              <Flame className="h-4 w-4 text-amber-400" /> Hot Builds
            </div>
            <div className="space-y-3 text-sm text-gray-300">
              {equipmentItems.slice(0, 4).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="flex w-full flex-col rounded-lg bg-white/5 px-3 py-2 text-left hover:bg-white/10"
                  onClick={() => navigate(`/equipment/${item.id}`)}
                >
                  <span className="font-semibold text-white">{item.name}</span>
                  <span className="text-xs text-gray-500">{item.builds.length} builds · {item.reviews.length} reviews</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </main>

      <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-white/10 bg-vault-bg/95 p-2 md:hidden">
        {[
          { icon: <Home className="h-5 w-5" />, label: 'Home', path: '/' },
          { icon: <Sword className="h-5 w-5" />, label: 'Database', path: '/' },
          { icon: <Search className="h-5 w-5" />, label: 'Search', path: '/search' },
          { icon: <User className="h-5 w-5" />, label: 'Profile', path: '/profile/NovaSmith' },
        ].map((item) => (
          <button
            key={item.label}
            type="button"
            className={cn('flex flex-col items-center gap-1 rounded-lg px-3 py-1 text-xs', location.pathname === item.path ? 'text-vault-neon' : 'text-gray-400')}
            onClick={() => navigate(item.path)}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-24 right-6 hidden h-12 w-12 items-center justify-center rounded-full bg-vault-accent text-white shadow-glow transition hover:translate-y-[-2px] md:flex"
      >
        ↑
      </button>
    </div>
  );
};
