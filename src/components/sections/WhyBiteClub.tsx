import React from 'react';
import { Compass, Star, Users } from 'lucide-react';

export const WhyBiteClub: React.FC = () => {
  const features = [
    {
      icon: Compass,
      title: 'DISCOVER',
      description: 'Find cafés based on your taste, mood, location and community recommendations.'
    },
    {
      icon: Star,
      title: 'REVIEW',
      description: 'Rate cafés, write reviews, share photos and log the places you\'ve visited.'
    },
    {
      icon: Users,
      title: 'CONNECT',
      description: 'Follow people with similar tastes, discover their recommendations, like reviews and build your café circle.'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-cream border-t border-border-cream/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Tag & Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-semibold text-espresso/70 uppercase tracking-widest block mb-3">
            WHY BITECLUB
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-espresso mb-4">
            Cafés are better when they're social.
          </h2>
          <p className="text-base sm:text-lg text-muted-brown leading-relaxed">
            Google can tell you what's nearby. BiteClub helps you discover what you'll actually love.
          </p>
        </div>

        {/* 3 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative bg-cream-card p-8 sm:p-10 rounded-3xl border border-border-cream shadow-soft hover:shadow-lift transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  {/* Circle Icon Badge */}
                  <div className="w-12 h-12 rounded-full bg-espresso text-cream flex items-center justify-center mb-6 shadow-soft group-hover:scale-110 group-hover:bg-sage transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-espresso mb-3 tracking-wide">
                    {feature.title}
                  </h3>

                  <p className="text-sm sm:text-base text-muted-brown leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
