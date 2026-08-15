import React from 'react';
import { X, MapPin, CheckCircle2, Heart, Share2, Coffee, Utensils, MessageSquare } from 'lucide-react';
import type { Cafe } from '../../types';
import { StarRating } from '../ui/StarRating';
import { TagPill } from '../ui/TagPill';

interface CafeDetailModalProps {
  cafe: Cafe | null;
  onClose: () => void;
}

export const CafeDetailModal: React.FC<CafeDetailModalProps> = ({
  cafe,
  onClose
}) => {
  if (!cafe) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-cream-card rounded-3xl shadow-floating border border-border-cream overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Image */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-sand">
          <img
            src={cafe.image}
            alt={cafe.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-cream-card/90 text-espresso hover:bg-cream-card flex items-center justify-center shadow-soft transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-cream">
            <div className="flex items-center gap-2 mb-1.5 flex-wrap">
              {cafe.isOfficial && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sage text-cream text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Official Spot
                </span>
              )}
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cream/20 backdrop-blur-md text-cream text-xs font-medium">
                <MapPin className="w-3 h-3" />
                {cafe.location}
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white mb-1">
              {cafe.name}
            </h2>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          {/* Stats Bar */}
          <div className="flex items-center justify-between pb-6 border-b border-border-cream">
            <div>
              <StarRating rating={cafe.rating} count={cafe.reviewCount} size="lg" />
              {cafe.followersCount && (
                <p className="text-xs text-muted-brown mt-1">
                  {cafe.followersCount} café lovers following
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button 
                type="button" 
                className="p-2.5 rounded-full border border-border-cream text-espresso hover:bg-sand transition-colors"
                title="Save to favorites"
              >
                <Heart className="w-5 h-5 text-espresso" />
              </button>
              <button 
                type="button" 
                className="p-2.5 rounded-full border border-border-cream text-espresso hover:bg-sand transition-colors"
                title="Share café"
              >
                <Share2 className="w-5 h-5 text-espresso" />
              </button>
            </div>
          </div>

          {/* Description & Tags */}
          <div>
            <h4 className="text-xs font-semibold text-espresso uppercase tracking-wider mb-2">
              About this spot
            </h4>
            <p className="text-sm text-espresso/80 leading-relaxed mb-4">
              {cafe.description || 'A cozy spot to enjoy single-origin coffees, artisanal baked treats, and connect with fellow café enthusiasts.'}
            </p>
            <div className="flex flex-wrap gap-2">
              {cafe.tags.map((tag) => (
                <TagPill key={tag} label={tag} size="sm" />
              ))}
            </div>
          </div>

          {/* Menu Highlights if available */}
          {cafe.menuItems && cafe.menuItems.length > 0 && (
            <div className="pt-4 border-t border-border-cream">
              <div className="flex items-center gap-2 mb-3">
                <Utensils className="w-4 h-4 text-sage" />
                <h4 className="font-serif text-lg font-bold text-espresso">
                  Featured Menu Highlights
                </h4>
              </div>
              <div className="space-y-2.5">
                {cafe.menuItems.map((item) => (
                  <div 
                    key={item.id}
                    className="flex items-center justify-between p-3 rounded-2xl bg-sand/40 border border-border-cream/60"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full bg-sage/10 text-sage flex items-center justify-center">
                        <Coffee className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-sm font-semibold text-espresso">{item.name}</span>
                    </div>
                    <span className="text-sm font-bold text-espresso">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Community Reviews Snippet */}
          <div className="pt-4 border-t border-border-cream">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-sage" />
                <h4 className="font-serif text-lg font-bold text-espresso">
                  Recent Community Reviews
                </h4>
              </div>
              <span className="text-xs font-medium text-sage hover:underline cursor-pointer">
                View all ({cafe.reviewCount})
              </span>
            </div>
            <div className="p-4 rounded-2xl bg-sand/30 border border-border-cream text-sm text-espresso/90 italic">
              "The coffee is top tier and the aesthetic atmosphere makes it one of my go-to recommendation spots in the city."
              <div className="mt-2 not-italic text-xs font-semibold text-muted-brown flex items-center justify-between">
                <span>— @sarah_d · 2 days ago</span>
                <span className="text-sage font-bold">5.0 ★</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
