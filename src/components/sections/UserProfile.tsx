import React, { useState } from 'react';
import { MapPin, Calendar, CheckCircle } from 'lucide-react';
import { mockUserProfile, mockJournalData } from '../../data/mockData';
import { TagPill } from '../ui/TagPill';

export const UserProfile: React.FC = () => {
  const [profileTab, setProfileTab] = useState<'Top Cafés' | 'Recent Reviews' | 'Favorites'>('Top Cafés');

  return (
    <section className="py-20 md:py-28 bg-cream border-t border-border-cream/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-xs font-semibold text-espresso/70 uppercase tracking-widest block mb-3">
            CAFÉ JOURNAL & PROFILE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-espresso mb-4">
            Your café life, all in one place.
          </h2>
          <p className="text-base sm:text-lg text-muted-brown leading-relaxed">
            BiteClub remembers every cup — the places you loved, the ones you'd skip, and the map you've been quietly drawing across the city.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: User Profile Card */}
          <div className="lg:col-span-7 bg-cream-card rounded-3xl p-6 sm:p-8 border border-border-cream shadow-soft">
            
            {/* Header User Info */}
            <div className="flex items-center gap-4 mb-6 pb-6 border-b border-border-cream">
              <div className="w-16 h-16 rounded-full bg-espresso text-cream font-serif font-bold text-xl flex items-center justify-center overflow-hidden ring-4 ring-sand">
                <img
                  src={mockUserProfile.avatar}
                  alt={mockUserProfile.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-serif text-2xl font-bold text-espresso">
                  {mockUserProfile.name}
                </h3>
                <p className="text-sm text-muted-brown flex items-center gap-1.5 mt-0.5">
                  <span>{mockUserProfile.handle}</span>
                  <span>·</span>
                  <span className="flex items-center gap-0.5 text-espresso font-medium">
                    <MapPin className="w-3.5 h-3.5 text-sage" />
                    {mockUserProfile.city}
                  </span>
                </p>
              </div>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 mb-8 text-center bg-sand/40 p-4 rounded-2xl border border-border-cream/60">
              <div>
                <div className="font-serif text-2xl font-bold text-espresso">{mockUserProfile.stats.visited}</div>
                <div className="text-xs text-muted-brown mt-0.5 font-medium">cafés visited</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-espresso">{mockUserProfile.stats.favorites}</div>
                <div className="text-xs text-muted-brown mt-0.5 font-medium">favorites</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-bold text-espresso">{mockUserProfile.stats.avgRating} ★</div>
                <div className="text-xs text-muted-brown mt-0.5 font-medium">avg rating</div>
              </div>
            </div>

            {/* Sub-tabs inside profile */}
            <div className="flex border-b border-border-cream mb-6">
              {(['Top Cafés', 'Recent Reviews', 'Favorites'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setProfileTab(tab)}
                  className={`pb-3 px-4 text-sm font-semibold transition-colors relative ${
                    profileTab === tab
                      ? 'text-espresso border-b-2 border-espresso'
                      : 'text-muted-brown hover:text-espresso'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Sub-tab Content Preview */}
            <div className="space-y-4">
              {profileTab === 'Top Cafés' && (
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-sand/30 border border-border-cream/50 flex items-center justify-between">
                    <div>
                      <h4 className="font-serif font-bold text-espresso text-base">Subko Coffee</h4>
                      <p className="text-xs text-muted-brown">Bandra West, Mumbai · Visited 6 times</p>
                    </div>
                    <span className="text-xs font-bold bg-sage/10 text-sage px-3 py-1 rounded-full">5.0 ★</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-sand/30 border border-border-cream/50 flex items-center justify-between">
                    <div>
                      <h4 className="font-serif font-bold text-espresso text-base">The Garden Room</h4>
                      <p className="text-xs text-muted-brown">Kalyani Nagar, Pune · Visited 3 times</p>
                    </div>
                    <span className="text-xs font-bold bg-sage/10 text-sage px-3 py-1 rounded-full">4.8 ★</span>
                  </div>

                  <div className="p-4 rounded-2xl bg-sand/30 border border-border-cream/50 flex items-center justify-between">
                    <div>
                      <h4 className="font-serif font-bold text-espresso text-base">Maison Pastry Room</h4>
                      <p className="text-xs text-muted-brown">Hauz Khas, Delhi · Visited 2 times</p>
                    </div>
                    <span className="text-xs font-bold bg-sage/10 text-sage px-3 py-1 rounded-full">4.9 ★</span>
                  </div>
                </div>
              )}

              {profileTab === 'Recent Reviews' && (
                <div className="p-4 rounded-2xl bg-sand/30 border border-border-cream/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-espresso text-sm">Subko Coffee</span>
                    <span className="text-xs text-muted-brown">2 hours ago</span>
                  </div>
                  <p className="text-sm italic text-espresso/90 mb-3">
                    "The coffee is insane and the vibe is perfect for getting work done."
                  </p>
                  <div className="flex gap-1.5">
                    <TagPill label="Coffee" size="sm" />
                    <TagPill label="Study" size="sm" />
                    <TagPill label="Aesthetic" size="sm" />
                  </div>
                </div>
              )}

              {profileTab === 'Favorites' && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-2xl bg-sand/40 font-serif font-bold text-sm text-espresso flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sage" /> Subko Coffee
                  </div>
                  <div className="p-3 rounded-2xl bg-sand/40 font-serif font-bold text-sm text-espresso flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sage" /> Araku Coffee
                  </div>
                  <div className="p-3 rounded-2xl bg-sand/40 font-serif font-bold text-sm text-espresso flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sage" /> Kala Ghoda Café
                  </div>
                  <div className="p-3 rounded-2xl bg-sand/40 font-serif font-bold text-sm text-espresso flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-sage" /> Maison Pastry
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Right Column: Café Journal Timeline */}
          <div className="lg:col-span-5 bg-cream-card rounded-3xl p-6 sm:p-8 border border-border-cream shadow-soft">
            <div className="flex items-center gap-2.5 mb-2">
              <Calendar className="w-5 h-5 text-sage" />
              <h3 className="font-serif text-2xl font-bold text-espresso">
                Café Journal
              </h3>
            </div>
            
            <p className="text-xs font-semibold text-muted-brown mb-6">
              {mockJournalData.year} · {mockJournalData.totalSpots} spots mapped across {mockJournalData.neighbourhoodsCount} neighbourhoods
            </p>

            {/* Timeline Nodes */}
            <div className="space-y-6 relative before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-border-cream">
              {mockJournalData.timeline.map((item) => (
                <div key={item.month} className="relative pl-8">
                  {/* Circle dot on timeline */}
                  <div className="absolute left-1.5 top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-sage ring-4 ring-cream" />
                  
                  <h4 className="font-serif text-lg font-bold text-espresso mb-2">
                    {item.month}
                  </h4>

                  <div className="space-y-2">
                    {item.cafes.map((cafe) => (
                      <div
                        key={cafe}
                        className="px-3.5 py-2.5 rounded-xl bg-sand/40 border border-border-cream/50 text-sm font-semibold text-espresso flex items-center justify-between hover:bg-sand transition-colors"
                      >
                        <span>{cafe}</span>
                        <CheckCircle className="w-4 h-4 text-sage/70" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
