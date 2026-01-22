import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RarityBadge } from '@/components/shared/RarityBadge';
import { Badge } from '@/components/ui/badge';
import { mockEquipment } from '@/data/mockData';
import { Equipment, Rarity, Element, EquipmentType } from '@/types';
import { highlightKeywords, getRarityGlow } from '@/lib/formatters';
import { cn } from '@/lib/utils';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filtersOpen, setFiltersOpen] = useState(false);
  
  // Filters
  const [selectedRarity, setSelectedRarity] = useState<Rarity | 'all'>('all');
  const [selectedElement, setSelectedElement] = useState<Element | 'all'>('all');
  const [selectedType, setSelectedType] = useState<EquipmentType | 'all'>('all');
  const [minLevel, setMinLevel] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'stats' | 'recent'>('stats');

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setSearchParams({ q: searchQuery });
    }
  };

  // Filter and search logic
  const getFilteredResults = (): Equipment[] => {
    let results = [...mockEquipment];

    // Text search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      results = results.filter(
        (eq) =>
          eq.name.toLowerCase().includes(query) ||
          eq.description.toLowerCase().includes(query) ||
          eq.type.toLowerCase().includes(query) ||
          eq.element.toLowerCase().includes(query)
      );
    }

    // Rarity filter
    if (selectedRarity !== 'all') {
      results = results.filter((eq) => eq.rarity === selectedRarity);
    }

    // Element filter
    if (selectedElement !== 'all') {
      results = results.filter((eq) => eq.element === selectedElement);
    }

    // Type filter
    if (selectedType !== 'all') {
      results = results.filter((eq) => eq.type === selectedType);
    }

    // Level filter
    if (minLevel > 0) {
      results = results.filter((eq) => eq.levelRequirement >= minLevel);
    }

    // Sorting
    if (sortBy === 'stats') {
      results.sort((a, b) => {
        const aTotal = Object.values(a.stats).reduce((sum, val) => sum + (val || 0), 0);
        const bTotal = Object.values(b.stats).reduce((sum, val) => sum + (val || 0), 0);
        return bTotal - aTotal;
      });
    } else {
      results.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    return results;
  };

  const filteredResults = getFilteredResults();
  const activeFilterCount = 
    (selectedRarity !== 'all' ? 1 : 0) +
    (selectedElement !== 'all' ? 1 : 0) +
    (selectedType !== 'all' ? 1 : 0) +
    (minLevel > 0 ? 1 : 0);

  const clearFilters = () => {
    setSelectedRarity('all');
    setSelectedElement('all');
    setSelectedType('all');
    setMinLevel(0);
  };

  const rarities: (Rarity | 'all')[] = ['all', 'Common', 'Uncommon', 'Rare', 'Epic', 'Legendary', 'Mythic'];
  const elements: (Element | 'all')[] = ['all', 'Fire', 'Water', 'Earth', 'Wind', 'Lightning', 'Dark', 'Light', 'Neutral'];
  const types: (EquipmentType | 'all')[] = ['all', 'Weapon', 'Armor', 'Accessory', 'Consumable'];

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Search Header */}
      <div className="mb-8 space-y-4">
        <h1 className="text-3xl font-bold text-white">Equipment Database</h1>
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              type="search"
              placeholder="Search equipment by name, type, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-slate-900 border-slate-700 text-white"
            />
          </div>
          <Button type="submit" className="bg-orange-600 hover:bg-orange-700">
            Search
          </Button>
        </form>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-8">
        {/* Filters Sidebar */}
        <div className={cn(
          'space-y-6',
          'lg:block',
          filtersOpen ? 'block' : 'hidden'
        )}>
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white flex items-center">
                  <Filter className="mr-2 h-5 w-5" />
                  Filters
                  {activeFilterCount > 0 && (
                    <Badge className="ml-2 bg-orange-600">{activeFilterCount}</Badge>
                  )}
                </h2>
                {activeFilterCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-400">
                    <X className="h-4 w-4 mr-1" />
                    Clear
                  </Button>
                )}
              </div>

              {/* Rarity Filter */}
              <div>
                <h3 className="text-sm font-semibold text-gray-300 mb-3">By Rarity</h3>
                <div className="space-y-2">
                  {rarities.map((rarity) => (
                    <button
                      key={rarity}
                      onClick={() => setSelectedRarity(rarity)}
                      className={cn(
                        'w-full text-left px-3 py-2 rounded transition-colors',
                        selectedRarity === rarity
                          ? 'bg-orange-600 text-white'
                          : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                      )}
                    >
                      {rarity === 'all' ? 'All Rarities' : rarity}
                    </button>
                  ))}
                </div>
              </div>

              {/* Element Filter */}
              <div>
                <h3 className="text-sm font-semibold text-gray-300 mb-3">By Element</h3>
                <div className="space-y-2">
                  {elements.map((element) => (
                    <button
                      key={element}
                      onClick={() => setSelectedElement(element)}
                      className={cn(
                        'w-full text-left px-3 py-2 rounded transition-colors',
                        selectedElement === element
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                      )}
                    >
                      {element === 'all' ? 'All Elements' : element}
                    </button>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <h3 className="text-sm font-semibold text-gray-300 mb-3">By Type</h3>
                <div className="space-y-2">
                  {types.map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={cn(
                        'w-full text-left px-3 py-2 rounded transition-colors',
                        selectedType === type
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                      )}
                    >
                      {type === 'all' ? 'All Types' : type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Level Filter */}
              <div>
                <h3 className="text-sm font-semibold text-gray-300 mb-3">Min Level Requirement</h3>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={minLevel}
                  onChange={(e) => setMinLevel(parseInt(e.target.value) || 0)}
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        <div className="space-y-6">
          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="lg:hidden border-slate-700"
              >
                <Filter className="h-4 w-4 mr-2" />
                Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
              </Button>
              <p className="text-gray-400">
                {filteredResults.length} {filteredResults.length === 1 ? 'result' : 'results'}
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">Sort:</span>
              <Button
                variant={sortBy === 'stats' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSortBy('stats')}
                className={sortBy === 'stats' ? 'bg-orange-600' : ''}
              >
                Highest Stats
              </Button>
              <Button
                variant={sortBy === 'recent' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSortBy('recent')}
                className={sortBy === 'recent' ? 'bg-orange-600' : ''}
              >
                Most Recent
              </Button>
            </div>
          </div>

          {/* Results Grid */}
          {filteredResults.length > 0 ? (
            <div className="space-y-4">
              {filteredResults.map((equipment) => (
                <Link key={equipment.id} to={`/equipment/${equipment.id}`}>
                  <Card className={cn(
                    'group bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all cursor-pointer',
                    getRarityGlow(equipment.rarity)
                  )}>
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <img
                          src={equipment.image}
                          alt={equipment.name}
                          className="w-24 h-24 object-cover rounded"
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3
                                className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors"
                                dangerouslySetInnerHTML={{
                                  __html: highlightKeywords(equipment.name, searchQuery),
                                }}
                              />
                              <div className="flex flex-wrap gap-2 mt-2">
                                <RarityBadge rarity={equipment.rarity} />
                                <Badge className="bg-slate-800">{equipment.type}</Badge>
                                <Badge className="bg-slate-800">{equipment.element}</Badge>
                                <Badge className="bg-slate-800">Lvl {equipment.levelRequirement}+</Badge>
                              </div>
                            </div>
                          </div>
                          <p
                            className="text-gray-400 text-sm"
                            dangerouslySetInnerHTML={{
                              __html: highlightKeywords(equipment.description, searchQuery),
                            }}
                          />
                          <div className="flex flex-wrap gap-2 mt-2">
                            {Object.entries(equipment.stats).slice(0, 4).map(([key, value]) => (
                              value !== undefined && (
                                <div key={key} className="bg-slate-800 px-2 py-1 rounded text-xs">
                                  <span className="text-gray-400 capitalize">{key}: </span>
                                  <span className="text-orange-400 font-bold">{value}</span>
                                </div>
                              )
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card className="bg-slate-900/50 border-slate-800">
              <CardContent className="p-12 text-center">
                <Search className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">No results found</h3>
                <p className="text-gray-400 mb-4">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
                <Button onClick={clearFilters} variant="outline" className="border-slate-700">
                  Clear All Filters
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
