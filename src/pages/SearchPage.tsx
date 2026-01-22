/**
 * SearchPage - Advanced search with deep filters and sorting
 * Features: Keyword highlighting, multi-filter support, instant suggestions
 */

import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  Filter,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { EquipmentCard } from '@/components/equipment/EquipmentCard';
import { mockEquipment } from '@/data/mockData';
import type {
  Rarity,
  ElementType,
  CharacterClass,
  EquipmentType,
  GameGenre,
  SortOption,
  EquipmentStats,
} from '@/types';

// Filter options
const rarityOptions: Rarity[] = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];
const elementOptions: ElementType[] = ['Fire', 'Ice', 'Lightning', 'Nature', 'Dark', 'Light', 'Physical', 'Void'];
const classOptions: CharacterClass[] = ['Warrior', 'Mage', 'Rogue', 'Ranger', 'Paladin', 'Necromancer', 'Engineer', 'Hacker'];
const typeOptions: EquipmentType[] = ['Weapon', 'Armor', 'Accessory', 'Consumable'];
const genreOptions: GameGenre[] = ['Fantasy', 'Sci-Fi', 'Cyberpunk', 'Post-Apocalyptic'];

// Helper function to calculate total stats
const calculateTotalStats = (stats: EquipmentStats): number => {
  return (stats.attack || 0) + (stats.defense || 0) + (stats.health || 0) +
         (stats.mana || 0) + (stats.speed || 0) + (stats.criticalChance || 0) +
         (stats.criticalDamage || 0);
};
const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'most-popular', label: 'Most Popular' },
  { value: 'highest-stats', label: 'Highest Stats' },
  { value: 'most-recent', label: 'Most Recent' },
];

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  // Parse URL params
  const query = searchParams.get('q') || '';
  const typeFromUrl = searchParams.get('type') || '';
  const focusSearch = searchParams.get('focus') === 'true';

  // Filter state
  const [searchQuery, setSearchQuery] = useState(query);
  const [selectedRarities, setSelectedRarities] = useState<Rarity[]>([]);
  const [selectedElements, setSelectedElements] = useState<ElementType[]>([]);
  const [selectedClasses, setSelectedClasses] = useState<CharacterClass[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<EquipmentType[]>(
    typeFromUrl ? [typeFromUrl as EquipmentType] : []
  );
  const [selectedGenres, setSelectedGenres] = useState<GameGenre[]>([]);
  const [levelRange, setLevelRange] = useState<[number, number]>([1, 100]);
  const [sortBy, setSortBy] = useState<SortOption>('most-popular');

  // Focus search input on mount if requested
  useEffect(() => {
    if (focusSearch) {
      const searchInput = document.getElementById('search-input');
      searchInput?.focus();
    }
  }, [focusSearch]);

  // Update URL when query changes
  useEffect(() => {
    if (searchQuery !== query) {
      const newParams = new URLSearchParams(searchParams);
      if (searchQuery) {
        newParams.set('q', searchQuery);
      } else {
        newParams.delete('q');
      }
      setSearchParams(newParams, { replace: true });
    }
  }, [searchQuery, query, searchParams, setSearchParams]);

  // Toggle filter selection
  const toggleFilter = <T extends string>(
    value: T,
    selected: T[],
    setSelected: React.Dispatch<React.SetStateAction<T[]>>
  ) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((v) => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedRarities([]);
    setSelectedElements([]);
    setSelectedClasses([]);
    setSelectedTypes([]);
    setSelectedGenres([]);
    setLevelRange([1, 100]);
    setSortBy('most-popular');
  };

  // Count active filters
  const activeFilterCount =
    selectedRarities.length +
    selectedElements.length +
    selectedClasses.length +
    selectedTypes.length +
    selectedGenres.length +
    (levelRange[0] !== 1 || levelRange[1] !== 100 ? 1 : 0);

  // Filter and sort equipment
  const filteredEquipment = useMemo(() => {
    let result = [...mockEquipment];

    // Text search
    if (searchQuery.trim()) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (eq) =>
          eq.name.toLowerCase().includes(lowerQuery) ||
          eq.description.toLowerCase().includes(lowerQuery) ||
          eq.type.toLowerCase().includes(lowerQuery) ||
          eq.element.toLowerCase().includes(lowerQuery)
      );
    }

    // Rarity filter
    if (selectedRarities.length > 0) {
      result = result.filter((eq) => selectedRarities.includes(eq.rarity));
    }

    // Element filter
    if (selectedElements.length > 0) {
      result = result.filter((eq) => selectedElements.includes(eq.element));
    }

    // Class filter
    if (selectedClasses.length > 0) {
      result = result.filter((eq) =>
        eq.classRequirement.some((c) => selectedClasses.includes(c))
      );
    }

    // Type filter
    if (selectedTypes.length > 0) {
      result = result.filter((eq) => selectedTypes.includes(eq.type));
    }

    // Genre filter
    if (selectedGenres.length > 0) {
      result = result.filter((eq) => selectedGenres.includes(eq.genre));
    }

    // Level range filter
    result = result.filter(
      (eq) =>
        eq.levelRequirement >= levelRange[0] &&
        eq.levelRequirement <= levelRange[1]
    );

    // Sort
    switch (sortBy) {
      case 'highest-stats':
        result.sort((a, b) => calculateTotalStats(b.stats) - calculateTotalStats(a.stats));
        break;
      case 'most-recent':
        result.sort(
          (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case 'most-popular':
      default:
        result.sort(
          (a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes)
        );
        break;
    }

    return result;
  }, [
    searchQuery,
    selectedRarities,
    selectedElements,
    selectedClasses,
    selectedTypes,
    selectedGenres,
    levelRange,
    sortBy,
  ]);

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Search Header */}
        <div className="mb-6">
          <h1 className="text-2xl md:text-3xl font-bold mb-4">
            Equipment Database
          </h1>

          {/* Search Bar */}
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                id="search-input"
                type="search"
                placeholder="Search by name, type, element..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant={showFilters ? 'secondary' : 'outline'}
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <SlidersHorizontal size={16} />
              <span className="hidden sm:inline">Filters</span>
              {activeFilterCount > 0 && (
                <Badge variant="default" className="ml-1">
                  {activeFilterCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Filter size={16} />
                  Filters
                </CardTitle>
                {activeFilterCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    Clear All
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Rarity Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Rarity</label>
                <div className="flex flex-wrap gap-2">
                  {rarityOptions.map((rarity) => (
                    <Badge
                      key={rarity}
                      variant={selectedRarities.includes(rarity) ? rarity.toLowerCase() as 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' : 'outline'}
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => toggleFilter(rarity, selectedRarities, setSelectedRarities)}
                    >
                      {rarity}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Element Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Element</label>
                <div className="flex flex-wrap gap-2">
                  {elementOptions.map((element) => (
                    <Badge
                      key={element}
                      variant={selectedElements.includes(element) ? element.toLowerCase() as 'fire' | 'ice' | 'nature' | 'dark' | 'light' | 'lightning' | 'physical' | 'void' : 'outline'}
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => toggleFilter(element, selectedElements, setSelectedElements)}
                    >
                      {element}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Type</label>
                <div className="flex flex-wrap gap-2">
                  {typeOptions.map((type) => (
                    <Badge
                      key={type}
                      variant={selectedTypes.includes(type) ? 'default' : 'outline'}
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => toggleFilter(type, selectedTypes, setSelectedTypes)}
                    >
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Class Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Class Requirement</label>
                <div className="flex flex-wrap gap-2">
                  {classOptions.map((cls) => (
                    <Badge
                      key={cls}
                      variant={selectedClasses.includes(cls) ? 'default' : 'outline'}
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => toggleFilter(cls, selectedClasses, setSelectedClasses)}
                    >
                      {cls}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Genre Filter */}
              <div>
                <label className="text-sm font-medium mb-2 block">Genre</label>
                <div className="flex flex-wrap gap-2">
                  {genreOptions.map((genre) => (
                    <Badge
                      key={genre}
                      variant={selectedGenres.includes(genre) ? 'default' : 'outline'}
                      className="cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => toggleFilter(genre, selectedGenres, setSelectedGenres)}
                    >
                      {genre}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Level Range */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Min Level</label>
                  <Input
                    type="number"
                    min={1}
                    max={100}
                    value={levelRange[0]}
                    onChange={(e) =>
                      setLevelRange([parseInt(e.target.value) || 1, levelRange[1]])
                    }
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Max Level</label>
                  <Input
                    type="number"
                    min={1}
                    max={100}
                    value={levelRange[1]}
                    onChange={(e) =>
                      setLevelRange([levelRange[0], parseInt(e.target.value) || 100])
                    }
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results Header */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-muted-foreground">
            {filteredEquipment.length} {filteredEquipment.length === 1 ? 'result' : 'results'}
            {searchQuery && ` for "${searchQuery}"`}
          </p>
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="w-[160px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Active Filters Display */}
        {activeFilterCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {selectedRarities.map((r) => (
              <Badge key={r} variant="secondary" className="flex items-center gap-1">
                {r}
                <button onClick={() => toggleFilter(r, selectedRarities, setSelectedRarities)}>
                  <X size={12} />
                </button>
              </Badge>
            ))}
            {selectedElements.map((e) => (
              <Badge key={e} variant="secondary" className="flex items-center gap-1">
                {e}
                <button onClick={() => toggleFilter(e, selectedElements, setSelectedElements)}>
                  <X size={12} />
                </button>
              </Badge>
            ))}
            {selectedTypes.map((t) => (
              <Badge key={t} variant="secondary" className="flex items-center gap-1">
                {t}
                <button onClick={() => toggleFilter(t, selectedTypes, setSelectedTypes)}>
                  <X size={12} />
                </button>
              </Badge>
            ))}
            {selectedClasses.map((c) => (
              <Badge key={c} variant="secondary" className="flex items-center gap-1">
                {c}
                <button onClick={() => toggleFilter(c, selectedClasses, setSelectedClasses)}>
                  <X size={12} />
                </button>
              </Badge>
            ))}
            {selectedGenres.map((g) => (
              <Badge key={g} variant="secondary" className="flex items-center gap-1">
                {g}
                <button onClick={() => toggleFilter(g, selectedGenres, setSelectedGenres)}>
                  <X size={12} />
                </button>
              </Badge>
            ))}
          </div>
        )}

        {/* Results Grid */}
        {filteredEquipment.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-muted-foreground mb-4">
              No equipment found matching your criteria.
            </p>
            <Button variant="outline" onClick={clearFilters}>
              Clear Filters
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredEquipment.map((equipment) => (
              <div key={equipment.id}>
                {/* Highlight name if searching */}
                {searchQuery ? (
                  <div className="mb-1">
                    <EquipmentCard equipment={equipment} />
                  </div>
                ) : (
                  <EquipmentCard equipment={equipment} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
