import React, { useState } from 'react';
import { mockCafes } from '../../data/mockData';
import type { Cafe } from '../../types';
import { StarRating } from '../ui/StarRating';
import { TagPill } from '../ui/TagPill';

interface DiscoveryProps {
  onSelectCafe: (cafe: Cafe) => void;
}

export const Discovery: React.FC<DiscoveryProps> = ({ onSelectCafe }) => {
  const [selectedTag, setSelectedTag] = useState<string>('Coffee');

  const filterTags = [
    'Coffee',
    'Study',
    'Work',
    'Date',
    'Aesthetic',
    'Budget',
    'Desserts',
    'Brunch'
  ];

  // Filter cafes based on tag selection
  const filteredCafes = mockCafes.filter((cafe) => {
    if (!selectedTag) return true;
    return cafe.tags.includes(selectedTag);
  });

  return (
    <section id="discover" className="py-20 md:py-28 bg-cream border-t border-border-cream/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-espresso mb-3">
            Find your next favorite spot.
          </h2>
          <p className="text-muted-brown text-base">
            Explore curated spots tailored to your mood, aesthetic, and taste preferences.
          </p>
        </div>

        {/* Filter Chips Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {filterTags.map((tag) => (
            <TagPill
              key={tag}
              label={tag}
              variant="filter"
              active={selectedTag === tag}
              onClick={() => setSelectedTag(tag === selectedTag ? '' : tag)}
            />
          ))}
        </div>

        {/* Café Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredCafes.map((cafe) => (
            <div
              key={cafe.id}
              onClick={() => onSelectCafe(cafe)}
              className="group bg-cream-card rounded-3xl overflow-hidden border border-border-cream shadow-soft hover:shadow-floating transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Large Café Image */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
                  <img
                    src={cafe.image}
                    alt={cafe.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {cafe.isOfficial && (
                    <span className="absolute top-3 right-3 bg-cream-card/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-sage shadow-soft">
                      Official
                    </span>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-5">
                  <h3 className="font-serif text-xl font-bold text-espresso group-hover:text-sage transition-colors mb-1">
                    {cafe.name}
                  </h3>
                  <p className="text-xs text-muted-brown mb-3">
                    {cafe.location}
                  </p>

                  <div className="mb-4">
                    <StarRating rating={cafe.rating} count={cafe.reviewCount} size="sm" />
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {cafe.tags.slice(0, 3).map((tag) => (
                      <TagPill key={tag} label={tag} size="sm" variant="subtle" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
