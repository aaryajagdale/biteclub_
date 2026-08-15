import React from 'react';
import { Star, Heart, Bookmark, Compass, CheckCircle2 } from 'lucide-react';
import { TagPill } from '../ui/TagPill';

export const FeaturePreview: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-cream border-t border-border-cream/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-semibold text-espresso/70 uppercase tracking-widest block mb-3">
            PRODUCT FEATURE PREVIEW
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-espresso mb-4">
            Your café story, all in one place.
          </h2>
          <p className="text-base sm:text-lg text-muted-brown leading-relaxed">
            BiteClub gives café lovers a personal journal to log every visit, curate favorite spots, write reviews, and build an interactive map across the city.
          </p>
        </div>

        {/* Generic Visual Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Ratings & Reviews Feature */}
          <div className="bg-cream-card rounded-3xl p-8 border border-border-cream shadow-soft hover:shadow-lift transition-all">
            <div className="w-12 h-12 rounded-2xl bg-sage/10 text-sage flex items-center justify-center mb-6">
              <Star className="w-6 h-6 fill-sage" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-espresso mb-2">
              Log & Rate Every Visit
            </h3>

            <p className="text-sm text-muted-brown leading-relaxed mb-6">
              Keep a detailed record of every cup. Rate espresso notes, atmosphere, wifi speed, and pastry pairings.
            </p>

            <div className="bg-sand/30 p-4 rounded-2xl border border-border-cream/60 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-espresso">Subko Coffee</span>
                <span className="text-sage font-bold">5.0 ★★★★★</span>
              </div>
              <p className="text-muted-brown italic">
                "Pour-over was exceptional. Great workspace ambiance."
              </p>
              <div className="flex gap-1 pt-1">
                <TagPill label="Single Origin" size="sm" />
                <TagPill label="Study" size="sm" />
              </div>
            </div>
          </div>

          {/* Card 2: Favorites & Curated Lists */}
          <div className="bg-cream-card rounded-3xl p-8 border border-border-cream shadow-soft hover:shadow-lift transition-all">
            <div className="w-12 h-12 rounded-2xl bg-sage/10 text-sage flex items-center justify-center mb-6">
              <Heart className="w-6 h-6 fill-sage" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-espresso mb-2">
              Curate Custom Favorites
            </h3>

            <p className="text-sm text-muted-brown leading-relaxed mb-6">
              Build themed lists for work-friendly cafes, weekend date spots, artisanal bakeries, or late-night coffee bars.
            </p>

            <div className="bg-sand/30 p-4 rounded-2xl border border-border-cream/60 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-espresso">
                <span className="flex items-center gap-1.5"><Bookmark className="w-3.5 h-3.5 text-sage" /> Top Date Spots</span>
                <span className="text-muted-brown">4 spots</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-espresso">
                <span className="flex items-center gap-1.5"><Bookmark className="w-3.5 h-3.5 text-sage" /> Laptop Friendly</span>
                <span className="text-muted-brown">12 spots</span>
              </div>
            </div>
          </div>

          {/* Card 3: Visual Café History & Timeline */}
          <div className="bg-cream-card rounded-3xl p-8 border border-border-cream shadow-soft hover:shadow-lift transition-all">
            <div className="w-12 h-12 rounded-2xl bg-sage/10 text-sage flex items-center justify-center mb-6">
              <Compass className="w-6 h-6" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-espresso mb-2">
              Café History Timeline
            </h3>

            <p className="text-sm text-muted-brown leading-relaxed mb-6">
              Watch your personal café map grow over time, organized by month, neighbourhood, and coffee categories.
            </p>

            <div className="bg-sand/30 p-4 rounded-2xl border border-border-cream/60 space-y-2 text-xs">
              <div className="font-serif font-bold text-espresso text-sm">2026 Timeline</div>
              <div className="flex items-center justify-between text-espresso">
                <span>August · 3 spots</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
              </div>
              <div className="flex items-center justify-between text-espresso">
                <span>July · 4 spots</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-sage" />
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
