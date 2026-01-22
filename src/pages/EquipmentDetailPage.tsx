import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Package, Share2, ChevronDown, ChevronUp, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { RarityBadge } from '@/components/shared/RarityBadge';
import { RatingButtons } from '@/components/shared/RatingButtons';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { mockEquipment, mockBuilds, mockComments, mockUsers } from '@/data/mockData';
import { useInventoryStore } from '@/stores/inventoryStore';
import { formatRelativeTime, getRarityGlow } from '@/lib/formatters';
import { cn } from '@/lib/utils';
import { SortOption } from '@/types';

export function EquipmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const equipment = mockEquipment.find((eq) => eq.id === id);
  const [loreExpanded, setLoreExpanded] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('rating');
  const { addToInventory, isInInventory } = useInventoryStore();

  if (!equipment) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-white">Equipment not found</h1>
        <Link to="/" className="text-orange-400 hover:underline mt-4 inline-block">
          Return to home
        </Link>
      </div>
    );
  }

  const builds = mockBuilds.filter((build) => build.equipmentId === equipment.id);
  const comments = mockComments.filter((comment) => comment.equipmentId === equipment.id && !comment.parentId);

  // Sort builds/reviews
  const sortedBuilds = [...builds].sort((a, b) => {
    if (sortBy === 'rating') {
      return (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes);
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const handleAddToCollection = () => {
    addToInventory(equipment);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: equipment.name,
        text: equipment.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="grid lg:grid-cols-[1fr_350px] gap-8">
        {/* Main Content (70%) */}
        <div className="space-y-8">
          {/* Equipment Header */}
          <Card className={cn('bg-slate-900/50 border-slate-800 shadow-2xl', getRarityGlow(equipment.rarity))}>
            <CardContent className="p-6 space-y-6">
              <div className="flex flex-col md:flex-row gap-6">
                <img
                  src={equipment.image}
                  alt={equipment.name}
                  className="w-full md:w-64 h-64 object-cover rounded-lg shadow-xl"
                />
                <div className="flex-1 space-y-4">
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <h1 className="text-3xl font-bold text-white">{equipment.name}</h1>
                      <RarityBadge rarity={equipment.rarity} />
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge className="bg-slate-800 text-gray-300">{equipment.type}</Badge>
                      <Badge className="bg-slate-800 text-gray-300">{equipment.element}</Badge>
                      <Badge className="bg-slate-800 text-gray-300">Lvl {equipment.levelRequirement}+</Badge>
                      <Badge className="bg-slate-800 text-gray-300">{equipment.genre}</Badge>
                    </div>
                    <p className="text-gray-400 leading-relaxed">{equipment.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      onClick={handleAddToCollection}
                      disabled={isInInventory(equipment.id)}
                      className="bg-orange-600 hover:bg-orange-700"
                    >
                      <Package className="mr-2 h-4 w-4" />
                      {isInInventory(equipment.id) ? 'In Collection' : 'Add to Collection'}
                    </Button>
                    <Button onClick={handleShare} variant="outline" className="border-slate-700">
                      <Share2 className="mr-2 h-4 w-4" />
                      Share Build
                    </Button>
                  </div>

                  <div>
                    <RatingButtons
                      id={equipment.id}
                      upvotes={equipment.upvotes}
                      downvotes={equipment.downvotes}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Lore Section */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-orange-400">📜 Lore</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setLoreExpanded(!loreExpanded)}
                  className="text-gray-400"
                >
                  {loreExpanded ? (
                    <>
                      <ChevronUp className="mr-1 h-4 w-4" />
                      Show Less
                    </>
                  ) : (
                    <>
                      <ChevronDown className="mr-1 h-4 w-4" />
                      Read More
                    </>
                  )}
                </Button>
              </div>
              <div
                className={cn(
                  'prose prose-invert max-w-none transition-all duration-300 overflow-hidden',
                  loreExpanded ? 'max-h-[2000px]' : 'max-h-[200px]'
                )}
              >
                <ReactMarkdown>{equipment.lore}</ReactMarkdown>
              </div>
              {!loreExpanded && (
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-slate-900 to-transparent" />
              )}
            </CardContent>
          </Card>

          {/* Usage Guide */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-purple-400 mb-4">⚔️ Usage Guide</h2>
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown>{equipment.usageGuide}</ReactMarkdown>
              </div>
            </CardContent>
          </Card>

          {/* Community Reviews */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white">Community Reviews</h2>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-400">Sort by:</span>
                  <Button
                    variant={sortBy === 'rating' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setSortBy('rating')}
                    className={sortBy === 'rating' ? 'bg-orange-600' : ''}
                  >
                    Rating
                  </Button>
                  <Button
                    variant={sortBy === 'date' ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setSortBy('date')}
                    className={sortBy === 'date' ? 'bg-orange-600' : ''}
                  >
                    Date
                  </Button>
                </div>
              </div>

              <div className="space-y-6">
                {sortedBuilds.map((build) => (
                  <div key={build.id} className="bg-slate-800/50 rounded-lg p-4 space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-3">
                        <img
                          src={build.authorAvatar}
                          alt={build.authorName}
                          className="w-10 h-10 rounded-full"
                        />
                        <div>
                          <p className="font-semibold text-white">{build.authorName}</p>
                          <p className="text-xs text-gray-400">{formatRelativeTime(build.createdAt)}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 text-orange-400">
                        {[...Array(build.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="font-bold text-lg text-white mb-2">{build.title}</h3>
                      <div className="prose prose-sm prose-invert max-w-none">
                        <ReactMarkdown>{build.content}</ReactMarkdown>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-700">
                      <RatingButtons
                        id={build.id}
                        upvotes={build.upvotes}
                        downvotes={build.downvotes}
                        compact
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Comments */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-6">
              <h2 className="text-2xl font-bold text-white mb-6">Community Discussion</h2>
              <div className="space-y-6">
                {comments.map((comment) => (
                  <div key={comment.id} className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <img
                        src={comment.authorAvatar}
                        alt={comment.authorName}
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <p className="font-semibold text-white">{comment.authorName}</p>
                          <span className="text-xs text-gray-400">
                            {formatRelativeTime(comment.createdAt)}
                          </span>
                        </div>
                        <p className="text-gray-300 mb-2">{comment.content}</p>
                        <RatingButtons
                          id={comment.id}
                          upvotes={comment.upvotes}
                          downvotes={comment.downvotes}
                          compact
                        />

                        {/* Nested Replies */}
                        {comment.replies && comment.replies.length > 0 && (
                          <div className="mt-4 ml-8 space-y-3 border-l-2 border-slate-700 pl-4">
                            {comment.replies.map((reply) => (
                              <div key={reply.id} className="flex items-start space-x-3">
                                <img
                                  src={reply.authorAvatar}
                                  alt={reply.authorName}
                                  className="w-8 h-8 rounded-full"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2 mb-1">
                                    <p className="font-semibold text-sm text-white">{reply.authorName}</p>
                                    <span className="text-xs text-gray-400">
                                      {formatRelativeTime(reply.createdAt)}
                                    </span>
                                  </div>
                                  <p className="text-sm text-gray-300 mb-2">{reply.content}</p>
                                  <RatingButtons
                                    id={reply.id}
                                    upvotes={reply.upvotes}
                                    downvotes={reply.downvotes}
                                    compact
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <Separator className="bg-slate-700" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar (30%) */}
        <div className="space-y-6">
          {/* Stats Card */}
          <Card className="bg-slate-900/50 border-slate-800 sticky top-20">
            <CardContent className="p-6 space-y-4">
              <h3 className="text-xl font-bold text-orange-400 mb-4">Equipment Stats</h3>
              <div className="space-y-3">
                {Object.entries(equipment.stats).map(([key, value]) => (
                  value !== undefined && (
                    <div key={key} className="flex items-center justify-between">
                      <span className="text-gray-400 capitalize">{key}</span>
                      <span className="text-xl font-bold text-white">{value}</span>
                    </div>
                  )
                ))}
              </div>
              <Separator className="bg-slate-700 my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Genre</span>
                  <span className="text-white">{equipment.genre}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Type</span>
                  <span className="text-white">{equipment.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Element</span>
                  <span className="text-white">{equipment.element}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trending Sidebar */}
          <Card className="bg-slate-900/50 border-slate-800">
            <CardContent className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">🔥 Trending Items</h3>
              <div className="space-y-3">
                {mockEquipment.slice(0, 5).map((item) => (
                  <Link
                    key={item.id}
                    to={`/equipment/${item.id}`}
                    className="block hover:bg-slate-800 p-2 rounded transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.rarity}</p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
