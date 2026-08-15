import React from 'react';
import { CheckCircle2, Coffee, Utensils, ArrowRight, UserPlus } from 'lucide-react';
import { StarRating } from '../ui/StarRating';
import { TagPill } from '../ui/TagPill';

interface ForCafesProps {
  onOpenClaim: () => void;
}

export const ForCafes: React.FC<ForCafesProps> = ({ onOpenClaim }) => {
  return (
    <section id="for-cafes" className="py-20 md:py-28 bg-cream border-t border-border-cream/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column Text & Buttons */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold text-espresso/70 uppercase tracking-widest block">
              BITECLUB FOR CAFÉS
            </span>

            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-espresso leading-tight">
              Your café deserves a community.
            </h2>

            <p className="text-base sm:text-lg text-muted-brown leading-relaxed font-normal">
              Claim your café profile, showcase your space, connect with customers and turn visitors into regulars.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onOpenClaim}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-espresso text-cream font-semibold text-sm hover:bg-espresso-hover shadow-lift transition-all active:scale-[0.98]"
              >
                <span>Claim your café</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-transparent text-espresso font-semibold text-sm border border-espresso/30 hover:border-espresso hover:bg-sand/40 transition-all active:scale-[0.98]"
              >
                See how it works
              </a>
            </div>

            {/* Feature Checklist */}
            <div className="space-y-3 pt-4 border-t border-border-cream/60">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-espresso">
                <CheckCircle2 className="w-4 h-4 text-sage" />
                <span>Verified business badge & official menu display</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-espresso">
                <CheckCircle2 className="w-4 h-4 text-sage" />
                <span>Direct community engagement & event announcements</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm font-semibold text-espresso">
                <CheckCircle2 className="w-4 h-4 text-sage" />
                <span>Analytics on visitors, bookmarks, and local recommendations</span>
              </div>
            </div>
          </div>

          {/* Right Column Business Profile Preview */}
          <div className="lg:col-span-7">
            <div className="bg-cream-card rounded-3xl p-6 sm:p-8 border border-border-cream shadow-floating relative overflow-hidden">
              
              {/* Top Business Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-border-cream">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-espresso text-cream font-serif font-bold text-xl flex items-center justify-center shadow-soft">
                    TW
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-serif text-2xl font-bold text-espresso">Third Wave Roastery</h3>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sage/10 text-sage text-xs font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Official
                      </span>
                    </div>
                    <p className="text-xs text-muted-brown mt-0.5">Indiranagar, Bengaluru</p>
                  </div>
                </div>

                <button 
                  type="button" 
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-espresso text-cream text-xs font-semibold hover:bg-espresso-hover transition-colors self-start sm:self-auto"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>+ Follow</span>
                </button>
              </div>

              {/* Stats & Tags */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <StarRating rating={4.6} showCount={false} size="sm" />
                  <p className="text-xs font-medium text-muted-brown mt-1">
                    <span className="font-bold text-espresso">208 reviews</span> · <span className="font-bold text-espresso">1.2k followers</span>
                  </p>
                </div>

                <div className="flex gap-1.5">
                  <TagPill label="Coffee" size="sm" />
                  <TagPill label="Work" size="sm" />
                  <TagPill label="Budget" size="sm" />
                </div>
              </div>

              {/* Menu Preview */}
              <div className="bg-sand/30 p-5 rounded-2xl border border-border-cream/60">
                <div className="flex items-center gap-2 mb-3">
                  <Utensils className="w-4 h-4 text-sage" />
                  <h4 className="font-serif font-bold text-espresso text-base">
                    Menu Preview
                  </h4>
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between p-3 rounded-xl bg-cream-card border border-border-cream/50 text-sm">
                    <div className="flex items-center gap-2.5">
                      <Coffee className="w-4 h-4 text-sage" />
                      <span className="font-semibold text-espresso">Single Origin Filter</span>
                    </div>
                    <span className="font-bold text-espresso">₹280</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-cream-card border border-border-cream/50 text-sm">
                    <div className="flex items-center gap-2.5">
                      <Coffee className="w-4 h-4 text-sage" />
                      <span className="font-semibold text-espresso">Cortado</span>
                    </div>
                    <span className="font-bold text-espresso">₹240</span>
                  </div>

                  <div className="flex items-center justify-between p-3 rounded-xl bg-cream-card border border-border-cream/50 text-sm">
                    <div className="flex items-center gap-2.5">
                      <Coffee className="w-4 h-4 text-sage" />
                      <span className="font-semibold text-espresso">Miso Banana Bread</span>
                    </div>
                    <span className="font-bold text-espresso">₹320</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
