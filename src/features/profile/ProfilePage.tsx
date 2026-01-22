import * as React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchUserProfile } from '../../data/api';
import { equipmentItems } from '../../data/items';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';

export const ProfilePage: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const { data: profile } = useQuery({ queryKey: ['profile', username], queryFn: () => fetchUserProfile(username ?? '') });
  const [tab, setTab] = React.useState<'inventory' | 'saved' | 'guides' | 'following'>('inventory');

  if (!profile) return <div className="text-sm text-gray-400">Loading profile...</div>;

  const resolveItems = (ids: string[]): typeof equipmentItems => equipmentItems.filter((item) => ids.includes(item.id));

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-2xl border border-white/10">
        <div className="relative h-40 w-full">
          <img src={`${profile.banner}&sat=-30`} className="h-full w-full object-cover" alt="banner" />
          <div className="absolute inset-0 bg-gradient-to-t from-vault-bg via-transparent to-transparent" />
        </div>
        <div className="flex flex-col gap-4 bg-vault-panel p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <img src={profile.avatar} className="h-16 w-16 rounded-full border-2 border-vault-neon object-cover" alt={profile.username} />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-2xl text-white">{profile.username}</h1>
                <Badge tone="info">{profile.title}</Badge>
              </div>
              <p className="text-sm text-gray-300">{profile.bio}</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-sm text-gray-300">
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-xs uppercase text-gray-400">Items</div>
              <div className="text-lg font-semibold text-white">{profile.stats.itemsDiscovered}</div>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-xs uppercase text-gray-400">Top Builds</div>
              <div className="text-lg font-semibold text-white">{profile.stats.topBuilds}</div>
            </div>
            <div className="rounded-lg bg-white/5 p-2">
              <div className="text-xs uppercase text-gray-400">Reputation</div>
              <div className="text-lg font-semibold text-white">{profile.stats.reputation}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { key: 'inventory', label: 'My Inventory' },
          { key: 'saved', label: 'Saved Gear' },
          { key: 'guides', label: 'Published Guides' },
          { key: 'following', label: 'Followed Creators' },
        ].map((option) => (
          <button
            key={option.key}
            type="button"
            className={`rounded-full px-4 py-2 text-sm font-semibold ${tab === option.key ? 'bg-vault-accent text-white' : 'bg-white/10 text-gray-200'}`}
            onClick={() => setTab(option.key as typeof tab)}
          >
            {option.label}
          </button>
        ))}
      </div>

      {tab === 'inventory' && (
        <div className="grid gap-3 md:grid-cols-2">
          {resolveItems(profile.inventory).map((item) => (
            <Card key={item.id} className="flex items-center gap-3 p-3">
              <img src={`${item.thumbnail}&sat=-40`} className="h-16 w-16 rounded-lg object-cover" alt={item.name} />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-display text-lg text-white">{item.name}</span>
                  <Badge tone="neutral">{item.type}</Badge>
                </div>
                <div className="text-xs text-gray-400">{item.description}</div>
              </div>
              <Badge tone="info">Lvl {item.levelRequirement}</Badge>
            </Card>
          ))}
        </div>
      )}

      {tab === 'saved' && (
        <div className="grid gap-3 md:grid-cols-2">
          {resolveItems(profile.saved).map((item) => (
            <Card key={item.id} className="flex items-center justify-between p-3">
              <div>
                <div className="font-semibold text-white">{item.name}</div>
                <div className="text-xs text-gray-400">{item.element} · {item.type}</div>
              </div>
              <Button variant="ghost" size="sm">View</Button>
            </Card>
          ))}
        </div>
      )}

      {tab === 'guides' && (
        <div className="space-y-3">
          {profile.guides.length === 0 && <div className="text-sm text-gray-400">No guides yet.</div>}
          {profile.guides.map((guide) => (
            <Card key={guide.id} className="space-y-2 p-3">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-white">Guide by {guide.author}</span>
                <Badge tone="warning">Score {guide.upvotes - guide.downvotes}</Badge>
              </div>
              <div className="text-sm text-gray-200">{guide.markdown}</div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'following' && (
        <div className="flex flex-wrap gap-2">
          {profile.following.map((follower) => (
            <Badge key={follower} tone="info">{follower}</Badge>
          ))}
        </div>
      )}
    </div>
  );
};
