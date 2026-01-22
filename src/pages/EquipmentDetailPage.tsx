/**
 * EquipmentDetailPage - Detailed view of a single equipment item
 * Features: Header, stats, lore, usage guide, reviews, comments
 */

import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import {
  ChevronDown,
  ChevronUp,
  Share2,
  Bookmark,
  BookmarkCheck,
  Plus,
  Star,
  MessageCircle,
  Shield,
  Users,
  ArrowLeft,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RarityBadge } from '@/components/equipment/RarityBadge';
import { VotingBar, IconVotingBar } from '@/components/equipment/VotingBar';
import { StatsDisplay } from '@/components/equipment/StatsDisplay';
import { EquipmentCard } from '@/components/equipment/EquipmentCard';
import { cn, getRarityClass, getRarityBorderColor, formatRelativeTime, formatNumber } from '@/lib/utils';
import { useInventoryStore } from '@/stores/useInventoryStore';
import {
  getEquipmentById,
  getReviewsByEquipmentId,
  getCommentsByEquipmentId,
  mockEquipment,
} from '@/data/mockData';
import type { Review, Comment, ReviewSortOption } from '@/types';

export function EquipmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [loreExpanded, setLoreExpanded] = useState(false);
  const [guideExpanded, setGuideExpanded] = useState(false);
  const [reviewSort, setReviewSort] = useState<ReviewSortOption>('rating');

  const equipment = id ? getEquipmentById(id) : undefined;
  const reviews = id ? getReviewsByEquipmentId(id) : [];
  const comments = id ? getCommentsByEquipmentId(id) : [];

  // Store actions
  const {
    vote,
    getVoteState,
    getAdjustedVotes,
    voteReview,
    getReviewVoteState,
    getAdjustedReviewVotes,
    voteComment,
    getCommentVoteState,
    getAdjustedCommentVotes,
    addToInventory,
    isInInventory,
    toggleSaved,
    isSaved,
  } = useInventoryStore();

  if (!equipment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-xl font-bold mb-2">Equipment Not Found</h2>
          <p className="text-muted-foreground mb-4">
            The equipment you're looking for doesn't exist.
          </p>
          <Link to="/">
            <Button variant="gaming">Back to Home</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const voteState = getVoteState(equipment.id);
  const { upvotes, downvotes } = getAdjustedVotes(
    equipment.id,
    equipment.upvotes,
    equipment.downvotes
  );
  const saved = isSaved(equipment.id);
  const inInventory = isInInventory(equipment.id);

  // Sort reviews
  const sortedReviews = [...reviews].sort((a, b) => {
    if (reviewSort === 'rating') {
      return b.rating - a.rating;
    }
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  // Get related equipment (same type or element)
  const relatedEquipment = mockEquipment
    .filter(
      (eq) =>
        eq.id !== equipment.id &&
        (eq.type === equipment.type || eq.element === equipment.element)
    )
    .slice(0, 3);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="min-h-screen pb-20 md:pb-8">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft size={16} />
          Back to Feed
        </Link>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
          {/* Main Column */}
          <div className="space-y-6">
            {/* Equipment Header */}
            <Card
              className={cn(
                'overflow-hidden border-2',
                getRarityBorderColor(equipment.rarity),
                getRarityClass(equipment.rarity)
              )}
            >
              <div className="relative">
                {/* Background Image */}
                <div className="absolute inset-0 opacity-20">
                  <img
                    src={equipment.thumbnail}
                    alt=""
                    className="w-full h-full object-cover blur-xl"
                  />
                </div>

                <CardContent className="relative p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Thumbnail */}
                    <div
                      className={cn(
                        'w-32 h-32 md:w-40 md:h-40 rounded-xl overflow-hidden flex-shrink-0 mx-auto md:mx-0',
                        'ring-4 ring-offset-2 ring-offset-background',
                        equipment.rarity === 'Legendary' && 'ring-rarity-legendary animate-glow-pulse',
                        equipment.rarity === 'Epic' && 'ring-rarity-epic',
                        equipment.rarity === 'Rare' && 'ring-rarity-rare',
                        equipment.rarity === 'Uncommon' && 'ring-rarity-uncommon',
                        equipment.rarity === 'Common' && 'ring-rarity-common'
                      )}
                    >
                      <img
                        src={equipment.thumbnail}
                        alt={equipment.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center md:text-left">
                      {/* Badges */}
                      <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-3">
                        <RarityBadge rarity={equipment.rarity} size="lg" />
                        <Badge variant="secondary">{equipment.type}</Badge>
                        <Badge
                          variant={equipment.element.toLowerCase() as 'fire' | 'ice' | 'nature' | 'dark' | 'light' | 'lightning' | 'physical' | 'void'}
                        >
                          {equipment.element}
                        </Badge>
                        <Badge variant="outline">{equipment.genre}</Badge>
                      </div>

                      {/* Title */}
                      <h1 className="text-2xl md:text-3xl font-bold mb-2">
                        {equipment.name}
                      </h1>

                      {/* Description */}
                      <p className="text-muted-foreground mb-4">
                        {equipment.description}
                      </p>

                      {/* Requirements */}
                      <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Shield size={14} className="text-gaming-ice" />
                          <span>Level {equipment.levelRequirement}+</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Users size={14} className="text-gaming-accent" />
                          <span>{equipment.classRequirement.join(', ')}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-6 pt-6 border-t border-border/50">
                    <Button
                      variant={inInventory ? 'secondary' : 'gaming'}
                      onClick={() => addToInventory(equipment.id)}
                      disabled={inInventory}
                    >
                      {inInventory ? (
                        <>
                          <BookmarkCheck size={16} className="mr-2" />
                          In Collection
                        </>
                      ) : (
                        <>
                          <Plus size={16} className="mr-2" />
                          Add to Collection
                        </>
                      )}
                    </Button>
                    <Button variant="outline" onClick={handleShare}>
                      <Share2 size={16} className="mr-2" />
                      Share Build
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => toggleSaved(equipment.id)}
                    >
                      {saved ? (
                        <BookmarkCheck size={20} className="text-gaming-accent" />
                      ) : (
                        <Bookmark size={20} />
                      )}
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>

            {/* Lore Section */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    📜 Lore & History
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setLoreExpanded(!loreExpanded)}
                  >
                    {loreExpanded ? (
                      <>
                        Collapse <ChevronUp size={16} className="ml-1" />
                      </>
                    ) : (
                      <>
                        Read More <ChevronDown size={16} className="ml-1" />
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div
                  className={cn(
                    'expand-transition markdown-content',
                    loreExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-32 opacity-100'
                  )}
                >
                  <ReactMarkdown>{equipment.lore}</ReactMarkdown>
                </div>
                {!loreExpanded && (
                  <div className="h-8 bg-gradient-to-t from-card to-transparent -mt-8 relative z-10" />
                )}
              </CardContent>
            </Card>

            {/* Usage Guide Section */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    ⚔️ Usage Guide
                  </CardTitle>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setGuideExpanded(!guideExpanded)}
                  >
                    {guideExpanded ? (
                      <>
                        Collapse <ChevronUp size={16} className="ml-1" />
                      </>
                    ) : (
                      <>
                        Read More <ChevronDown size={16} className="ml-1" />
                      </>
                    )}
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div
                  className={cn(
                    'expand-transition markdown-content',
                    guideExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-32 opacity-100'
                  )}
                >
                  <ReactMarkdown>{equipment.usageGuide}</ReactMarkdown>
                </div>
                {!guideExpanded && (
                  <div className="h-8 bg-gradient-to-t from-card to-transparent -mt-8 relative z-10" />
                )}
              </CardContent>
            </Card>

            {/* Reviews Section */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Star size={20} className="text-yellow-500" />
                    Community Reviews ({reviews.length})
                  </CardTitle>
                  <Select
                    value={reviewSort}
                    onValueChange={(v) => setReviewSort(v as ReviewSortOption)}
                  >
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rating">By Rating</SelectItem>
                      <SelectItem value="date">By Date</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {sortedReviews.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No reviews yet. Be the first to review!
                  </p>
                ) : (
                  sortedReviews.map((review) => (
                    <ReviewCard
                      key={review.id}
                      review={review}
                      onVote={(type) => voteReview(review.id, type)}
                      voteState={getReviewVoteState(review.id)}
                      adjustedVotes={getAdjustedReviewVotes(
                        review.id,
                        review.upvotes,
                        review.downvotes
                      )}
                    />
                  ))
                )}
              </CardContent>
            </Card>

            {/* Comments Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle size={20} className="text-gaming-accent" />
                  Discussion ({comments.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {comments.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No comments yet. Start the discussion!
                  </p>
                ) : (
                  comments.map((comment) => (
                    <CommentCard
                      key={comment.id}
                      comment={comment}
                      onVote={(id, type) => voteComment(id, type)}
                      getVoteState={getCommentVoteState}
                      getAdjustedVotes={getAdjustedCommentVotes}
                    />
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Floating Rating Bar */}
            <Card className="sticky top-20">
              <CardContent className="p-4">
                <div className="text-center mb-4">
                  <p className="text-sm text-muted-foreground mb-1">Community Rating</p>
                  <p className="text-3xl font-bold text-gaming-nature">
                    +{formatNumber(upvotes - downvotes)}
                  </p>
                </div>
                <VotingBar
                  upvotes={upvotes}
                  downvotes={downvotes}
                  voteState={voteState}
                  onVote={(type) => vote(equipment.id, type)}
                  size="lg"
                  className="justify-center"
                />
                <Separator className="my-4" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{formatNumber(upvotes)} upvotes</span>
                  <span>{formatNumber(downvotes)} downvotes</span>
                </div>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Equipment Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <StatsDisplay stats={equipment.stats} />
              </CardContent>
            </Card>

            {/* Related Equipment */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Related Equipment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {relatedEquipment.map((eq) => (
                  <EquipmentCard key={eq.id} equipment={eq} variant="compact" />
                ))}
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  );
}

// Review Card Component
interface ReviewCardProps {
  review: Review;
  onVote: (type: 'upvote' | 'downvote') => void;
  voteState: 'upvoted' | 'downvoted' | null;
  adjustedVotes: { upvotes: number; downvotes: number };
}

function ReviewCard({ review, onVote, voteState, adjustedVotes }: ReviewCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border rounded-lg p-4">
      {/* Header */}
      <div className="flex items-start gap-3 mb-3">
        <Avatar>
          <AvatarImage src={review.user.avatar} />
          <AvatarFallback>{review.user.displayName[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-medium">{review.user.displayName}</span>
            <Badge variant="secondary" className="text-[10px]">
              {review.user.title}
            </Badge>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={i < review.rating ? 'fill-yellow-500 text-yellow-500' : 'text-muted'}
                />
              ))}
            </div>
            <span>•</span>
            <span>{formatRelativeTime(review.createdAt)}</span>
          </div>
        </div>
      </div>

      {/* Title */}
      <h4 className="font-semibold mb-2">{review.title}</h4>

      {/* Content */}
      <div
        className={cn(
          'markdown-content text-sm',
          !expanded && 'line-clamp-3'
        )}
      >
        <ReactMarkdown>{review.content}</ReactMarkdown>
      </div>

      {review.content.length > 200 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-gaming-accent text-sm hover:underline mt-2"
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-3 border-t">
        <VotingBar
          upvotes={adjustedVotes.upvotes}
          downvotes={adjustedVotes.downvotes}
          voteState={voteState}
          onVote={onVote}
          size="sm"
        />
      </div>
    </div>
  );
}

// Comment Card Component (with nested replies)
interface CommentCardProps {
  comment: Comment;
  onVote: (id: string, type: 'upvote' | 'downvote') => void;
  getVoteState: (id: string) => 'upvoted' | 'downvoted' | null;
  getAdjustedVotes: (id: string, up: number, down: number) => { upvotes: number; downvotes: number };
  isReply?: boolean;
}

function CommentCard({
  comment,
  onVote,
  getVoteState,
  getAdjustedVotes,
  isReply = false,
}: CommentCardProps) {
  const voteState = getVoteState(comment.id);
  const adjustedVotes = getAdjustedVotes(comment.id, comment.upvotes, comment.downvotes);

  return (
    <div className={cn('space-y-3', isReply && 'ml-8 pl-4 border-l-2 border-border')}>
      <div className="flex items-start gap-3">
        <Avatar className="w-8 h-8">
          <AvatarImage src={comment.user.avatar} />
          <AvatarFallback>{comment.user.displayName[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-sm">{comment.user.displayName}</span>
            <span className="text-xs text-muted-foreground">
              {formatRelativeTime(comment.createdAt)}
            </span>
          </div>
          <p className="text-sm">{comment.content}</p>
          <div className="mt-2">
            <IconVotingBar
              upvotes={adjustedVotes.upvotes}
              downvotes={adjustedVotes.downvotes}
              voteState={voteState}
              onVote={(type) => onVote(comment.id, type)}
            />
          </div>
        </div>
      </div>

      {/* Nested replies */}
      {comment.replies.length > 0 && (
        <div className="space-y-3">
          {comment.replies.map((reply) => (
            <CommentCard
              key={reply.id}
              comment={reply}
              onVote={onVote}
              getVoteState={getVoteState}
              getAdjustedVotes={getAdjustedVotes}
              isReply
            />
          ))}
        </div>
      )}
    </div>
  );
}
