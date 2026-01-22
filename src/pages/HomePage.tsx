/**
 * HomePage - Discovery Feed with infinite scroll and navigation tabs
 * Features: Trending Items, New Gear, Meta Builds tabs
 */

import { useState, useEffect, useCallback } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

import { EquipmentCard } from '@/components/equipment/EquipmentCard';
import { RarityBadge } from '@/components/equipment/RarityBadge';
import { Flame, Sparkles, Target, TrendingUp, Users } from 'lucide-react';
import { formatNumber } from '@/lib/utils';
import { mockEquipment, mockUsers } from '@/data/mockData';
import type { FeedTab, Equipment } from '@/types';
import { Link } from 'react-router-dom';

// Number of items to load per batch
const ITEMS_PER_PAGE = 5;

export function HomePage() {
  const [activeTab, setActiveTab] = useState<FeedTab>('trending');
  const [displayedItems, setDisplayedItems] = useState<Equipment[]>([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Filter equipment based on active tab
  const getFilteredEquipment = useCallback((tab: FeedTab): Equipment[] => {
    switch (tab) {
      case 'trending':
        return mockEquipment.filter((eq) => eq.isTrending);
      case 'new':
        return mockEquipment.filter((eq) => eq.isNew);
      case 'meta':
        return mockEquipment.filter((eq) => eq.isMetaBuild);
      default:
        return mockEquipment;
    }
  }, []);

  // Reset and load items when tab changes
  useEffect(() => {
    setPage(1);
    setHasMore(true);
    const filtered = getFilteredEquipment(activeTab);
    setDisplayedItems(filtered.slice(0, ITEMS_PER_PAGE));
    setHasMore(filtered.length > ITEMS_PER_PAGE);
  }, [activeTab, getFilteredEquipment]);

  // Load more items (infinite scroll simulation)
  const loadMore = useCallback(() => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    // Simulate network delay
    setTimeout(() => {
      const filtered = getFilteredEquipment(activeTab);
      const nextItems = filtered.slice(0, (page + 1) * ITEMS_PER_PAGE);
      setDisplayedItems(nextItems);
      setPage((p) => p + 1);
      setHasMore(nextItems.length < filtered.length);
      setIsLoading(false);
    }, 500);
  }, [isLoading, hasMore, page, activeTab, getFilteredEquipment]);

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 500
      ) {
        loadMore();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMore]);

  // Get all equipment sorted by votes for sidebar
  const topEquipment = [...mockEquipment]
    .sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes))
    .slice(0, 5);

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Hero Section */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Welcome to <span className="text-gaming-accent">GameVault</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Discover legendary equipment, share optimal builds, and join a community of passionate gamers.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* Main Feed */}
          <div>
            <Tabs
              value={activeTab}
              onValueChange={(v) => setActiveTab(v as FeedTab)}
              className="w-full"
            >
              <TabsList className="w-full md:w-auto mb-6 bg-secondary">
                <TabsTrigger
                  value="trending"
                  className="flex-1 md:flex-none flex items-center gap-2"
                >
                  <Flame size={16} className="text-gaming-fire" />
                  <span className="hidden sm:inline">Trending</span>
                </TabsTrigger>
                <TabsTrigger
                  value="new"
                  className="flex-1 md:flex-none flex items-center gap-2"
                >
                  <Sparkles size={16} className="text-gaming-neon" />
                  <span className="hidden sm:inline">New Gear</span>
                </TabsTrigger>
                <TabsTrigger
                  value="meta"
                  className="flex-1 md:flex-none flex items-center gap-2"
                >
                  <Target size={16} className="text-gaming-accent" />
                  <span className="hidden sm:inline">Meta Builds</span>
                </TabsTrigger>
              </TabsList>

              {/* Feed Content - Same structure for all tabs */}
              {(['trending', 'new', 'meta'] as FeedTab[]).map((tab) => (
                <TabsContent key={tab} value={tab} className="space-y-4 mt-0">
                  {displayedItems.length === 0 ? (
                    <Card className="p-8 text-center">
                      <p className="text-muted-foreground">
                        No items found in this category.
                      </p>
                    </Card>
                  ) : (
                    <>
                      {/* Featured item (first in list) */}
                      {displayedItems[0] && (
                        <EquipmentCard
                          equipment={displayedItems[0]}
                          variant="featured"
                        />
                      )}

                      {/* Regular items */}
                      {displayedItems.slice(1).map((equipment) => (
                        <EquipmentCard
                          key={equipment.id}
                          equipment={equipment}
                        />
                      ))}
                    </>
                  )}

                  {/* Loading indicator */}
                  {isLoading && (
                    <div className="flex justify-center py-8">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-4 h-4 border-2 border-gaming-accent border-t-transparent rounded-full animate-spin" />
                        Loading more items...
                      </div>
                    </div>
                  )}

                  {/* End of list message */}
                  {!hasMore && displayedItems.length > 0 && (
                    <div className="text-center py-8 text-muted-foreground">
                      You've reached the end of the list!
                    </div>
                  )}
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Sidebar - Desktop Only */}
          <aside className="hidden lg:block space-y-6">
            {/* Top Rated Equipment */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <TrendingUp size={18} className="text-gaming-accent" />
                  Top Rated Equipment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {topEquipment.map((eq, index) => (
                  <Link
                    key={eq.id}
                    to={`/equipment/${eq.id}`}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors group"
                  >
                    <span className="text-lg font-bold text-muted-foreground w-6">
                      #{index + 1}
                    </span>
                    <img
                      src={eq.thumbnail}
                      alt={eq.name}
                      className="w-10 h-10 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate group-hover:text-gaming-neon transition-colors">
                        {eq.name}
                      </p>
                      <RarityBadge rarity={eq.rarity} size="sm" />
                    </div>
                    <span className="text-sm text-gaming-nature font-medium">
                      +{formatNumber(eq.upvotes - eq.downvotes)}
                    </span>
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Top Contributors */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-base">
                  <Users size={18} className="text-gaming-accent" />
                  Top Contributors
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {mockUsers.slice(0, 5).map((user) => (
                  <Link
                    key={user.id}
                    to={`/profile/${user.username}`}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-accent transition-colors group"
                  >
                    <img
                      src={user.avatar}
                      alt={user.displayName}
                      className="w-10 h-10 rounded-full"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate group-hover:text-gaming-neon transition-colors">
                        {user.displayName}
                      </p>
                      <p className="text-xs text-muted-foreground">{user.title}</p>
                    </div>
                    {user.isVerified && (
                      <span className="text-gaming-neon text-xs">✓</span>
                    )}
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-gaming-gradient text-white">
              <CardContent className="p-4">
                <h3 className="font-bold mb-3">GameVault Stats</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-white/70">Total Items</p>
                    <p className="text-xl font-bold">{mockEquipment.length}</p>
                  </div>
                  <div>
                    <p className="text-white/70">Active Users</p>
                    <p className="text-xl font-bold">{formatNumber(12450)}</p>
                  </div>
                  <div>
                    <p className="text-white/70">Builds Created</p>
                    <p className="text-xl font-bold">{formatNumber(3420)}</p>
                  </div>
                  <div>
                    <p className="text-white/70">Reviews</p>
                    <p className="text-xl font-bold">{formatNumber(28900)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}
