import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EquipmentCard } from '@/components/equipment/EquipmentCard';
import { mockEquipment } from '@/data/mockData';
import { Equipment, FeedTab } from '@/types';
import { Loader2 } from 'lucide-react';

export function HomePage() {
  const [activeTab, setActiveTab] = useState<FeedTab>('trending');
  const [displayedItems, setDisplayedItems] = useState<Equipment[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  // Filter equipment based on active tab
  const getFilteredEquipment = (): Equipment[] => {
    let filtered = [...mockEquipment];

    switch (activeTab) {
      case 'trending':
        // Sort by upvotes (trending)
        filtered.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes));
        break;
      case 'new':
        // Sort by creation date (newest first)
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'builds':
        // Show only legendary/mythic items (meta builds)
        filtered = filtered.filter(eq => eq.rarity === 'Legendary' || eq.rarity === 'Mythic');
        filtered.sort((a, b) => (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes));
        break;
      default:
        break;
    }

    return filtered;
  };

  // Load initial items when tab changes
  useEffect(() => {
    setDisplayedItems([]);
    setHasMore(true);
    loadMoreItems(true);
  }, [activeTab]);

  // Infinite scroll implementation
  const loadMoreItems = (reset: boolean = false) => {
    setLoading(true);
    
    setTimeout(() => {
      const filtered = getFilteredEquipment();
      const currentLength = reset ? 0 : displayedItems.length;
      const nextItems = filtered.slice(currentLength, currentLength + 6);

      if (nextItems.length === 0) {
        setHasMore(false);
      } else {
        setDisplayedItems(prev => reset ? nextItems : [...prev, ...nextItems]);
      }

      setLoading(false);
    }, 500); // Simulate network delay
  };

  // Infinite scroll detection
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 500 &&
        !loading &&
        hasMore
      ) {
        loadMoreItems();
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading, hasMore, displayedItems]);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Hero Section */}
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Ultimate Equipment Database
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Discover legendary gear, share optimal builds, and master your gameplay
        </p>
      </div>

      {/* Tab Navigation */}
      <Tabs
        defaultValue="trending"
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as FeedTab)}
        className="space-y-8"
      >
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 bg-slate-900">
          <TabsTrigger value="trending">🔥 Trending</TabsTrigger>
          <TabsTrigger value="new">✨ New Gear</TabsTrigger>
          <TabsTrigger value="builds">⚔️ Meta Builds</TabsTrigger>
        </TabsList>

        <TabsContent value="trending" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedItems.map((equipment) => (
              <EquipmentCard key={equipment.id} equipment={equipment} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="new" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedItems.map((equipment) => (
              <EquipmentCard key={equipment.id} equipment={equipment} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="builds" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedItems.map((equipment) => (
              <EquipmentCard key={equipment.id} equipment={equipment} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Loading Indicator */}
      {loading && (
        <div className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-orange-400" />
        </div>
      )}

      {/* End of Feed Message */}
      {!hasMore && displayedItems.length > 0 && (
        <div className="text-center py-8">
          <p className="text-gray-400">You've reached the end! 🎮</p>
        </div>
      )}
    </div>
  );
}
