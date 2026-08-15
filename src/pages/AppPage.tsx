import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Discovery } from '../components/sections/Discovery';
import { SocialFeed } from '../components/sections/SocialFeed';
import { CafeDetailModal } from '../components/modals/CafeDetailModal';
import { PlusCircle, Search, MapPin, Sparkles } from 'lucide-react';
import type { Cafe } from '../types';

export const AppPage: React.FC = () => {
  const { user } = useAuth();
  const [selectedCafe, setSelectedCafe] = useState<Cafe | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="pt-28 pb-20 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Welcome Header */}
        <div className="bg-cream-card rounded-3xl p-6 sm:p-10 border border-border-cream shadow-soft mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-sage uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>BiteClub Member Feed</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-espresso">
              Welcome back, {user?.name.split(' ')[0] || 'Purv'}!
            </h1>
            <p className="text-sm text-muted-brown mt-1">
              Explore today's top coffee spots, community reviews, and popular recommendations in {user?.city || 'Mumbai'}.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-3">
            <button 
              type="button"
              onClick={() => alert('Quick Log Spot preview: Select a café below to view or review!')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-espresso text-cream font-semibold text-sm hover:bg-espresso-hover shadow-soft transition-all"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Log a Spot</span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-12">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-brown" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search cafés by name, neighborhood, coffee type or vibe (e.g. Subko, Bandra, Pour-over)..."
            className="w-full pl-13 pr-6 py-4 rounded-2xl bg-cream-card border border-border-cream text-espresso placeholder-muted-brown/60 focus:outline-none focus:border-espresso shadow-soft text-sm sm:text-base transition-colors"
          />
          {searchQuery && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-sage font-semibold">
              <MapPin className="w-4 h-4 inline mr-1" /> Searching nearby spots
            </div>
          )}
        </div>

        {/* Discovery Section */}
        <Discovery onSelectCafe={(cafe) => setSelectedCafe(cafe)} />

        {/* Social Feed Section */}
        <div className="mt-12">
          <SocialFeed />
        </div>

      </div>

      {/* Café Detail Popup */}
      <CafeDetailModal
        cafe={selectedCafe}
        onClose={() => setSelectedCafe(null)}
      />
    </div>
  );
};
