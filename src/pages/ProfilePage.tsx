import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockJournalData } from '../data/mockData';
import { TagPill } from '../components/ui/TagPill';
import { MapPin, Calendar, CheckCircle, Edit, Star } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'Top Cafés' | 'Recent Reviews' | 'Favorites' | 'Café Journal'>('Top Cafés');
  const [editingBio, setEditingBio] = useState(false);

  // Fallback profile if state isn't populated
  const profile = user || {
    name: 'Purv Patel',
    handle: '@purvpatel',
    city: 'Mumbai',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop',
    initials: 'PP',
    bio: 'Specialty coffee lover & café hopper exploring Bandra, Fort, and beyond.',
    stats: {
      visited: 27,
      favorites: 8,
      avgRating: 4.3
    },
    topCafes: ['Subko Coffee', 'The Garden Room', 'Maison Pastry Room'],
    recentReviewsCount: 14
  };

  return (
    <div className="pt-28 pb-20 bg-cream min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Card Header */}
        <div className="bg-cream-card rounded-3xl p-6 sm:p-10 border border-border-cream shadow-soft mb-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-8 border-b border-border-cream">
            
            {/* Avatar & User Details */}
            <div className="flex items-center gap-5">
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-espresso text-cream font-serif font-bold text-2xl flex items-center justify-center overflow-hidden ring-4 ring-sand shadow-soft">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-serif text-3xl sm:text-4xl font-bold text-espresso">
                    {profile.name}
                  </h1>
                </div>

                <p className="text-sm font-semibold text-muted-brown flex items-center gap-2 mt-1">
                  <span>{profile.handle}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1 text-espresso font-medium">
                    <MapPin className="w-3.5 h-3.5 text-sage" />
                    {profile.city}
                  </span>
                </p>

                <p className="text-xs sm:text-sm text-espresso/80 mt-2 max-w-md italic">
                  "{profile.bio}"
                </p>
              </div>
            </div>

            {/* Edit Profile Button */}
            <button
              onClick={() => setEditingBio(!editingBio)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-cream hover:bg-sand/60 text-espresso text-xs font-semibold transition-colors self-start md:self-auto"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>{editingBio ? 'Close Edit' : 'Edit Profile'}</span>
            </button>

          </div>

          {/* Quick Edit Bio Drawer */}
          {editingBio && (
            <div className="py-4 border-b border-border-cream bg-sand/30 p-4 rounded-2xl my-4 text-xs">
              <label className="block font-semibold text-espresso uppercase tracking-wider mb-1">
                Bio Note
              </label>
              <input
                type="text"
                defaultValue={profile.bio}
                className="w-full px-3 py-2 rounded-xl bg-cream-card border border-border-cream text-espresso text-xs"
              />
              <button 
                onClick={() => setEditingBio(false)} 
                className="mt-2 px-4 py-1.5 rounded-full bg-espresso text-cream text-xs font-semibold"
              >
                Save Changes
              </button>
            </div>
          )}

          {/* User Stats Grid */}
          <div className="grid grid-cols-3 gap-4 pt-6 text-center">
            <div className="p-3 sm:p-4 rounded-2xl bg-sand/40 border border-border-cream/60">
              <div className="font-serif text-2xl sm:text-3xl font-bold text-espresso">{profile.stats.visited}</div>
              <div className="text-xs text-muted-brown font-semibold mt-0.5">cafés visited</div>
            </div>

            <div className="p-3 sm:p-4 rounded-2xl bg-sand/40 border border-border-cream/60">
              <div className="font-serif text-2xl sm:text-3xl font-bold text-espresso">{profile.stats.favorites}</div>
              <div className="text-xs text-muted-brown font-semibold mt-0.5">favorites</div>
            </div>

            <div className="p-3 sm:p-4 rounded-2xl bg-sand/40 border border-border-cream/60">
              <div className="font-serif text-2xl sm:text-3xl font-bold text-espresso">{profile.stats.avgRating} ★</div>
              <div className="text-xs text-muted-brown font-semibold mt-0.5">avg rating</div>
            </div>
          </div>

        </div>

        {/* Profile Navigation Tabs */}
        <div className="flex border-b border-border-cream mb-8 bg-cream-card rounded-2xl px-4 pt-3 shadow-soft">
          {(['Top Cafés', 'Recent Reviews', 'Favorites', 'Café Journal'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-3 px-4 sm:px-6 text-sm font-semibold transition-colors relative ${
                activeTab === tab
                  ? 'text-espresso border-b-2 border-espresso'
                  : 'text-muted-brown hover:text-espresso'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Contents */}
        <div className="bg-cream-card rounded-3xl p-6 sm:p-8 border border-border-cream shadow-soft">
          
          {/* 1. TOP CAFÉS */}
          {activeTab === 'Top Cafés' && (
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-espresso mb-4">
                Highest Rated Spots
              </h3>
              
              <div className="p-4 sm:p-5 rounded-2xl bg-sand/30 border border-border-cream flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-espresso">Subko Coffee</h4>
                  <p className="text-xs text-muted-brown mt-0.5">Bandra West, Mumbai · Visited 6 times</p>
                </div>
                <div className="flex items-center gap-1 text-sage font-bold text-sm bg-sage/10 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-sage" />
                  <span>5.0</span>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-sand/30 border border-border-cream flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-espresso">The Garden Room</h4>
                  <p className="text-xs text-muted-brown mt-0.5">Kalyani Nagar, Pune · Visited 3 times</p>
                </div>
                <div className="flex items-center gap-1 text-sage font-bold text-sm bg-sage/10 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-sage" />
                  <span>4.8</span>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-sand/30 border border-border-cream flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-espresso">Maison Pastry Room</h4>
                  <p className="text-xs text-muted-brown mt-0.5">Hauz Khas, Delhi · Visited 2 times</p>
                </div>
                <div className="flex items-center gap-1 text-sage font-bold text-sm bg-sage/10 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 fill-sage" />
                  <span>4.9</span>
                </div>
              </div>
            </div>
          )}

          {/* 2. RECENT REVIEWS */}
          {activeTab === 'Recent Reviews' && (
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-espresso mb-4">
                Recent Reviews by {profile.name}
              </h3>

              <div className="p-5 rounded-2xl bg-sand/30 border border-border-cream">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-espresso text-base">Subko Coffee</span>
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

              <div className="p-5 rounded-2xl bg-sand/30 border border-border-cream">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-espresso text-base">Kala Ghoda Café</span>
                  <span className="text-xs text-muted-brown">3 days ago</span>
                </div>
                <p className="text-sm italic text-espresso/90 mb-3">
                  "Organically brewed filter coffee paired with their fresh sourdough."
                </p>
                <div className="flex gap-1.5">
                  <TagPill label="Brunch" size="sm" />
                  <TagPill label="Organic" size="sm" />
                </div>
              </div>
            </div>
          )}

          {/* 3. FAVORITES */}
          {activeTab === 'Favorites' && (
            <div>
              <h3 className="font-serif text-2xl font-bold text-espresso mb-4">
                Saved Favorites ({profile.stats.favorites})
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-sand/40 border border-border-cream/60 flex items-center justify-between">
                  <span className="font-serif font-bold text-espresso text-base">Subko Coffee</span>
                  <span className="text-xs font-semibold text-sage">Bandra West</span>
                </div>

                <div className="p-4 rounded-2xl bg-sand/40 border border-border-cream/60 flex items-center justify-between">
                  <span className="font-serif font-bold text-espresso text-base">The Garden Room</span>
                  <span className="text-xs font-semibold text-sage">Pune</span>
                </div>

                <div className="p-4 rounded-2xl bg-sand/40 border border-border-cream/60 flex items-center justify-between">
                  <span className="font-serif font-bold text-espresso text-base">Blue Tokai Coffee</span>
                  <span className="text-xs font-semibold text-sage">Indiranagar</span>
                </div>

                <div className="p-4 rounded-2xl bg-sand/40 border border-border-cream/60 flex items-center justify-between">
                  <span className="font-serif font-bold text-espresso text-base">Araku Coffee</span>
                  <span className="text-xs font-semibold text-sage">Bengaluru</span>
                </div>
              </div>
            </div>
          )}

          {/* 4. CAFÉ JOURNAL */}
          {activeTab === 'Café Journal' && (
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <Calendar className="w-5 h-5 text-sage" />
                <h3 className="font-serif text-2xl font-bold text-espresso">
                  Café Journal Timeline
                </h3>
              </div>
              
              <p className="text-xs font-semibold text-muted-brown mb-6">
                {mockJournalData.year} · {mockJournalData.totalSpots} spots mapped across {mockJournalData.neighbourhoodsCount} neighbourhoods
              </p>

              <div className="space-y-6 relative before:absolute before:left-3 before:top-3 before:bottom-3 before:w-0.5 before:bg-border-cream">
                {mockJournalData.timeline.map((item) => (
                  <div key={item.month} className="relative pl-8">
                    <div className="absolute left-1.5 top-1.5 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-sage ring-4 ring-cream" />
                    
                    <h4 className="font-serif text-lg font-bold text-espresso mb-2">
                      {item.month}
                    </h4>

                    <div className="space-y-2">
                      {item.cafes.map((cafe) => (
                        <div
                          key={cafe}
                          className="px-4 py-3 rounded-xl bg-sand/40 border border-border-cream/50 text-sm font-semibold text-espresso flex items-center justify-between"
                        >
                          <span>{cafe}</span>
                          <CheckCircle className="w-4 h-4 text-sage" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
