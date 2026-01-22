import * as React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, BookmarkPlus, Share2, Sparkles } from 'lucide-react';
import { fetchEquipmentById } from '../../data/api';
import { RarityBadge } from '../../components/RarityBadge';
import { RatingBar } from '../../components/RatingBar';
import { Button } from '../../components/ui/button';
import { Card } from '../../components/ui/card';
import { useInventoryStore } from '../../store/inventory';
import { Modal } from '../../components/Modal';
import { Textarea } from '../../components/ui/textarea';
import { cn } from '../../lib/utils';
import type { EquipmentItem } from '../../types';

const useRemark = async (markdown: string): Promise<string> => {
  const remark = await import('remark');
  const remarkHtml = await import('remark-html');
  const file = await remark.remark().use(remarkHtml.default).process(markdown);
  return String(file);
};

export const EquipmentPage: React.FC = () => {
  const params = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [sort, setSort] = React.useState<'rating' | 'date'>('rating');
  const [loreExpanded, setLoreExpanded] = React.useState(false);
  const [creatorOpen, setCreatorOpen] = React.useState(false);
  const [markdown, setMarkdown] = React.useState('## Quick build draft\n- Add combos here');
  const [rendered, setRendered] = React.useState('');

  const { data: item } = useQuery<EquipmentItem | undefined>({ queryKey: ['equipment', params.id], queryFn: () => fetchEquipmentById(params.id ?? '') });

  const toggleOwned = useInventoryStore((state) => state.toggleOwned);
  const toggleSaved = useInventoryStore((state) => state.toggleSaved);
  const ownedIds = useInventoryStore((state) => state.ownedIds);
  const savedIds = useInventoryStore((state) => state.savedIds);

  React.useEffect(() => {
    useRemark(markdown).then(setRendered).catch(() => setRendered(''));
  }, [markdown]);

  if (!item) {
    return <div className="text-sm text-gray-400">Loading equipment...</div>;
  }

  const sortedReviews = [...item.reviews].sort((a, b) => {
    if (sort === 'rating') return b.rating - a.rating;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="relative space-y-6">
      <button type="button" className="flex items-center gap-2 text-sm text-gray-400 hover:text-white" onClick={() => navigate(-1)}>
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <Card className="overflow-hidden">
        <div className="relative h-48 w-full overflow-hidden">
          <img src={`${item.thumbnail}&sat=-30`} alt={item.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-vault-bg via-vault-bg/20 to-transparent" />
          <div className="absolute bottom-4 left-4 space-y-2">
            <div className="flex items-center gap-3">
              <RarityBadge rarity={item.rarity} />
              <span className="rounded-full bg-black/40 px-3 py-1 text-xs uppercase tracking-wide text-gray-200">{item.type}</span>
              <span className="rounded-full bg-black/40 px-3 py-1 text-xs text-gray-200">Lvl {item.levelRequirement}</span>
            </div>
            <h1 className="font-display text-3xl text-white drop-shadow">{item.name}</h1>
            <p className="max-w-2xl text-sm text-gray-200">{item.description}</p>
            <div className="flex flex-wrap gap-2 text-xs text-gray-400">
              {item.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/10 px-3 py-1 uppercase tracking-wide">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="grid gap-4 p-4 md:grid-cols-[2fr,1fr]">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="primary" size="md" onClick={() => toggleOwned(item.id)}>
                {ownedIds.has(item.id) ? 'In Collection' : 'Add to Collection'}
              </Button>
              <Button variant="ghost" size="md" onClick={() => toggleSaved(item.id)}>
                <BookmarkPlus className="mr-2 h-4 w-4" /> {savedIds.has(item.id) ? 'Saved' : 'Save Gear'}
              </Button>
              <Button variant="outline" size="md" onClick={() => setCreatorOpen(true)}>
                <Share2 className="mr-2 h-4 w-4" /> Share Build
              </Button>
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-white">Lore</h3>
              <div className={cn('relative overflow-hidden transition-all duration-500', loreExpanded ? 'max-h-[320px]' : 'max-h-20')}>
                <p className="text-sm leading-relaxed text-gray-200">{item.lore}</p>
                <div className="mt-2 text-sm text-gray-300">{item.usage}</div>
                {!loreExpanded && <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-vault-bg to-transparent" />}
              </div>
              <button
                type="button"
                className="mt-2 text-sm font-semibold text-vault-neon hover:underline"
                onClick={() => setLoreExpanded((prev) => !prev)}
              >
                {loreExpanded ? 'Collapse' : 'Read More'}
              </button>
            </div>
            <div>
              <h3 className="mb-2 font-semibold text-white">Usage Guides</h3>
              <div className="space-y-2 text-sm text-gray-200">
                {item.builds.map((build) => (
                  <div key={build.id} className="rounded-lg bg-white/5 p-3">
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <span>by {build.author}</span>
                      <span>
                        {build.upvotes - build.downvotes} score
                      </span>
                    </div>
                    <div className="mt-2 whitespace-pre-wrap text-gray-100">{build.markdown}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="rounded-xl bg-white/5 p-3">
              <div className="mb-2 flex items-center gap-2 text-sm text-gray-400">
                <Sparkles className="h-4 w-4 text-vault-neon" /> Stats
              </div>
              <div className="grid grid-cols-2 gap-2 text-sm text-gray-100">
                {Object.entries(item.stats).map(([key, value]) => (
                  <div key={key} className="rounded-lg bg-black/30 px-3 py-2">
                    <div className="text-xs uppercase tracking-wide text-gray-400">{key}</div>
                    <div className="text-lg font-semibold text-white">{value}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-white/5 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm text-gray-300">Community Reviews</span>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <button
                    type="button"
                    className={cn(sort === 'rating' ? 'text-vault-neon' : '')}
                    onClick={() => setSort('rating')}
                  >
                    Rating
                  </button>
                  <span>·</span>
                  <button type="button" className={cn(sort === 'date' ? 'text-vault-neon' : '')} onClick={() => setSort('date')}>
                    Date
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                {sortedReviews.map((review) => (
                  <div key={review.id} className="rounded-lg bg-black/30 p-3">
                    <div className="flex items-center justify-between text-sm text-white">
                      <span>{review.title}</span>
                      <span className="rounded-full bg-white/10 px-2 py-1 text-xs">{review.rating}★</span>
                    </div>
                    <div className="text-xs text-gray-400">by {review.user} · {review.createdAt}</div>
                    <p className="mt-2 text-sm text-gray-200">{review.body}</p>
                    {review.replies.length > 0 && (
                      <div className="mt-2 space-y-2 border-l border-white/10 pl-3">
                        {review.replies.map((reply) => (
                          <div key={reply.id} className="text-xs text-gray-300">
                            <span className="font-semibold text-white">{reply.user}:</span> {reply.body}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      <div className="fixed right-4 top-[40%] hidden lg:block">
        <RatingBar baseScore={item.reviews.reduce((sum, r) => sum + r.rating, 0)} />
      </div>

      <Modal open={creatorOpen} onClose={() => setCreatorOpen(false)} title="Build Creator" widthClass="max-w-4xl">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wide text-gray-400">Markdown</label>
            <Textarea value={markdown} onChange={(e) => setMarkdown(e.target.value)} />
            <p className="text-xs text-gray-500">Supports basic Markdown for headers, lists, and emphasis.</p>
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-wide text-gray-400">Live Preview</label>
            <div className="prose prose-invert max-w-none rounded-lg bg-black/30 p-3" dangerouslySetInnerHTML={{ __html: rendered }} />
          </div>
        </div>
        <Button className="w-full" onClick={() => setCreatorOpen(false)}>
          Publish Draft (mock)
        </Button>
      </Modal>
    </div>
  );
};
