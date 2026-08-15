import React, { useState } from 'react';
import { Heart, MessageSquare } from 'lucide-react';
import { mockSocialReviews } from '../../data/mockData';
import { StarRating } from '../ui/StarRating';
import { TagPill } from '../ui/TagPill';

export const SocialFeed: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Following' | 'Popular' | 'Nearby'>('Following');
  const [likes, setLikes] = useState<Record<string, number>>({
    'rev-1': 128,
    'rev-2': 84,
    'rev-3': 156
  });
  const [userLiked, setUserLiked] = useState<Record<string, boolean>>({});
  const [openComments, setOpenComments] = useState<Record<string, boolean>>({});

  const toggleLike = (reviewId: string) => {
    setUserLiked(prev => {
      const currentlyLiked = prev[reviewId];
      setLikes(lPrev => ({
        ...lPrev,
        [reviewId]: currentlyLiked ? lPrev[reviewId] - 1 : lPrev[reviewId] + 1
      }));
      return { ...prev, [reviewId]: !currentlyLiked };
    });
  };

  const toggleComment = (reviewId: string) => {
    setOpenComments(prev => ({ ...prev, [reviewId]: !prev[reviewId] }));
  };

  return (
    <section id="community" className="py-20 md:py-28 bg-cream border-t border-border-cream/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Segmented Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-espresso mb-3">
              See what your café community is loving.
            </h2>
            <p className="text-muted-brown text-base">
              Real opinions, authentic photos, and instant inspiration from fellow coffee enthusiasts.
            </p>
          </div>

          {/* Segmented Filter Pills */}
          <div className="inline-flex p-1 bg-sand/80 rounded-full border border-border-cream self-start md:self-auto">
            {(['Following', 'Popular', 'Nearby'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-espresso text-cream shadow-soft'
                    : 'text-espresso/70 hover:text-espresso'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Social Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {mockSocialReviews.map((review) => {
            const isLiked = Boolean(userLiked[review.id]);
            const likeCount = likes[review.id] ?? review.likes;
            const commentsVisible = Boolean(openComments[review.id]);

            return (
              <div
                key={review.id}
                className="bg-cream-card rounded-3xl p-6 sm:p-8 border border-border-cream shadow-soft hover:shadow-lift transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* User Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-espresso text-cream font-bold text-sm flex items-center justify-center overflow-hidden border border-border-cream">
                        {review.user.avatar ? (
                          <img src={review.user.avatar} alt={review.user.name} className="w-full h-full object-cover" />
                        ) : (
                          review.user.initials
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm text-espresso">{review.user.handle}</span>
                        </div>
                        <p className="text-xs text-muted-brown">
                          Reviewed <span className="font-semibold text-espresso">{review.cafeName}</span> · {review.timeAgo}
                        </p>
                      </div>
                    </div>

                    <StarRating rating={review.rating} showCount={false} size="sm" />
                  </div>

                  {/* Review Content */}
                  <p className="font-serif text-lg sm:text-xl font-medium text-espresso mb-5 leading-snug">
                    {review.content}
                  </p>

                  {/* Images Grid */}
                  {review.images && review.images.length > 0 && (
                    <div className={`grid ${review.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'} gap-3 mb-5 rounded-2xl overflow-hidden`}>
                      {review.images.map((imgUrl, i) => (
                        <div key={i} className="aspect-[4/3] bg-sand overflow-hidden rounded-xl">
                          <img
                            src={imgUrl}
                            alt={`${review.cafeName} review photo`}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tag Pills */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {review.tags.map((tag) => (
                      <TagPill key={tag} label={tag} size="sm" variant="subtle" />
                    ))}
                  </div>
                </div>

                {/* Footer Interaction Bar */}
                <div className="pt-4 border-t border-border-cream/60 flex items-center justify-between">
                  <div className="flex items-center gap-6">
                    <button
                      onClick={() => toggleLike(review.id)}
                      className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                        isLiked ? 'text-sage' : 'text-muted-brown hover:text-espresso'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? 'fill-sage text-sage' : ''}`} />
                      <span>{likeCount}</span>
                    </button>

                    <button
                      onClick={() => toggleComment(review.id)}
                      className="flex items-center gap-2 text-sm font-semibold text-muted-brown hover:text-espresso transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{review.comments}</span>
                    </button>
                  </div>

                  {/* Avatar stack of users who liked */}
                  <div className="flex -space-x-1.5 overflow-hidden">
                    <div className="w-6 h-6 rounded-full bg-sage text-cream text-[10px] font-bold flex items-center justify-center border border-cream-card">
                      SD
                    </div>
                    <div className="w-6 h-6 rounded-full bg-muted-brown text-cream text-[10px] font-bold flex items-center justify-center border border-cream-card">
                      NK
                    </div>
                    <div className="w-6 h-6 rounded-full bg-sand text-espresso text-[10px] font-bold flex items-center justify-center border border-cream-card">
                      IS
                    </div>
                  </div>
                </div>

                {/* Expandable Comments Drawer Preview */}
                {commentsVisible && (
                  <div className="mt-4 pt-4 border-t border-border-cream/40 bg-sand/30 p-3.5 rounded-2xl animate-fadeIn space-y-2 text-xs">
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-espresso">@neha_m:</span>
                      <span className="text-muted-brown">Added this spot to my saved list! Love the vibe.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-espresso">@sarah_d:</span>
                      <span className="text-muted-brown">Their pour-over brew is unmatched!</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
