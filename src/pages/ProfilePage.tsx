/**
 * ProfilePage - Player profile with inventory and content tabs
 * Features: Banner, stats, inventory management, saved gear, guides
 */

import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Share2,
  Calendar,
  Award,
  Users,
  BookOpen,
  Heart,
  Bookmark,
  Package,
  CheckCircle2,
  Star,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

import { EquipmentCard } from '@/components/equipment/EquipmentCard';
import { formatNumber, formatRelativeTime } from '@/lib/utils';
import { useInventoryStore } from '@/stores/useInventoryStore';
import { getUserByUsername, mockEquipment, mockUsers, mockBuildGuides } from '@/data/mockData';
import type { ProfileTab } from '@/types';

export function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const [activeTab, setActiveTab] = useState<ProfileTab>('inventory');

  const user = username ? getUserByUsername(username) : undefined;
  const { inventory, savedItems } = useInventoryStore();

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-xl font-bold mb-2">User Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The profile you're looking for doesn't exist.
          </p>
          <Link to="/">
            <Button variant="gaming">Back to Home</Button>
          </Link>
        </Card>
      </div>
    );
  }

  // Get inventory equipment details
  const inventoryEquipment = inventory
    .map((item) => mockEquipment.find((eq) => eq.id === item.equipmentId))
    .filter((eq): eq is NonNullable<typeof eq> => eq !== undefined);

  // Get saved equipment details
  const savedEquipment = savedItems
    .map((id) => mockEquipment.find((eq) => eq.id === id))
    .filter((eq): eq is NonNullable<typeof eq> => eq !== undefined);

  // Get user's guides (mock: filter by userId)
  const userGuides = mockBuildGuides.filter((guide) => guide.userId === user.id);

  // Get followed creators (mock: just show other users)
  const followedUsers = mockUsers.filter((u) => u.id !== user.id).slice(0, 4);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Profile link copied to clipboard!');
  };

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      {/* Banner Section */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={user.bannerImage}
          alt="Profile Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Profile Header */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative -mt-20 mb-6">
          <div className="flex flex-col md:flex-row items-center md:items-end gap-4 md:gap-6">
            {/* Avatar */}
            <Avatar className="w-32 h-32 md:w-40 md:h-40 ring-4 ring-background">
              <AvatarImage src={user.avatar} alt={user.displayName} />
              <AvatarFallback className="text-3xl">
                {user.displayName[0]}
              </AvatarFallback>
            </Avatar>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <h1 className="text-2xl md:text-3xl font-bold">
                  {user.displayName}
                </h1>
                {user.isVerified && (
                  <CheckCircle2 size={20} className="text-gaming-neon fill-gaming-neon/20" />
                )}
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                <Badge variant="secondary">{user.title}</Badge>
                <span className="text-muted-foreground">@{user.username}</span>
              </div>
              <p className="text-muted-foreground max-w-xl mb-3">{user.bio}</p>
              <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  Joined {new Date(user.joinedAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
                <span className="flex items-center gap-1">
                  <Users size={14} />
                  {formatNumber(user.stats.followersCount)} followers
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button variant="gaming">
                <Users size={16} className="mr-2" />
                Follow
              </Button>
              <Button variant="outline" onClick={handleShare}>
                <Share2 size={16} />
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <Card className="bg-secondary/50">
            <CardContent className="p-4 text-center">
              <Package size={24} className="mx-auto mb-2 text-gaming-accent" />
              <p className="text-2xl font-bold">{formatNumber(user.stats.itemsDiscovered)}</p>
              <p className="text-sm text-muted-foreground">Items Discovered</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/50">
            <CardContent className="p-4 text-center">
              <BookOpen size={24} className="mx-auto mb-2 text-gaming-nature" />
              <p className="text-2xl font-bold">{user.stats.topBuildsCreated}</p>
              <p className="text-sm text-muted-foreground">Builds Created</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/50">
            <CardContent className="p-4 text-center">
              <Star size={24} className="mx-auto mb-2 text-yellow-500" />
              <p className="text-2xl font-bold">{formatNumber(user.stats.communityReputation)}</p>
              <p className="text-sm text-muted-foreground">Reputation</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/50">
            <CardContent className="p-4 text-center">
              <Users size={24} className="mx-auto mb-2 text-gaming-fire" />
              <p className="text-2xl font-bold">{formatNumber(user.stats.followingCount)}</p>
              <p className="text-sm text-muted-foreground">Following</p>
            </CardContent>
          </Card>
        </div>

        {/* Content Tabs */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as ProfileTab)}>
          <TabsList className="w-full md:w-auto mb-6">
            <TabsTrigger value="inventory" className="flex items-center gap-2">
              <Package size={14} />
              <span className="hidden sm:inline">My Inventory</span>
              <span className="sm:hidden">Inventory</span>
              {inventoryEquipment.length > 0 && (
                <Badge variant="secondary" className="ml-1 text-[10px]">
                  {inventoryEquipment.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="saved" className="flex items-center gap-2">
              <Bookmark size={14} />
              <span className="hidden sm:inline">Saved Gear</span>
              <span className="sm:hidden">Saved</span>
              {savedEquipment.length > 0 && (
                <Badge variant="secondary" className="ml-1 text-[10px]">
                  {savedEquipment.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="guides" className="flex items-center gap-2">
              <BookOpen size={14} />
              <span className="hidden sm:inline">Published Guides</span>
              <span className="sm:hidden">Guides</span>
            </TabsTrigger>
            <TabsTrigger value="following" className="flex items-center gap-2">
              <Heart size={14} />
              <span className="hidden sm:inline">Followed Creators</span>
              <span className="sm:hidden">Following</span>
            </TabsTrigger>
          </TabsList>

          {/* Inventory Tab */}
          <TabsContent value="inventory" className="mt-0">
            {inventoryEquipment.length === 0 ? (
              <Card className="p-8 text-center">
                <Package size={48} className="mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">Your inventory is empty</h3>
                <p className="text-muted-foreground mb-4">
                  Start exploring and add equipment to your collection!
                </p>
                <Link to="/search">
                  <Button variant="gaming">Browse Equipment</Button>
                </Link>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {inventoryEquipment.map((equipment) => (
                  <EquipmentCard key={equipment.id} equipment={equipment} />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Saved Tab */}
          <TabsContent value="saved" className="mt-0">
            {savedEquipment.length === 0 ? (
              <Card className="p-8 text-center">
                <Bookmark size={48} className="mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No saved items</h3>
                <p className="text-muted-foreground mb-4">
                  Bookmark equipment you want to check out later.
                </p>
                <Link to="/search">
                  <Button variant="gaming">Browse Equipment</Button>
                </Link>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedEquipment.map((equipment) => (
                  <EquipmentCard key={equipment.id} equipment={equipment} />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Guides Tab */}
          <TabsContent value="guides" className="mt-0">
            {userGuides.length === 0 ? (
              <Card className="p-8 text-center">
                <BookOpen size={48} className="mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No guides published</h3>
                <p className="text-muted-foreground mb-4">
                  Share your knowledge by creating equipment guides!
                </p>
              </Card>
            ) : (
              <div className="space-y-4">
                {userGuides.map((guide) => (
                  <Card key={guide.id} className="hover:bg-accent/50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-1">{guide.title}</h3>
                          <p className="text-muted-foreground text-sm mb-3">
                            {guide.description}
                          </p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Award size={14} className="text-gaming-nature" />
                              +{formatNumber(guide.upvotes - guide.downvotes)}
                            </span>
                            <span>{formatRelativeTime(guide.createdAt)}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1 max-w-[150px]">
                          {guide.equipmentIds.slice(0, 3).map((eqId) => {
                            const eq = mockEquipment.find((e) => e.id === eqId);
                            return eq ? (
                              <img
                                key={eqId}
                                src={eq.thumbnail}
                                alt={eq.name}
                                className="w-10 h-10 rounded object-cover"
                                title={eq.name}
                              />
                            ) : null;
                          })}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Following Tab */}
          <TabsContent value="following" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {followedUsers.map((followedUser) => (
                <Link key={followedUser.id} to={`/profile/${followedUser.username}`}>
                  <Card className="hover:bg-accent/50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={followedUser.avatar} />
                          <AvatarFallback>{followedUser.displayName[0]}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{followedUser.displayName}</span>
                            {followedUser.isVerified && (
                              <CheckCircle2 size={14} className="text-gaming-neon" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{followedUser.title}</p>
                        </div>
                        <div className="text-right text-sm text-muted-foreground">
                          <p>{formatNumber(followedUser.stats.followersCount)}</p>
                          <p>followers</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
