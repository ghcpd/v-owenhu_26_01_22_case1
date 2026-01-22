import * as React from 'react';
import { useInfiniteQuery } from '@tanstack/react-query';
import { Flame, Sparkles, TrendingUp } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import { fetchFeed, FeedItem, FeedTab } from '../../data/api';
import { EquipmentCard } from './EquipmentCard';
import { Tabs } from '../../components/ui/tabs';
import { cn } from '../../lib/utils';

interface LayoutContext {
  category: string;
}

export const FeedPage: React.FC = () => {
  const { category } = useOutletContext<LayoutContext>();
  const [tab, setTab] = React.useState<FeedTab>('trending');

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery<{ items: FeedItem[]; page: number }>(
    {
      queryKey: ['feed', tab],
      initialPageParam: 0,
      getNextPageParam: (lastPage) => (lastPage.items.length >= 6 + lastPage.page * 3 ? lastPage.page + 1 : undefined),
      queryFn: async ({ pageParam }) => {
        const items = await fetchFeed(tab, pageParam);
        return { items, page: pageParam };
      },
    },
  );

  const observerRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    const target = observerRef.current;
    if (!target) return undefined;
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[0];
      if (entry.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const items = React.useMemo(() => {
    const list = data?.pages.flatMap((page) => page.items) ?? [];
    if (category === 'All') return list;
    return list.filter((item) => item.type === category);
  }, [category, data?.pages]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-gray-400">GameVault / Discovery</p>
            <h1 className="font-display text-2xl text-white">Infinite Feed</h1>
          </div>
        </div>
        <Tabs
          value={tab}
          onChange={(value) => setTab(value as FeedTab)}
          options={[
            { value: 'trending', label: 'Trending Items', icon: <TrendingUp className="h-4 w-4" /> },
            { value: 'new', label: 'New Gear', icon: <Sparkles className="h-4 w-4" /> },
            { value: 'meta', label: 'Meta Builds', icon: <Flame className="h-4 w-4" /> },
          ]}
        />
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <EquipmentCard key={item.id} item={item} />
        ))}
      </div>

      <div ref={observerRef} className="flex items-center justify-center py-6 text-sm text-gray-400">
        {hasNextPage ? 'Loading more...' : 'End of feed'}
      </div>
    </div>
  );
};
