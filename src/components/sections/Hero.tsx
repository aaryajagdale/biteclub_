import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { StarRating } from '../ui/StarRating';
import { TagPill } from '../ui/TagPill';

interface HeroProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenAuth }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column Text Content */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cream-card border border-border-cream text-xs font-medium text-espresso shadow-soft">
              <span className="w-2 h-2 rounded-full bg-sage animate-pulse" />
              <span>The social network for café lovers</span>
            </div>

            {/* Main Headline with Green Italic Highlight */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-espresso leading-[1.1]">
              Discover cafés.<br />
              Share your taste.<br />
              <span className="italic font-serif font-medium text-sage">Find your people.</span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-muted-brown max-w-lg leading-relaxed font-normal">
              A social space for discovering, reviewing and connecting over the cafés you love.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#discover"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-espresso text-cream font-semibold text-sm hover:bg-espresso-hover shadow-lift hover:shadow-floating transition-all active:scale-[0.98]"
              >
                <span>Explore Cafés</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-transparent text-espresso font-semibold text-sm border border-espresso/30 hover:border-espresso hover:bg-sand/40 transition-all active:scale-[0.98]"
              >
                Join the Community
              </button>
            </div>

            {/* Social Proof Avatar Stack */}
            <div className="flex items-center gap-4 pt-4 border-t border-border-cream/60">
              <div className="flex -space-x-2 overflow-hidden">
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full ring-2 ring-cream bg-espresso text-cream text-xs font-bold">
                  AR
                </div>
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full ring-2 ring-cream bg-sage text-cream text-xs font-bold">
                  MK
                </div>
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full ring-2 ring-cream bg-muted-brown text-cream text-xs font-bold">
                  PF
                </div>
                <div className="inline-flex items-center justify-center w-8 h-8 rounded-full ring-2 ring-cream bg-sand text-espresso text-xs font-bold border border-border-cream">
                  SD
                </div>
              </div>
              <p className="text-xs sm:text-sm text-muted-brown font-medium leading-tight">
                Join thousands of café lovers discovering their next favorite spot.
              </p>
            </div>

          </div>

          {/* Right Column Featured Café Card with Floating UI Elements */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Image Container */}
              <div className="relative rounded-[32px] overflow-hidden shadow-floating border border-border-cream aspect-[4/3] sm:aspect-[1.1/1]">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
                  alt="Subko Coffee Barista Counter"
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent to-black/10" />
              </div>

              {/* Floating UI 1: Top-Left 4.8 Rating Card */}
              <div className="absolute -top-4 -left-3 sm:top-6 sm:-left-6 glass-panel p-3.5 sm:p-4 rounded-2xl shadow-lift animate-bounce-slow">
                <div className="flex flex-col">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl font-bold text-espresso">4.8</span>
                    <StarRating rating={4.8} showCount={false} size="sm" />
                  </div>
                  <span className="text-xs text-muted-brown font-medium mt-0.5">312 reviews</span>
                </div>
              </div>

              {/* Floating UI 2: Right Middle Reviewed Badge */}
              <div className="absolute top-1/3 -right-2 sm:-right-6 glass-panel px-4 py-3 rounded-2xl shadow-lift flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-sage text-cream flex items-center justify-center font-bold text-xs">
                  AR
                </div>
                <div>
                  <p className="text-xs font-bold text-espresso">Reviewed by @arjun</p>
                  <p className="text-[11px] text-muted-brown">Subko Coffee · Bandra</p>
                </div>
              </div>

              {/* Floating UI 3: Bottom-Left Likes Badge */}
              <div className="absolute bottom-6 -left-2 sm:-left-4 glass-panel px-3.5 py-2.5 rounded-full shadow-lift flex items-center gap-2">
                <Heart className="w-4 h-4 fill-sage text-sage" />
                <span className="text-xs font-bold text-espresso">128 likes</span>
              </div>

              {/* Floating UI 4: Bottom-Right Tags */}
              <div className="absolute bottom-6 right-4 sm:right-6 glass-panel px-3 py-2 rounded-2xl shadow-lift flex items-center gap-1.5">
                <TagPill label="Coffee" size="sm" variant="subtle" />
                <TagPill label="Study" size="sm" variant="subtle" />
                <TagPill label="Aesthetic" size="sm" variant="subtle" />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
