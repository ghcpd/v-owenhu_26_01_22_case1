import * as React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { searchEquipment, SearchFilters } from '../../data/api';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { RarityBadge } from '../../components/RarityBadge';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { equipmentItems } from '../../data/items';

const useQueryParam = (name: string): string => {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  return params.get(name) ?? '';
};

const rarityOptions = ['Common', 'Rare', 'Epic', 'Legendary'] as const;
const elements = ['Fire', 'Ice', 'Arcane', 'Tech', 'Void', 'Nature'];
const classes = ['Assassin', 'Vanguard', 'Mage', 'Engineer', 'Recon', 'Guardian'];

const highlight = (text: string, keyword: string): React.ReactNode => {
  if (!keyword) return text;
  const parts = text.split(new RegExp(`(${keyword})`, 'gi'));
  return parts.map((part, idx) => (
    <span key={idx} className={part.toLowerCase() === keyword.toLowerCase() ? 'bg-vault-accent/40' : ''}>
      {part}
    </span>
  ));
};

export const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const keywordParam = useQueryParam('q');
  const [keyword, setKeyword] = React.useState(keywordParam);
  const [filters, setFilters] = React.useState<SearchFilters>({ sort: 'stats' });

  const { data: results } = useQuery({
    queryKey: ['search', keyword, filters],
    queryFn: () => searchEquipment(keyword, filters),
  });

  const suggestionList = React.useMemo(
    () => equipmentItems.filter((i) => i.name.toLowerCase().includes(keyword.toLowerCase())).slice(0, 4),
    [keyword],
  );

  const onSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    navigate(`/search?q=${encodeURIComponent(keyword)}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3">
        <p className="text-xs uppercase tracking-wide text-gray-500">Search & Filter</p>
        <form onSubmit={onSubmit} className="relative">
          <Input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Find gear, builds, elements..." />
          {keyword && suggestionList.length > 0 && (
            <div className="absolute z-10 mt-2 w-full rounded-xl bg-vault-panel p-3 shadow-xl">
              {suggestionList.map((item) => (
                <button key={item.id} type="button" className="flex w-full justify-between rounded-lg px-3 py-2 text-sm hover:bg-white/5" onMouseDown={() => navigate(`/equipment/${item.id}`)}>
                  <span>{highlight(item.name, keyword)}</span>
                  <span className="text-xs text-gray-500">Lvl {item.levelRequirement}</span>
                </button>
              ))}
            </div>
          )}
        </form>
        <div className="grid gap-3 rounded-xl bg-white/5 p-3 md:grid-cols-4">
          <div className="space-y-2 text-sm">
            <div className="text-xs uppercase text-gray-500">Rarity</div>
            <div className="flex flex-wrap gap-2">
              {rarityOptions.map((rarity) => (
                <button
                  key={rarity}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, rarity: prev.rarity === rarity ? undefined : rarity }))}
                  className={`rounded-full px-3 py-1 text-xs ${filters.rarity === rarity ? 'bg-vault-accent text-white' : 'bg-white/10 text-gray-200'}`}
                >
                  {rarity}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="text-xs uppercase text-gray-500">Element</div>
            <div className="flex flex-wrap gap-2">
              {elements.map((el) => (
                <button
                  key={el}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, element: prev.element === el ? undefined : el }))}
                  className={`rounded-full px-3 py-1 text-xs ${filters.element === el ? 'bg-vault-accent text-white' : 'bg-white/10 text-gray-200'}`}
                >
                  {el}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-2 text-sm">
            <div className="text-xs uppercase text-gray-500">Min Level</div>
            <Input
              type="number"
              min={0}
              value={filters.minLevel ?? ''}
              onChange={(e) => setFilters((prev) => ({ ...prev, minLevel: Number(e.target.value) || undefined }))}
              placeholder="30"
            />
          </div>
          <div className="space-y-2 text-sm">
            <div className="text-xs uppercase text-gray-500">Class</div>
            <div className="flex flex-wrap gap-2">
              {classes.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilters((prev) => ({ ...prev, clazz: prev.clazz === c ? undefined : c }))}
                  className={`rounded-full px-3 py-1 text-xs ${filters.clazz === c ? 'bg-vault-accent text-white' : 'bg-white/10 text-gray-200'}`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-4 flex items-center gap-2 text-sm text-gray-400">
            Sort:
            <Button variant={filters.sort === 'stats' ? 'primary' : 'ghost'} size="sm" onClick={() => setFilters((prev) => ({ ...prev, sort: 'stats' }))}>
              Highest Stats
            </Button>
            <Button variant={filters.sort === 'recent' ? 'primary' : 'ghost'} size="sm" onClick={() => setFilters((prev) => ({ ...prev, sort: 'recent' }))}>
              Most Recent
            </Button>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {results?.map((item) => (
          <Card key={item.id} className="flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <img src={`${item.thumbnail}&sat=-30`} className="h-16 w-16 rounded-lg object-cover" alt={item.name} />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-lg text-white">{highlight(item.name, keyword)}</span>
                  <RarityBadge rarity={item.rarity} />
                </div>
                <div className="text-sm text-gray-400">{highlight(item.description, keyword)}</div>
                <div className="flex flex-wrap gap-2 text-xs text-gray-500">
                  <Badge tone="info">{item.element}</Badge>
                  <Badge tone="warning">Lvl {item.levelRequirement}</Badge>
                  <Badge tone="neutral">{item.type}</Badge>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="text-xs text-gray-400">{item.reviews.length} reviews · {item.builds.length} builds</span>
              <Button variant="primary" size="sm" onClick={() => navigate(`/equipment/${item.id}`)}>
                View
              </Button>
            </div>
          </Card>
        ))}
        {results && results.length === 0 && <div className="text-sm text-gray-400">No matches. Adjust filters.</div>}
      </div>
    </div>
  );
};
